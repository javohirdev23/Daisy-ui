import React from "react";

export default function Radial() {
  return (
    <div>
      {/* For TSX uncomment the commented types below */}
      <div
        className="radial-progress text-primary"
        style={{ "--value": 70 } /* as React.CSSProperties */}
        aria-valuenow={70}
        role="progressbar"
      >
        70%
      </div>
    </div>
  );
}
