/* eslint-disable no-unused-vars */
import { ColorTypes } from "../elements/Color";

export type ThemeType = {
  primary: ColorTypes;
  secondary: ColorTypes;
};

export type ContentContextType = {
  data: any;
  isLoading: boolean;
  theme: ThemeType;
};

export type ContextNames =
  | "PodcastContext"
  | "CourseContext"
  | "AudioBookContext";

export type ContentContextPropsType = {
  id: number;
  children: any;
};
