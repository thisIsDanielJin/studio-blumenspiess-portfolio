"use client";

import { useState, useEffect, useRef, type RefObject } from "react";
import Link from "next/link";
import Image from "next/image";
import { projects } from "@/app/data/projects";
import styles from "./ProjectsMenu.module.scss";

interface ProjectsMenuProps {
  onClose: (restoreFocus?: boolean) => void;
  triggerRef?: RefObject<HTMLButtonElement | null>;
  currentProjectId?: string;
}

export const ProjectsMenu = ({
  onClose,
  triggerRef,
  currentProjectId,
}: ProjectsMenuProps) => {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const hoveredProject = projects.find((p) => p.id === hoveredId);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose(true);
      }
    };

    const handlePointerDown = (event: MouseEvent) => {
      const target = event.target as Node;
      if (
        menuRef.current?.contains(target) ||
        triggerRef?.current?.contains(target)
      ) {
        return;
      }
      onClose(false);
    };

    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handlePointerDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handlePointerDown);
    };
  }, [onClose, triggerRef]);

  return (
    <div
      id="projects-menu"
      ref={menuRef}
      className={styles.menu}
      role="region"
      aria-label="Projects"
    >
      <div className={styles.list}>
        {projects.map((project) => (
          <Link
            key={project.id}
            href={`/projects/${project.id}`}
            className={`${styles.item} ${project.id === currentProjectId ? styles.active : ""}`}
            aria-current={project.id === currentProjectId ? "page" : undefined}
            aria-label={`Project ${project.id}`}
            onMouseEnter={() => setHoveredId(project.id)}
            onMouseLeave={() => setHoveredId(null)}
            onFocus={() => setHoveredId(project.id)}
            onBlur={() => setHoveredId(null)}
            onClick={() => onClose(false)}
          >
            {project.id}
          </Link>
        ))}
      </div>

      {hoveredProject && (
        <div className={styles.preview} aria-hidden="true">
          <Image
            src={hoveredProject.previewImage}
            alt={hoveredProject.title}
            width={800}
            height={600}
            unoptimized
          />
        </div>
      )}
    </div>
  );
};
