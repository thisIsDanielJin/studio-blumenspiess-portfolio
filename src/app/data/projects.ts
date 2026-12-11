export interface ProjectImage {
  src: string;
  x: number;
  y: number;
  width: number;
  height: number;
  zIndex?: number;
  fit?: "cover" | "contain";
}

export interface BoardImage {
  src: string;
  x: number;
  y: number;
  width: number;
  height: number;
  zIndex?: number;
}

export interface BoardNote {
  text: string;
  x: number;
  y: number;
  width: number;
  size?: "sm" | "md" | "lg";
  zIndex?: number;
}

export interface ProjectBoard {
  width: number;
  height: number;
  notes: BoardNote[];
  images: BoardImage[];
}

export interface Project {
  id: string;
  title: string;
  description: string;
  highlightRanges?: string[];
  images: ProjectImage[];
  previewImage: string;
  board?: ProjectBoard;
}

export function archPhoto(id: number, width = 1200): string {
  return `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${width}`;
}

// Curated architectural photo sets per studio brainstorm board:
// [b1: portrait, b2: landscape, b3: portrait, b4: square/detail, b5: landscape, b6: landscape]
const BOARD_PHOTO_SETS: readonly [number, number, number, number, number, number][] = [
  [18891781, 11454217, 17072371, 32863065, 7359002, 18891783],
  [26588746, 2081176, 33422515, 14343553, 16349286, 12884282],
  [34038197, 7359002, 12953488, 32863065, 18891783, 11312129],
  [13695916, 4328661, 17834435, 14343553, 3188582, 11673953],
  [12246538, 15535463, 14012263, 32863065, 6913488, 29579409],
  [31711724, 33650451, 19013701, 14343553, 11454217, 10589445],
  [18344674, 16349286, 13096522, 32863065, 2081176, 7359002],
  [17330503, 11312129, 30464858, 14343553, 12884282, 4328661],
  [17501617, 3188582, 16230741, 32863065, 11673953, 18891783],
];

function makeStudioBoard(setIndex: number): ProjectBoard {
  const photos = BOARD_PHOTO_SETS[setIndex % BOARD_PHOTO_SETS.length];
  const shift = (setIndex % 3) * 16;

  return {
    width: 860,
    height: 620,
    notes: [
      {
        text: "Or repre nobis que volore as modi blandisque etus a archillor audisquam ipsum incte qui am dipsus conessim",
        x: 16,
        y: 20,
        width: 172,
        size: "md",
        zIndex: 4,
      },
      {
        text: "Or repre nobis que volore as modi blandisque etus a archillor",
        x: 186,
        y: 162,
        width: 120,
        size: "sm",
        zIndex: 5,
      },
      {
        text: "1:50 ?",
        x: 356 + shift,
        y: 28,
        width: 80,
        size: "lg",
        zIndex: 6,
      },
      {
        text: "Ro est, verspe poreritate mod essitatus esti am facesectem faccull aborem. Nam faccum eatem eos simus.",
        x: 342,
        y: 266 - shift,
        width: 208,
        size: "md",
        zIndex: 5,
      },
      {
        text: "utem exero exceaqui nonsequam, quo imende venis eat autem",
        x: 24,
        y: 374,
        width: 146,
        size: "sm",
        zIndex: 5,
      },
      {
        text: "material / light / proportion",
        x: 590 - shift,
        y: 74,
        width: 210,
        size: "sm",
        zIndex: 6,
      },
      {
        text: "Nam, verum accaes ersped quaecte net poratem volore senteceate conse venis verenec eratur? Quias sapisqui quam.",
        x: 548,
        y: 444,
        width: 256,
        size: "md",
        zIndex: 5,
      },
      {
        text: "1:20 detail",
        x: 256,
        y: 534,
        width: 110,
        size: "sm",
        zIndex: 6,
      },
    ],
    images: [
      {
        src: archPhoto(photos[0], 600),
        x: 12,
        y: 172,
        width: 108,
        height: 136,
        zIndex: 2,
      },
      {
        src: archPhoto(photos[1], 700),
        x: 326,
        y: 76 + shift,
        width: 216,
        height: 136,
        zIndex: 2,
      },
      {
        src: archPhoto(photos[2], 700),
        x: 618,
        y: 126,
        width: 196,
        height: 268,
        zIndex: 3,
      },
      {
        src: archPhoto(photos[3], 600),
        x: 182,
        y: 350,
        width: 148,
        height: 148,
        zIndex: 3,
      },
      {
        src: archPhoto(photos[4], 600),
        x: 358,
        y: 416,
        width: 172,
        height: 108,
        zIndex: 2,
      },
      {
        src: archPhoto(photos[5], 500),
        x: 48,
        y: 468,
        width: 124,
        height: 92,
        zIndex: 4,
      },
    ],
  };
}

export const homeBoard: ProjectBoard = makeStudioBoard(0);

export const projects: Project[] = [
  {
    id: "01",
    title: "projekt 01",
    description:
      "Or repre nobis que volore as modi blandisque etus a archillor audisquam ipsum incte qui am dipsus conessim ipsam hariam fuga. Ro est, verspe poreritate mod essitatus esti am facesectem faccull aborem. Nam faccum eatem eos simus ut labore nobitat ioremqui sus moluptinci odi sit fugit qui conseque molessit a se nis dipit quibero cuptas post, te vent et doluptatem volo ist, imolum nustiur, utem exero exceaqui nonsequam, quo imende venis eat autem ent es volorporro volorest, omnis evelia volore vollit acerit essin enduciu mendaep tatioris num repe nihicia cus erio occuptati rem simaxim odigendae. Nam, verum accaes ersped quaecte net poratem volore senteceate conse venis verenec eratur? Quias sapisqui quam facipit omnis vendaes tibus.",
    images: [
      { src: archPhoto(18891781), x: 180, y: 0, width: 860, height: 1060 },
      { src: archPhoto(32863065), x: 20, y: 820, width: 320, height: 320 },
      { src: archPhoto(11454217), x: 280, y: 1140, width: 900, height: 420 },
      { src: archPhoto(13695916), x: 30, y: 1460, width: 380, height: 680 },
      { src: archPhoto(18891783), x: 480, y: 1680, width: 540, height: 380 },
      { src: archPhoto(9729400), x: 740, y: 2020, width: 280, height: 360 },
      { src: archPhoto(2081176), x: 60, y: 2260, width: 820, height: 520 },
      { src: archPhoto(12246538), x: 620, y: 2680, width: 440, height: 660 },
      { src: archPhoto(12884282), x: 110, y: 2920, width: 420, height: 280 },
      { src: archPhoto(16349286), x: 360, y: 3420, width: 780, height: 400 },
    ],
    previewImage: archPhoto(18891781, 1000),
    board: makeStudioBoard(1),
  },
  {
    id: "02",
    title: "projekt 02",
    description:
      "Or repre nobis que volore as modi blandisque etus a archillor audisquam ipsum incte qui am dipsus conessim ipsam hariam fuga. Ro est, verspe poreritate mod essitatus esti am facesectem faccull aborem. Nam faccum eatem eos simus ut labore nobitat ioremqui sus moluptinci odi sit fugit qui conseque molessit a se nis dipit quibero cuptas post, te vent et doluptatem volo ist, imolum nustiur.",
    images: [
      { src: archPhoto(7359002), x: 240, y: 20, width: 920, height: 520 },
      { src: archPhoto(17072371), x: 40, y: 420, width: 360, height: 640 },
      { src: archPhoto(32863065), x: 490, y: 620, width: 560, height: 560 },
      { src: archPhoto(14343553), x: 140, y: 1160, width: 300, height: 220 },
      { src: archPhoto(11312129), x: 320, y: 1320, width: 840, height: 440 },
      { src: archPhoto(12953488), x: 50, y: 1700, width: 440, height: 660 },
    ],
    previewImage: archPhoto(17072371, 1000),
    board: makeStudioBoard(2),
  },
  {
    id: "03",
    title: "projekt 03",
    description:
      "Or repre nobis que volore as modi blandisque etus a archillor audisquam ipsum incte qui am dipsus conessim ipsam hariam fuga. Ro est, verspe poreritate mod essitatus esti am facesectem faccull aborem. Nam faccum eatem eos simus ut labore nobitat ioremqui sus moluptinci odi sit fugit qui conseque molessit a se nis dipit quibero cuptas post, te vent et doluptatem volo ist, imolum nustiur, utem exero exceaqui nonsequam, quo imende venis eat autem ent es volorporro volorest, omnis evelia volore vollit acerit essin enduciu mendaep tatioris num repe nihicia cus erio occuptati rem simaxim odigendae.",
    images: [
      { src: archPhoto(33422515), x: 260, y: 0, width: 800, height: 1040 },
      { src: archPhoto(4328661), x: 30, y: 540, width: 340, height: 240 },
      { src: archPhoto(3188582), x: 80, y: 1120, width: 880, height: 380 },
      { src: archPhoto(17834435), x: 660, y: 1440, width: 380, height: 620 },
      { src: archPhoto(11673953), x: 60, y: 1660, width: 520, height: 380 },
      { src: archPhoto(32863065), x: 460, y: 2120, width: 280, height: 280 },
      { src: archPhoto(33650451), x: 280, y: 2380, width: 860, height: 480 },
      { src: archPhoto(19013701), x: 40, y: 2740, width: 400, height: 660 },
      { src: archPhoto(14343553), x: 540, y: 3020, width: 540, height: 340 },
    ],
    previewImage: archPhoto(33422515, 1000),
    board: makeStudioBoard(3),
  },
  {
    id: "04",
    title: "projekt 04",
    description:
      "Or repre nobis que volore as modi blandisque etus a archillor audisquam ipsum incte qui am dipsus conessim ipsam hariam fuga. Ro est, verspe poreritate mod essitatus esti am facesectem faccull aborem. Nam faccum eatem eos simus ut labore nobitat ioremqui sus moluptinci odi sit fugit qui conseque molessit a se nis dipit quibero cuptas post, te vent et doluptatem volo ist, imolum nustiur, utem exero exceaqui nonsequam.",
    images: [
      { src: archPhoto(15535463), x: 200, y: 0, width: 940, height: 460 },
      { src: archPhoto(14012263), x: 40, y: 540, width: 420, height: 700 },
      { src: archPhoto(32863065), x: 640, y: 660, width: 320, height: 320 },
      { src: archPhoto(6913488), x: 380, y: 1080, width: 760, height: 520 },
      { src: archPhoto(34038197), x: 80, y: 1500, width: 340, height: 560 },
      { src: archPhoto(29579409), x: 480, y: 1740, width: 620, height: 340 },
    ],
    previewImage: archPhoto(15535463, 1000),
    board: makeStudioBoard(4),
  },
  {
    id: "05",
    title: "projekt 05",
    description:
      "Or repre nobis que volore as modi blandisque etus a archillor audisquam ipsum incte qui am dipsus conessim ipsam hariam fuga. Ro est, verspe poreritate mod essitatus esti am facesectem faccull aborem.",
    images: [
      { src: archPhoto(31711724), x: 300, y: 0, width: 780, height: 980 },
      { src: archPhoto(10589445), x: 30, y: 640, width: 360, height: 260 },
      { src: archPhoto(16349286), x: 100, y: 1080, width: 880, height: 400 },
      { src: archPhoto(17330503), x: 580, y: 1520, width: 460, height: 640 },
      { src: archPhoto(32863065), x: 120, y: 1740, width: 320, height: 320 },
    ],
    previewImage: archPhoto(31711724, 1000),
    board: makeStudioBoard(5),
  },
  {
    id: "06",
    title: "projekt 06",
    description:
      "Or repre nobis que volore as modi blandisque etus a archillor audisquam ipsum incte qui am dipsus conessim ipsam hariam fuga. Ro est, verspe poreritate mod essitatus esti am facesectem faccull aborem.",
    images: [
      { src: archPhoto(18891783), x: 240, y: 0, width: 900, height: 480 },
      { src: archPhoto(18344674), x: 40, y: 540, width: 340, height: 600 },
      { src: archPhoto(7359002), x: 480, y: 620, width: 620, height: 460 },
      { src: archPhoto(14343553), x: 700, y: 1180, width: 280, height: 280 },
      { src: archPhoto(2081176), x: 80, y: 1320, width: 800, height: 540 },
    ],
    previewImage: archPhoto(18344674, 1000),
    board: makeStudioBoard(6),
  },
  {
    id: "07",
    title: "projekt 07",
    description:
      "Or repre nobis que volore as modi blandisque etus a archillor audisquam ipsum incte qui am dipsus conessim ipsam hariam fuga. Ro est, verspe poreritate mod essitatus esti am facesectem faccull aborem.",
    images: [
      { src: archPhoto(13096522), x: 220, y: 0, width: 840, height: 1020 },
      { src: archPhoto(32863065), x: 30, y: 740, width: 300, height: 300 },
      { src: archPhoto(11454217), x: 260, y: 1120, width: 920, height: 380 },
      { src: archPhoto(11350282), x: 60, y: 1520, width: 420, height: 660 },
      { src: archPhoto(12884282), x: 520, y: 1720, width: 580, height: 380 },
      { src: archPhoto(16230741), x: 640, y: 2180, width: 340, height: 480 },
    ],
    previewImage: archPhoto(13096522, 1000),
    board: makeStudioBoard(7),
  },
  {
    id: "08",
    title: "projekt 08",
    description:
      "Or repre nobis que volore as modi blandisque etus a archillor audisquam ipsum incte qui am dipsus conessim ipsam hariam fuga. Ro est, verspe poreritate mod essitatus esti am facesectem faccull aborem.",
    images: [
      { src: archPhoto(4328661), x: 220, y: 0, width: 920, height: 520 },
      { src: archPhoto(17501617), x: 580, y: 580, width: 460, height: 720 },
      { src: archPhoto(14343553), x: 60, y: 680, width: 360, height: 260 },
      { src: archPhoto(3188582), x: 40, y: 1180, width: 740, height: 460 },
      { src: archPhoto(17636532), x: 700, y: 1520, width: 300, height: 460 },
      { src: archPhoto(11673953), x: 260, y: 1860, width: 820, height: 400 },
    ],
    previewImage: archPhoto(17501617, 1000),
    board: makeStudioBoard(8),
  },
];
