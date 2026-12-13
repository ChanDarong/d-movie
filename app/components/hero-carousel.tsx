"use client";

import * as React from "react";
import { Carousel } from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import Fade from "embla-carousel-fade";

type HeroCarouselProps = React.ComponentProps<typeof Carousel>;

export default function HeroCarousel({
  children,
  ...props
}: HeroCarouselProps) {
  const plugins = React.useMemo(
    () => [
      Autoplay({
        delay: 6000,
      }),
      Fade({
        active: true,
      }),
    ],
    []
  );

  return (
    <Carousel {...props} plugins={plugins}>
      {children}
    </Carousel>
  );
}
