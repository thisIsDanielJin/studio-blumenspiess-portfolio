import type { Metadata } from "next";
import styles from "./Relations.module.scss";

export const metadata: Metadata = {
  title: "Relations",
  description: "Relations and collaborators of Studio Blumenspiess",
};

export default function RelationsPage() {
  return (
    <div className={styles.container}>
      <div className={styles.content} tabIndex={0} role="region" aria-label="Relations">
        <h1 className={styles.heading}>relations &#10033;</h1>
        <p className={styles.body}>
          Verspe poreritate mod essitatus esti am facesectem faccull aborem. Nam
          faccum eatem eos simus ut labore nobitat ioremqui sus moluptinci odi
          sit fugit qui conseque molessit a se nis dipit quibero cuptas post, te
          vent et doluptatem volo ist, imolum nustiur, utem exero exceaqui
          nonsequam, quo imende venis eat autem ent es volorporro volorest.
        </p>
        <p className={styles.body}>
          Verspe poreritate mod essitatus esti am facesectem faccull aborem. Nam
          faccum eatem eos simus ut labore nobitat ioremqui sus moluptinci odi
          sit fugit qui conseque molessit a se nis dipit quibero cuptas post, te
          vent et doluptatem volo ist, imolum nustiur, utem exero exceaqui
          nonsequam, quo imende venis eat autem ent es volorporro volorest,
          omnis evelia volore vollit acerit essin enduciu mendaep tatioris num
          repe nihicia cus erio occuptati rem simaxim odigendae.
        </p>
      </div>
    </div>
  );
}
