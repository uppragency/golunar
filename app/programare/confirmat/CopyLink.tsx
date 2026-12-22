"use client";

import { useState } from "react";

export default function CopyLink({ url }: { url: string }) {
  const [done, setDone] = useState(false);
  return (
    <button type="button" className="ty-copy" onClick={() => navigator.clipboard?.writeText(url).then(() => { setDone(true); setTimeout(() => setDone(false), 1800); })}>
      {done ? "Copiat" : "Copiază linkul"}
    </button>
  );
}
