"use client";

import { useLottieLight } from "lottie-react";

export const HelloLottie = ({ className }: { className?: string }) => {
  const lottie = useLottieLight({
    src: "/lotties/hello.json",
    autoplay: true,
    loop: true,
  });
  return <div ref={lottie.setDisplayRef} aria-hidden="true" className={className} />;
};
