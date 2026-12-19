"use client";

import { useSyncExternalStore } from "react";
import { PopupButton } from "react-calendly";

const url = "https://calendly.com/hieumdd/30min";
const text = "Book a call";
const className = "btn btn-primary";

const subscribe = () => () => {};

/** Opens Calendly in a popup. Before hydration, and without JavaScript, it is a plain link to the booking page. */
export const CalendlyButton = () => {
  const root = useSyncExternalStore(
    subscribe,
    () => document.body,
    () => null,
  );

  if (!root) {
    return (
      <a href={url} className={className}>
        {text}
      </a>
    );
  }

  return <PopupButton url={url} text={text} rootElement={root} className={className} />;
};
