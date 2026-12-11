"use client";

import { Fragment, useState, useCallback, useRef, useEffect } from "react";
import { Rnd } from "react-rnd";
import Image from "next/image";
import { ProjectImage } from "@/app/data/projects";
import { useIsMobile } from "@/app/hooks/useIsMobile";
import styles from "./ImageCanvas.module.scss";

const REFERENCE_WIDTH = 1000;
const IMAGE_SCALE = 0.7;
const MAX_STAGGER_DELAY_MS = 240;
const CLICK_DRAG_THRESHOLD_PX = 5;
const HEADER_HEIGHT_PX = 64;
const CLOSE_DURATION_MS = 340;

interface ImageCanvasProps {
  images: ProjectImage[];
}

interface ImageState {
  x: number;
  y: number;
  zIndex: number;
  isDragging: boolean;
  hasInteracted: boolean;
  isVisible: boolean;
  visibleDelay: number;
}

interface LightboxTransform {
  targetWidth: number;
  targetHeight: number;
  fromTransform: string;
}

function computeLightboxGeometry(
  img: ProjectImage,
  sourceRect: DOMRect | null,
  isMobile: boolean
): LightboxTransform {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const boxLeft = isMobile ? 0 : vw * 0.4;
  const boxTop = isMobile ? 0 : HEADER_HEIGHT_PX;
  const boxWidth = isMobile ? vw : vw * 0.6;
  const boxHeight = isMobile ? vh : vh - HEADER_HEIGHT_PX;
  const padX = isMobile ? 24 : 80;
  const padY = isMobile ? 24 : 48;

  const availW = Math.max(120, boxWidth - padX * 2);
  const availH = Math.max(120, boxHeight - padY * 2);
  const aspect =
    sourceRect && sourceRect.height > 0
      ? sourceRect.width / sourceRect.height
      : img.width / img.height;

  let targetWidth = availW;
  let targetHeight = availW / aspect;
  if (targetHeight > availH) {
    targetHeight = availH;
    targetWidth = availH * aspect;
  }

  if (!sourceRect || sourceRect.width === 0 || sourceRect.height === 0) {
    return {
      targetWidth,
      targetHeight,
      fromTransform: "translate3d(0, 24px, 0) scale(0.92)",
    };
  }

  const targetCenterX = boxLeft + boxWidth / 2;
  const targetCenterY = boxTop + boxHeight / 2;
  const sourceCenterX = sourceRect.left + sourceRect.width / 2;
  const sourceCenterY = sourceRect.top + sourceRect.height / 2;

  const dx = sourceCenterX - targetCenterX;
  const dy = sourceCenterY - targetCenterY;
  const scaleX = sourceRect.width / targetWidth;
  const scaleY = sourceRect.height / targetHeight;

  return {
    targetWidth,
    targetHeight,
    fromTransform: `translate3d(${dx}px, ${dy}px, 0) scale(${scaleX}, ${scaleY})`,
  };
}

export const ImageCanvas = ({ images }: ImageCanvasProps) => {
  const isMobile = useIsMobile();
  const maxZRef = useRef(
    Math.max(...images.map((img, i) => img.zIndex ?? i + 1), images.length) + 1
  );
  const dragStartRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const canvasRef = useRef<HTMLDivElement>(null);
  const sentinelRefs = useRef<(HTMLDivElement | null)[]>([]);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const lightboxRef = useRef<HTMLDivElement>(null);
  const lastFocusedRef = useRef<HTMLElement | null>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const rafRef = useRef<number | null>(null);
  const [containerWidth, setContainerWidth] = useState(REFERENCE_WIDTH);
  const [imageStates, setImageStates] = useState<ImageState[]>(() =>
    images.map((img, i) => ({
      x: img.x,
      y: img.y,
      zIndex: img.zIndex ?? i + 1,
      isDragging: false,
      hasInteracted: false,
      isVisible: false,
      visibleDelay: 0,
    }))
  );
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [lightboxPhase, setLightboxPhase] = useState<"entering" | "open" | "closing">("open");
  const [lightboxGeom, setLightboxGeom] = useState<LightboxTransform | null>(null);
  const [stepDirection, setStepDirection] = useState<"next" | "prev" | null>(null);

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  useEffect(() => {
    if (isMobile) return;
    const scrollParent = canvasRef.current?.closest("[data-scroll-panel]") as HTMLElement | null;
    if (!scrollParent) return;

    setContainerWidth(scrollParent.clientWidth);

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        setContainerWidth(entry.contentRect.width);
      }
    });
    resizeObserver.observe(scrollParent);

    return () => resizeObserver.disconnect();
  }, [isMobile]);

  useEffect(() => {
    if (isMobile) return;
    const scrollParent = canvasRef.current?.closest("[data-scroll-panel]") as HTMLElement | null;

    const observer = new IntersectionObserver(
      (entries) => {
        const revealed = new Map<number, number>();
        let batchOrder = 0;

        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = Number(entry.target.getAttribute("data-index"));
            if (!Number.isNaN(index)) {
              revealed.set(index, Math.min(batchOrder * 80, MAX_STAGGER_DELAY_MS));
              batchOrder += 1;
              observer.unobserve(entry.target);
            }
          }
        });

        if (revealed.size > 0) {
          setImageStates((prev) =>
            prev.map((state, i) => {
              const delay = revealed.get(i);
              return delay !== undefined
                ? { ...state, isVisible: true, visibleDelay: delay }
                : state;
            })
          );
        }
      },
      {
        root: scrollParent,
        threshold: 0.1,
        rootMargin: "50px 0px 0px 0px",
      }
    );

    sentinelRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, [isMobile]);

  const openLightbox = useCallback(
    (index: number) => {
      const img = images[index];
      if (!img) return;

      if (closeTimerRef.current) {
        clearTimeout(closeTimerRef.current);
        closeTimerRef.current = null;
      }
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }

      lastFocusedRef.current = document.activeElement as HTMLElement | null;
      const sourceRect = cardRefs.current[index]?.getBoundingClientRect() ?? null;
      const geom = computeLightboxGeometry(img, sourceRect, isMobile);
      const prefersReducedMotion =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      setStepDirection(null);
      setLightboxGeom(geom);
      setLightboxIndex(index);

      if (prefersReducedMotion) {
        setLightboxPhase("open");
        return;
      }

      // FLIP: paint at exact source position & scale, then transition to centered target
      setLightboxPhase("entering");
      rafRef.current = requestAnimationFrame(() => {
        rafRef.current = requestAnimationFrame(() => {
          setLightboxPhase("open");
          rafRef.current = null;
        });
      });
    },
    [images, isMobile]
  );

  const closeLightbox = useCallback(() => {
    if (lightboxIndex === null || lightboxPhase === "closing") return;

    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) {
      setLightboxIndex(null);
      setLightboxGeom(null);
      setLightboxPhase("open");
      lastFocusedRef.current?.focus();
      lastFocusedRef.current = null;
      return;
    }

    // Re-measure source card so the image flies cleanly back to where it lives on the board
    const currentImg = images[lightboxIndex];
    const sourceRect = cardRefs.current[lightboxIndex]?.getBoundingClientRect() ?? null;
    const isSourceInView =
      sourceRect &&
      sourceRect.bottom > 0 &&
      sourceRect.top < window.innerHeight &&
      sourceRect.right > 0 &&
      sourceRect.left < window.innerWidth;

    if (currentImg) {
      setLightboxGeom(
        computeLightboxGeometry(currentImg, isSourceInView ? sourceRect : null, isMobile)
      );
    }

    setStepDirection(null);
    setLightboxPhase("closing");
    closeTimerRef.current = setTimeout(() => {
      setLightboxIndex(null);
      setLightboxGeom(null);
      setLightboxPhase("open");
      lastFocusedRef.current?.focus();
      lastFocusedRef.current = null;
      closeTimerRef.current = null;
    }, CLOSE_DURATION_MS);
  }, [lightboxIndex, lightboxPhase, images, isMobile]);

  const stepLightbox = useCallback(
    (delta: 1 | -1) => {
      if (lightboxIndex === null || images.length === 0) return;
      const nextIndex = (lightboxIndex + delta + images.length) % images.length;
      const nextImg = images[nextIndex];
      if (!nextImg) return;

      setStepDirection(delta === 1 ? "next" : "prev");
      setLightboxGeom(computeLightboxGeometry(nextImg, null, isMobile));
      setLightboxIndex(nextIndex);
      setLightboxPhase("open");
    },
    [lightboxIndex, images, isMobile]
  );

  useEffect(() => {
    if (lightboxIndex === null) return;

    lightboxRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeLightbox();
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        stepLightbox(1);
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        stepLightbox(-1);
      }
    };

    const handleResize = () => {
      const currentImg = images[lightboxIndex];
      if (!currentImg) return;
      const sourceRect = cardRefs.current[lightboxIndex]?.getBoundingClientRect() ?? null;
      setLightboxGeom(computeLightboxGeometry(currentImg, sourceRect, isMobile));
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
    };
  }, [lightboxIndex, closeLightbox, stepLightbox, images, isMobile]);

  const handleDragStart = useCallback((index: number, x: number, y: number) => {
    dragStartRef.current = { x, y };
    setImageStates((prev) =>
      prev.map((state, i) =>
        i === index ? { ...state, isDragging: true, hasInteracted: true } : state
      )
    );
  }, []);

  const handleDragStop = useCallback(
    (index: number, pixelX: number, pixelY: number) => {
      const wasDragged =
        Math.abs(pixelX - dragStartRef.current.x) > CLICK_DRAG_THRESHOLD_PX ||
        Math.abs(pixelY - dragStartRef.current.y) > CLICK_DRAG_THRESHOLD_PX;

      const containerW =
        canvasRef.current?.closest("[data-scroll-panel]")?.clientWidth || REFERENCE_WIDTH;
      const currentScale = (containerW / REFERENCE_WIDTH) * IMAGE_SCALE;
      const clampedPixelX = Math.max(0, pixelX);
      const clampedPixelY = Math.max(0, pixelY);
      const refX = (clampedPixelX / containerW) * REFERENCE_WIDTH;
      const refY = clampedPixelY / currentScale;

      maxZRef.current += 1;
      setImageStates((prev) =>
        prev.map((state, i) =>
          i === index
            ? {
                ...state,
                x: refX,
                y: refY,
                zIndex: maxZRef.current,
                isDragging: false,
                hasInteracted: true,
                visibleDelay: 0,
              }
            : state
        )
      );

      if (!wasDragged) {
        openLightbox(index);
      }
    },
    [openLightbox]
  );

  const renderLightbox = () => {
    if (lightboxIndex === null || !images[lightboxIndex] || !lightboxGeom) return null;
    const activeImg = images[lightboxIndex];
    const isAtTarget = lightboxPhase === "open";

    return (
      <div
        ref={lightboxRef}
        className={styles.lightbox}
        role="dialog"
        aria-modal="true"
        aria-label="Image detail"
        tabIndex={-1}
        onClick={closeLightbox}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            closeLightbox();
          }
        }}
      >
        <div
          className={`${styles.lightboxBackdrop} ${isAtTarget ? styles.backdropVisible : ""}`}
          aria-hidden="true"
        />
        <div
          key={lightboxIndex}
          className={`${styles.lightboxFrame} ${
            lightboxPhase === "open"
              ? styles.lightboxFrameOpen
              : lightboxPhase === "closing"
                ? styles.lightboxFrameClosing
                : styles.lightboxFrameEntering
          } ${
            stepDirection === "next"
              ? styles.stepNext
              : stepDirection === "prev"
                ? styles.stepPrev
                : ""
          }`}
          style={{
            width: lightboxGeom.targetWidth,
            height: lightboxGeom.targetHeight,
            transform: isAtTarget ? "translate3d(0, 0, 0) scale(1, 1)" : lightboxGeom.fromTransform,
            opacity:
              lightboxPhase === "closing" &&
              lightboxGeom.fromTransform.includes("scale(0.92)")
                ? 0
                : 1,
          }}
        >
          <Image
            src={activeImg.src}
            alt=""
            width={activeImg.width * 2}
            height={activeImg.height * 2}
            className={`${styles.lightboxImage} ${
              activeImg.fit === "contain" ? styles.imageContain : ""
            }`}
            unoptimized
          />
        </div>
      </div>
    );
  };

  // Mobile: vertical image stack with FLIP detail zoom
  if (isMobile) {
    return (
      <>
        <div className={styles.mobileStack}>
          {images.map((img, index) => (
            <button
              key={img.src + "-" + index}
              ref={(el) => {
                cardRefs.current[index] = el;
              }}
              type="button"
              className={styles.mobileImageWrapper}
              style={{ visibility: lightboxIndex === index ? "hidden" : "visible" }}
              onClick={() => openLightbox(index)}
              aria-label={`View image ${index + 1}`}
            >
              <Image
                src={img.src}
                alt=""
                width={img.width}
                height={img.height}
                className={`${styles.mobileImage} ${
                  img.fit === "contain" ? styles.mobileImageContain : ""
                }`}
                unoptimized
              />
            </button>
          ))}
        </div>

        {renderLightbox()}
      </>
    );
  }

  // Desktop: bounded draggable canvas with FLIP detail zoom
  const scale = (containerWidth / REFERENCE_WIDTH) * IMAGE_SCALE;
  const canvasHeight =
    Math.max(...images.map((img) => img.y * scale + img.height * scale), 800) + 80;

  return (
    <>
      <div ref={canvasRef} className={styles.canvas} style={{ height: canvasHeight }}>
        {images.map((img, index) => {
          const state = imageStates[index];
          if (!state) return null;
          const scaledW = Math.min(img.width * scale, containerWidth);
          const scaledH = img.height * scale;
          const maxPixelX = Math.max(0, containerWidth - scaledW);
          const maxPixelY = Math.max(0, canvasHeight - scaledH);
          const pixelX = Math.min(
            Math.max(0, (state.x / REFERENCE_WIDTH) * containerWidth),
            maxPixelX
          );
          const scaledY = Math.min(Math.max(0, state.y * scale), maxPixelY);
          const opacityTransition = state.isDragging
            ? "none"
            : state.hasInteracted
              ? "opacity 0.15s ease-out"
              : `opacity 0.8s ease-out ${state.visibleDelay}ms`;

          return (
            <Fragment key={img.src + "-" + index}>
              <div
                ref={(el) => {
                  sentinelRefs.current[index] = el;
                }}
                data-index={index}
                style={{
                  position: "absolute",
                  left: Math.min(
                    Math.max(0, (img.x / REFERENCE_WIDTH) * containerWidth),
                    maxPixelX
                  ),
                  top: Math.min(Math.max(0, img.y * scale), maxPixelY),
                  width: scaledW,
                  height: scaledH,
                  pointerEvents: "none",
                }}
              />
              <Rnd
                bounds="parent"
                position={{ x: pixelX, y: scaledY }}
                size={{ width: scaledW, height: scaledH }}
                enableResizing={false}
                onDragStart={(_e, d) => {
                  handleDragStart(index, d.x, d.y);
                }}
                onDragStop={(_e, d) => {
                  handleDragStop(index, d.x, d.y);
                }}
                style={{
                  zIndex: state.zIndex,
                  opacity: state.isVisible ? (state.isDragging ? 0.6 : 1) : 0,
                  transition: opacityTransition,
                  cursor: state.isDragging ? "grabbing" : "grab",
                  visibility: lightboxIndex === index ? "hidden" : "visible",
                }}
              >
                <div
                  ref={(el) => {
                    cardRefs.current[index] = el;
                  }}
                  className={styles.imageInner}
                  tabIndex={0}
                  role="button"
                  aria-label={`View image ${index + 1}`}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      openLightbox(index);
                    }
                  }}
                  style={{
                    transform: `translateY(${state.isVisible ? 0 : 40}px)`,
                    transition:
                      state.isDragging || state.hasInteracted
                        ? "none"
                        : `transform 0.8s ease-out ${state.visibleDelay}ms`,
                  }}
                >
                  <Image
                    src={img.src}
                    alt=""
                    width={Math.round(scaledW)}
                    height={Math.round(scaledH)}
                    className={`${styles.image} ${
                      img.fit === "contain" ? styles.imageContain : ""
                    }`}
                    unoptimized
                    draggable={false}
                  />
                </div>
              </Rnd>
            </Fragment>
          );
        })}
      </div>

      {renderLightbox()}
    </>
  );
};
