import React, { useMemo } from "react";

import {
  ContentContextPropsType,
  ContentContextType,
} from "@/types/context/ContentContextType";

const defaultValue: ContentContextType = {
  data: {},
  isLoading: false,
  theme: {
    primary: "primary",
    secondary: "secondary",
  },
};

export const MovieContext = React.createContext(defaultValue);

export function MovieContextProvider({
  id,
  children,
}: ContentContextPropsType) {
  const data: ContentContextType = useMemo(
    () => ({
      data: {},
      isLoading: false,
      theme: {
        primary: "primary",
        secondary: "secondary",
      },
    }),
    []
  );

  return <MovieContext.Provider value={data}>{children}</MovieContext.Provider>;
}
