export type ColorTypes =
  | "transparent"
  | "primary"
  | "secondary"
  | "color-1"
  | "color-2"
  | "green"
  | "background"
  | "grey"
  | "white";

export type ColorProps = {
  // eslint-disable-next-line no-unused-vars
  [key in ColorTypes]: string;
};
