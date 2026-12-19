"use client";

import type { ComponentPropsWithoutRef } from "react";
import { useLottie } from "lottie-react";

type HelloAnimationProps = ComponentPropsWithoutRef<"div">;

export const HelloAnimation = ({ className }: HelloAnimationProps) => {
  const lottie = useLottie({
    src: "lotties/hello.json",
    autoplay: true,
    loop: true,
  });
  return <div ref={lottie.setDisplayRef} className={className} />;
};
