"use client";

import { useEffect } from "react";

export function BookJump({ href }: { href: string }) {
  useEffect(() => {
    if (href) window.location.replace(href);
  }, [href]);
  return null;
}
