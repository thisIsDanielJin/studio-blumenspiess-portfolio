"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { Rnd } from "react-rnd";
import Image from "next/image";
import { projects, homeBoard } from "@/app/data/projects";
import { useIsMobile } from "@/app/hooks/useIsMobile";
import styles from "./YellowWindow.module.scss";

const DEFAULT_WIDTH = 320;
const DEFAULT_HEIGHT = 280;
const DEFAULT_Y = 200;

function useCurrentBoard() {
  const pathname = usePathname();

  if (pathname.startsWith("/projects/")) {
    const id = pathname.split("/")[2];
    const project = projects.find((p) => p.id === id);
    if (project?.board) return project.board;
  }

  return homeBoard;
}

function getDefaultPosition(): { x: number; y: number } {
  const preferredX = Math.round(window.innerWidth * 0.405);
  const maxX = Math.max(16, window.innerWidth - DEFAULT_WIDTH - 16);
  const maxY = Math.max(80, window.innerHeight - DEFAULT_HEIGHT - 16);
  return {
    x: Math.min(preferredX, maxX),
    y: Math.min(DEFAULT_Y, maxY),
  };
}

export const YellowWindow = () => {
  const pathname = usePathname();
  const isMobile = useIsMobile();
  const [mounted, setMounted] = useState(false);
  const board = useCurrentBoard();

  useEffect(() => {
    setMounted(true);
  }, []);

  if (isMobile || !mounted) return null;

  const defaultPos = getDefaultPosition();

  return (
    <div className={styles.overlay}>
      <Rnd
        key={pathname}
        bounds="parent"
        dragHandleClassName={styles.content}
        default={{
          x: defaultPos.x,
          y: defaultPos.y,
          width: DEFAULT_WIDTH,
          height: DEFAULT_HEIGHT,
        }}
        minWidth={160}
        minHeight={120}
        maxWidth={board.width + 10}
        maxHeight={board.height + 10}
        className={styles.rndWrapper}
        resizeHandleComponent={{
          topLeft: <div className={styles.handle} aria-hidden="true" />,
          topRight: <div className={styles.handle} aria-hidden="true" />,
          bottomLeft: <div className={styles.handle} aria-hidden="true" />,
          bottomRight: <div className={styles.handle} aria-hidden="true" />,
          top: <div className={styles.handle} aria-hidden="true" />,
          right: <div className={styles.handle} aria-hidden="true" />,
          bottom: <div className={styles.handle} aria-hidden="true" />,
          left: <div className={styles.handle} aria-hidden="true" />,
        }}
      >
        <div className={styles.content} role="region" aria-label="Studio brainstorm board">
          <div className={styles.indicatorBlue} aria-hidden="true" />
          <div className={styles.indicatorYellow} aria-hidden="true" />
          <div className={styles.indicatorRed} aria-hidden="true" />

          <div className={styles.clipContainer}>
            <div
              className={styles.innerCanvas}
              style={{ width: board.width, height: board.height }}
            >
              {board.images.map((img, idx) => (
                <div
                  key={img.src + "-" + idx}
                  className={styles.pinnedImage}
                  style={{
                    left: img.x,
                    top: img.y,
                    width: img.width,
                    height: img.height,
                    zIndex: img.zIndex ?? 1,
                  }}
                >
                  <Image
                    src={img.src}
                    alt=""
                    width={img.width * 2}
                    height={img.height * 2}
                    className={styles.boardPhoto}
                    unoptimized
                    draggable={false}
                  />
                </div>
              ))}

              {board.notes.map((note, idx) => (
                <p
                  key={idx}
                  className={`${styles.note} ${
                    note.size === "lg"
                      ? styles.noteLg
                      : note.size === "sm"
                        ? styles.noteSm
                        : styles.noteMd
                  }`}
                  style={{
                    left: note.x,
                    top: note.y,
                    width: note.width,
                    zIndex: note.zIndex ?? 4,
                  }}
                >
                  {note.text}
                </p>
              ))}
            </div>
          </div>
        </div>
      </Rnd>
    </div>
  );
};
