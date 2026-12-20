import type { ComponentProps } from "react";

export const Main = ({ className = "", ...props }: ComponentProps<"main">) => {
  return <main className={`mx-auto w-full max-w-5xl flex-1 px-6 ${className}`} {...props} />;
};
