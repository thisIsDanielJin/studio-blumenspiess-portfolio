import type { Metadata } from "next";
import { SplitLayout } from "@/app/components/SplitLayout/SplitLayout";
import { Highlight } from "@/app/components/Highlight/Highlight";
import { ImageCanvas } from "@/app/components/ImageCanvas/ImageCanvas";
import { archPhoto, type ProjectImage } from "@/app/data/projects";
import styles from "./StudioHome.module.scss";

export const metadata: Metadata = {
  title: {
    absolute: "studio.blumenspiess",
  },
  description: "Portfolio website for Studio Blumenspiess",
};

const homeImages: ProjectImage[] = [
  // Landing hero portrait (Bauhaus Masters Houses) + 2D logo overlapping bottom-right
  { src: archPhoto(26588746), x: 230, y: 0, width: 900, height: 1160 },
  { src: "/LOGO_studioblumenspiess.svg", x: 785, y: 780, width: 230, height: 462, zIndex: 25, fit: "contain" },

  // Varied architectural editorial proportions below the fold
  { src: archPhoto(32863065), x: 30, y: 1260, width: 340, height: 340 },
  { src: archPhoto(11454217), x: 320, y: 1380, width: 880, height: 400 },
  { src: archPhoto(18891781), x: 50, y: 1740, width: 380, height: 680 },
  { src: archPhoto(7359002), x: 500, y: 1920, width: 560, height: 360 },
  { src: archPhoto(17072371), x: 740, y: 2340, width: 280, height: 380 },
  { src: archPhoto(16349286), x: 40, y: 2560, width: 860, height: 540 },
  { src: archPhoto(33422515), x: 610, y: 3020, width: 440, height: 680 },
  { src: archPhoto(18891783), x: 90, y: 3260, width: 420, height: 260 },
  { src: archPhoto(2081176), x: 260, y: 3760, width: 920, height: 420 },
  { src: archPhoto(14343553), x: 40, y: 4240, width: 320, height: 320 },
  { src: archPhoto(13695916), x: 460, y: 4320, width: 520, height: 700 },
  { src: archPhoto(11312129), x: 60, y: 4720, width: 460, height: 300 },
  { src: archPhoto(3188582), x: 240, y: 5140, width: 840, height: 480 },
];

export default function StudioHomePage() {
  return (
    <SplitLayout
      left={
        <div className={styles.textContent}>
          <h1 className={styles.title}>studio.blumenspiess&#10033;</h1>{" "}
          <span className={styles.body}>
            Or repre nobis que volore as modi blandisque etus a archillor
            audisquam ipsum incte qui am dipsus conessim ipsam hariam fuga. Ro
            est, verspe poreritate mod essitatus esti am facesectem faccull
            aborem. Nam faccum eatem eos simus ut labore nobitat ioremqui sus
            moluptinci odi{" "}
            <Highlight>
              sit fugit qui conseque molessit a se nis dipit quibero cuptas
              post, te vent et doluptatem volo ist, imolum nustiur,
            </Highlight>{" "}
            utem exero exceaqui nonsequam, quo imende venis eat autem ent es
            volorporro volorest, omnis evelia volore vollit acerit essin enduciu
            mendaep tatioris num repe nihicia cus erio occuptati rem simaxim
            odigendae. Nam, verum accaes ersped quaecte net poratem volore
            senteceate conse venis verenec eratur?{" "}
            <Highlight>Quias sapisqui quam facipit omnis vendaes tibus.</Highlight>{" "}
            Or repre nobis que volore as modi blandisque etus a archillor
            audisquam ipsum incte qui am dipsus conessim ipsam hariam fuga. Ro
            est, verspe poreritate mod essitatus esti am facesectem faccull
            aborem. Nam faccum eatem eos simus ut labore nobitat ioremqui sus
            moluptinci odi sit fugit qui conseque molessit a se nis dipit
            quibero cuptas post, te vent et doluptatem volo ist, imolum
            nustiur, utem exero exceaqui nonsequam, quo imende venis eat autem
            ent es volorporro volorest, omnis evelia volore vollit acerit essin
            enduciu mendaep tatioris num repe nihicia cus erio occuptati rem
            simaxim odigendae.
          </span>
        </div>
      }
      right={<ImageCanvas images={homeImages} />}
    />
  );
}
