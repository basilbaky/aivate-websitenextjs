"use client";

import type { ComponentProps } from "react";

export default function BackButton(props: ComponentProps<"button">) {
  return <button type="button" {...props} onClick={() => history.back()} />;
}
