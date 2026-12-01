"use client";

import { useSearchParams } from "next/navigation";

export function MentoringEntryHighlight() {
  const entry = useSearchParams().get("startseite");
  if (entry !== "blueprint" && entry !== "circle-programm") return null;

  return <span hidden data-home-entry={entry} />;
}
