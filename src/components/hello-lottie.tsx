"use client";

import { useLottie } from "lottie-react";
import type { ComponentPropsWithoutRef } from "react";

type HelloAnimationProps = ComponentPropsWithoutRef<"div">;

export const HeroLottie = ({ className }: HelloAnimationProps) => {
  const lottie = useLottie({
    src: "lotties/hello.json",
    autoplay: true,
    loop: true,
  });
  return <div ref={lottie.setDisplayRef} className={className} />;
};
