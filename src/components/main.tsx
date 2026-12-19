import type { ComponentProps } from "react";

export const Main = ({ className = "", ...props }: ComponentProps<"main">) => {
  return <main id="main" tabIndex={-1} className={`mx-auto w-full max-w-5xl flex-1 px-6 outline-none ${className}`} {...props} />;
};
