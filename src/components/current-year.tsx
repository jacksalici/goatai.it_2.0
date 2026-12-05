"use client";

import { useEffect, useState } from "react";

/** The visitor's current year; renders `initial` (the build year) until hydrated. */
export function CurrentYear({ initial }: { initial: number }) {
  const [year, setYear] = useState(initial);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return <>{year}</>;
}
