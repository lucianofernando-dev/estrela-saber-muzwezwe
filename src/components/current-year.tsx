"use client";

import { useEffect, useState } from "react";

export default function CurrentYear({ fallbackYear = 2026 }: { fallbackYear?: number }) {
  const [year, setYear] = useState<number>(fallbackYear);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return <>{year}</>;
}