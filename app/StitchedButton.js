
"use client";

import { useState } from "react";

export default function StitchedButton() {
  const [stitched, setStitched] = useState(false);

  console.log("StitchedButton rendered");

  return (
    <div>
      <p>{stitched ? "Stitched" : "Not stitched"}</p>

      {!stitched && (
        <button onClick={() => setStitched(true)}>
          Stitched
        </button>
      )}
    </div>
  );
}
