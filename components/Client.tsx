"use client";

import { useEffect, useState } from "react";

/** "23 days left" — computed in the visitor's browser so the page itself stays static. */
export function DaysLeft({ closesAtIso }: { closesAtIso: string }) {
  const [text, setText] = useState("");
  useEffect(() => {
    const update = () => {
      const ms = new Date(closesAtIso).getTime() - Date.now();
      if (ms <= 0) return setText("Closed");
      const days = Math.floor(ms / 86_400_000);
      setText(days >= 1 ? `${days} day${days === 1 ? "" : "s"} left` : `${Math.ceil(ms / 3_600_000)} hours left`);
    };
    update();
    const t = setInterval(update, 60_000);
    return () => clearInterval(t);
  }, [closesAtIso]);
  return <>{text || " "}</>;
}
