"use client";

import { useEffect, useState } from "react";

/** Resolved on the client so the (statically prerendered) footer never goes stale. */
export function CopyrightYear() {
  const [year, setYear] = useState(2026);
  useEffect(() => setYear(new Date().getFullYear()), []);
  return <>{year}</>;
}
