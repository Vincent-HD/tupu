export interface TileColor {
  readonly id: ColorId;
  readonly fill: string;
  readonly ink: string;
  readonly shape: Shape;
  readonly emoji: string;
}

export type ColorId =
  | "red"
  | "yellow"
  | "blue"
  | "green"
  | "purple"
  | "orange"
  | "pink"
  | "teal"
  | "brown";

export type Shape =
  | "circle"
  | "triangle"
  | "square"
  | "diamond"
  | "star"
  | "hexagon"
  | "plus"
  | "drop"
  | "moon";

export const tileColors: ReadonlyArray<TileColor> = [
  { id: "red", fill: "#ff6b5b", ink: "#2b0a06", shape: "circle", emoji: "🟥" },
  { id: "yellow", fill: "#ffd23f", ink: "#2a2000", shape: "triangle", emoji: "🟨" },
  { id: "blue", fill: "#4ea8ff", ink: "#04203d", shape: "square", emoji: "🟦" },
  { id: "green", fill: "#3ccf8e", ink: "#032a18", shape: "diamond", emoji: "🟩" },
  { id: "purple", fill: "#a77bf3", ink: "#1d0b3a", shape: "star", emoji: "🟪" },
  { id: "orange", fill: "#ff9f43", ink: "#2d1300", shape: "hexagon", emoji: "🟧" },
  { id: "pink", fill: "#ff7eb6", ink: "#350519", shape: "plus", emoji: "🩷" },
  { id: "teal", fill: "#19c2c2", ink: "#012828", shape: "drop", emoji: "🩵" },
  { id: "brown", fill: "#b08060", ink: "#1f1006", shape: "moon", emoji: "🟫" },
];

export const colorAt = (index: number): TileColor => tileColors[index] ?? tileColors[0]!;
