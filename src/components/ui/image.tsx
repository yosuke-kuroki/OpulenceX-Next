"use client";

import NextImage, { ImageProps as NextImageProps } from "next/image";
import { useState } from "react";

interface ImageProps extends Omit<NextImageProps, "onError"> {
  fallbackSrc?: string;
}

const Image = ({
  src,
  alt,
  fallbackSrc = "/placeholder.svg",
  ...props
}: ImageProps) => {
  const [imgSrc, setImgSrc] = useState(src);
  const [hasError, setHasError] = useState(false);

  const handleError = () => {
    if (!hasError && fallbackSrc !== imgSrc) {
      setHasError(true);
      setImgSrc(fallbackSrc);
    }
  };

  return <NextImage {...props} src={imgSrc} alt={alt} onError={handleError} />;
};

export default Image;
