import { ImageLoaderProps } from "next/image";

type CustomImageLoaderProps = {
  height?: number;
} & ImageLoaderProps;

const imageResizer = (
  src: string,
  width: number,
  height: number,
  quality?: number
) => `${src}?s=${width}x${height}&t=outside&q=${quality || 100}`;

export const imageLoader = ({
  src,
  width,
  height = width,
  quality,
}: CustomImageLoaderProps) => imageResizer(src, width, height, quality);

export default imageResizer;
