import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import styles from "./Loading.module.scss";

export const metadata: Metadata = {
  title: {
    absolute: "studio.blumenspiess",
  },
  description: "Portfolio website for Studio Blumenspiess",
};

export default function StartPage() {
  return (
    <main className={styles.startPage}>
      <Link
        href="/studio-blumenspiess"
        className={styles.logoLink}
        aria-label="Enter Studio Blumenspiess"
      >
        <Image
          src="/LOGO_studioblumenspiess.svg"
          alt="Studio Blumenspiess"
          width={672}
          height={1351}
          className={styles.logo}
          priority
        />
      </Link>
    </main>
  );
}
