"use client";

import { useState } from "react";

const discardThreshold = 120;

export default function DiscardHeroText() {
  const [dragging, setDragging] = useState(false);
  const [removed, setRemoved] = useState(false);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [origin, setOrigin] = useState({ x: 0, y: 0 });

  function onPointerDown(event) {
    if (removed) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    setDragging(true);
    setOrigin({ x: event.clientX, y: event.clientY });
  }

  function onPointerMove(event) {
    if (!dragging || removed) return;
    setOffset({
      x: event.clientX - origin.x,
      y: event.clientY - origin.y,
    });
  }

  function onPointerUp(event) {
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }

    const distance = Math.hypot(offset.x, offset.y);
    if (distance > discardThreshold) {
      setRemoved(true);
    }

    setDragging(false);
    setOffset({ x: 0, y: 0 });
  }

  return (
    <span className="discard-hero">
      <span>AIに取って代わ</span>
      {removed ? null : (
        <span
          className="discard-hero__target"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          role="button"
          style={{
            transform: `translate(${offset.x}px, ${offset.y}px) rotate(${offset.x * 0.08}deg)`,
          }}
          tabIndex={0}
        >
          られ
        </span>
      )}
      <span>るか。</span>
    </span>
  );
}
