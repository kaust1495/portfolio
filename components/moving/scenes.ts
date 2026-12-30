export type Scene = {
  /** Screens of scrolling this scene lasts. */
  len: number;
  /** How much of the height each line of the headline gets. One row for each step of the scene. */
  share: number[][];
  /** Left edge of his photo, in % of the width, when the scene starts and once it has opened. 100 means he has left. */
  photo: [number, number];
  /** On a phone he comes from below instead: the height he takes, as a part of the screen. */
  low?: [number, number];
  /** First and last frame of the photo shoot shown in this scene. */
  frames: [number, number];
  /** The headline starts out this narrow (font width axis), so the first scene opens tight. */
  narrow?: number;
  /** The words move to the right half when the real thing comes in. */
  side?: boolean;
  /** Height of the band along the bottom, as a part of the screen width. */
  strip?: number;
};

const five = [0, 1, 2, 3, 4];

/* Same order as the sections in app/page.tsx. */
export const scenes: Scene[] = [
  { len: 1.7, share: [[0.34, 0.33, 0.33, 0, 0], [0.1, 0.1, 0.12, 0.3, 0.38]], photo: [45, 70], low: [0.5, 0.38], frames: [0, 5], narrow: 34 },
  { len: 1.5, share: [[0.25, 0.25, 0.25, 0.25], [0.27, 0.25, 0.24, 0.24]], photo: [0, 69], frames: [5, 8] },
  { len: 1.7, share: [[0.4, 0.6, 0, 0], [0.17, 0.23, 0.3, 0.3]], photo: [0, 100], frames: [8, 8] },
  { len: 1.7, share: [[0.48, 0.52, 0, 0], [0.2, 0.22, 0.27, 0.31]], photo: [0, 100], frames: [8, 7], side: true },
  { len: 1.6, share: [[0.5, 0.5, 0, 0], [0.2, 0.2, 0.29, 0.31]], photo: [0, 100], frames: [7, 6] },
  { len: 2, share: [[0.62, 0.19, 0.19], [0.19, 0.62, 0.19], [0.19, 0.19, 0.62]], photo: [0, 100], frames: [6, 5], strip: 0.268 },
  { len: 2.6, share: five.map((step) => five.map((line) => (line === step ? 0.48 : 0.13))), photo: [0, 64], frames: [5, 8] },
  { len: 1.7, share: [[0.5, 0.5, 0, 0], [0.2, 0.2, 0.3, 0.3]], photo: [0, 100], frames: [8, 8], strip: 0.2625 },
  { len: 1, share: [[0.5, 0.5, 0, 0], [0.2, 0.22, 0.29, 0.29]], photo: [0, 62], frames: [8, 10] },
];

/** Where his face is in each frame, as a part of the picture's width, so it stays in view when the photo is cropped. */
export const faces = [0.52, 0.517, 0.493, 0.5, 0.54, 0.525, 0.541, 0.54, 0.5, 0.507, 0.524];
