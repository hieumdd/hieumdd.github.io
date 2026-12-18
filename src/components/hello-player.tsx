"use client";

import {
  type DotLottie,
  DotLottieReact,
  setWasmUrl,
} from "@lottiefiles/dotlottie-react";
import { useCallback, useState } from "react";

// The player downloads its renderer from a public CDN unless told otherwise.
setWasmUrl(
  new URL("@lottiefiles/dotlottie-web/dotlottie-player.wasm", import.meta.url)
    .href,
);

type Props = { src: string; onReady: () => void; onError: () => void };

export const HelloPlayer = ({ src, onReady, onError }: Props) => {
  const [visible, setVisible] = useState(false);

  const attach = useCallback(
    (player: DotLottie | null) => {
      player?.addEventListener("load", () => {
        setVisible(true);
        onReady();
      });
      player?.addEventListener("loadError", onError);
    },
    [onReady, onError],
  );

  return (
    <DotLottieReact
      src={src}
      autoplay
      loop={false}
      dotLottieRefCallback={attach}
      className={
        visible
          ? "absolute inset-0 size-full"
          : "invisible absolute inset-0 size-full"
      }
    />
  );
};
