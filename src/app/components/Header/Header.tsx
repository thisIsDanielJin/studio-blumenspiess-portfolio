"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect, useRef, useCallback } from "react";
import { projects } from "@/app/data/projects";
import { ProjectsMenu } from "./ProjectsMenu";
import styles from "./Header.module.scss";

export const Header = () => {
  const pathname = usePathname();
  const [projectsMenuOpen, setProjectsMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const projectsButtonRef = useRef<HTMLButtonElement>(null);
  const mobileToggleRef = useRef<HTMLButtonElement>(null);
  const mobileCloseRef = useRef<HTMLButtonElement>(null);

  const isActive = (path: string) => {
    if (path === "/studio-blumenspiess") return pathname === path;
    if (path === "/about") return pathname.startsWith("/about");
    if (path === "/relations") return pathname === "/relations";
    return false;
  };

  const isProjectsActive = pathname.startsWith("/projects");

  const closeProjectsMenu = useCallback((restoreFocus = false) => {
    setProjectsMenuOpen(false);
    if (restoreFocus) {
      projectsButtonRef.current?.focus();
    }
  }, []);

  const closeMobileMenu = useCallback((restoreFocus = false) => {
    setMobileMenuOpen(false);
    if (restoreFocus) {
      mobileToggleRef.current?.focus();
    }
  }, []);

  // Close menus whenever route changes
  useEffect(() => {
    setProjectsMenuOpen(false);
    setMobileMenuOpen(false);
  }, [pathname]);

  // Handle Escape key & body scroll lock for mobile menu
  useEffect(() => {
    if (!mobileMenuOpen) return;

    mobileCloseRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeMobileMenu(true);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileMenuOpen, closeMobileMenu]);

  return (
    <>
      {/* Desktop header */}
      <header className={styles.header}>
        <nav className={styles.nav} aria-label="Main navigation">
          <Link
            href="/studio-blumenspiess"
            className={`${styles.navItem} ${isActive("/studio-blumenspiess") ? styles.active : ""}`}
            aria-current={isActive("/studio-blumenspiess") ? "page" : undefined}
          >
            STUDIO.BLUMENSPIESS
          </Link>

          <Link
            href="/about"
            className={`${styles.navItem} ${isActive("/about") ? styles.active : ""}`}
            aria-current={isActive("/about") ? "page" : undefined}
          >
            ABOUT
          </Link>

          <Link
            href="/relations"
            className={`${styles.navItem} ${isActive("/relations") ? styles.active : ""}`}
            aria-label="Relations"
            aria-current={isActive("/relations") ? "page" : undefined}
          >
            +++
          </Link>

          <button
            ref={projectsButtonRef}
            type="button"
            className={`${styles.navItem} ${isProjectsActive ? styles.active : ""}`}
            onClick={() => setProjectsMenuOpen((open) => !open)}
            aria-expanded={projectsMenuOpen}
            aria-controls="projects-menu"
          >
            PROJECTS
          </button>
        </nav>
      </header>

      {/* Mobile toggle button */}
      <button
        ref={mobileToggleRef}
        type="button"
        className={styles.mobileToggle}
        onClick={() => setMobileMenuOpen(true)}
        aria-label="Open menu"
        aria-expanded={mobileMenuOpen}
        aria-controls="mobile-menu"
      >
        +
      </button>

      {/* Mobile fullscreen menu */}
      {mobileMenuOpen && (
        <div
          id="mobile-menu"
          className={styles.mobileOverlay}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <button
            ref={mobileCloseRef}
            type="button"
            className={styles.mobileClose}
            onClick={() => closeMobileMenu(true)}
            aria-label="Close menu"
          >
            ×
          </button>

          <nav className={styles.mobileNav} aria-label="Mobile navigation">
            <Link
              href="/studio-blumenspiess"
              className={styles.mobileNavItem}
              aria-current={isActive("/studio-blumenspiess") ? "page" : undefined}
              onClick={() => closeMobileMenu(false)}
            >
              STUDIO.BLUMENSPIESS
            </Link>

            <Link
              href="/about"
              className={styles.mobileNavItem}
              aria-current={isActive("/about") ? "page" : undefined}
              onClick={() => closeMobileMenu(false)}
            >
              ABOUT
            </Link>

            <Link
              href="/relations"
              className={styles.mobileNavItem}
              aria-label="Relations"
              aria-current={isActive("/relations") ? "page" : undefined}
              onClick={() => closeMobileMenu(false)}
            >
              +++
            </Link>

            <span className={styles.mobileNavItem}>PROJECTS</span>

            <div className={styles.mobileProjectsList}>
              {projects.map((project) => (
                <Link
                  key={project.id}
                  href={`/projects/${project.id}`}
                  className={styles.mobileProjectLink}
                  aria-current={pathname === `/projects/${project.id}` ? "page" : undefined}
                  onClick={() => closeMobileMenu(false)}
                >
                  {project.id}
                </Link>
              ))}
            </div>
          </nav>
        </div>
      )}

      {/* Desktop projects dropdown */}
      {projectsMenuOpen && (
        <ProjectsMenu
          onClose={closeProjectsMenu}
          triggerRef={projectsButtonRef}
          currentProjectId={pathname.startsWith("/projects/") ? pathname.split("/")[2] : undefined}
        />
      )}
    </>
  );
};
