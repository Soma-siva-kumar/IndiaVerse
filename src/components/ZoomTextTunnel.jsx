"use client";

import React, { useLayoutEffect, useRef, useMemo } from "react";
import { useAnimate } from "framer-motion";

const TAGS = ["h1", "h2", "h3", "p", "div"];

function __OriginkitBase_ZoomTextTunnel(props) {
  const {
    texts = ["EXPLORE", "CREATE", "INNOVATE", "FUTURE"],
    font = {
      fontFamily: "Inter",
      fontWeight: 400,
      fontSize: 120,
      lineHeight: "1em",
      letterSpacing: "-0.02em",
      textAlign: "center",
    },
    color = "#FFFFFF",
    tag = "h2",
    maxScale = 35,
    hold = 600,
    loop = false,
    animatingScale = 2.5,
    finalScale = 1,
    transition = {
      type: "tween",
      duration: 1.8, 
      ease: "easeOut", // Starts at max velocity immediately
    },
    style,
  } = props;

  const [scope, animate] = useAnimate();
  const slot0Ref = useRef(null);
  const slot1Ref = useRef(null);
  const timeoutRef = useRef(null);
  const controlsRef = useRef([]);

  const safeTexts = useMemo(() => {
    const cleaned = Array.isArray(texts)
      ? texts.filter((t) => typeof t === "string" && t.length > 0)
      : [];
    return cleaned.length > 0 ? cleaned : ["ZOOM"];
  }, [texts]);

  const clampedMaxScale = useMemo(() => {
    const n = Number(maxScale);
    return Number.isFinite(n) ? Math.max(1, n) : 35;
  }, [maxScale]);

  const holdMs = useMemo(() => {
    const n = Number(hold);
    return Number.isFinite(n) ? Math.max(0, n) : 600;
  }, [hold]);

  const longest = useMemo(
    () => safeTexts.reduce((a, b) => (b.length > a.length ? b : a), safeTexts[0]),
    [safeTexts]
  );

  useLayoutEffect(() => {
    const slots = [slot0Ref.current, slot1Ref.current];
    const sel = [".slot-0", ".slot-1"];

    if (safeTexts.length === 0) return;

    let cancelled = false;
    let active = 0;
    let idx = 0;

    animate(sel[0], { scale: 0.05, opacity: 0 }, { duration: 0 });
    animate(sel[1], { scale: 0.05, opacity: 0 }, { duration: 0 });

    const wait = (ms) =>
      new Promise((res) => {
        timeoutRef.current = setTimeout(res, ms);
      });
    const settle = (c) => (c && c.finished ? c.finished : Promise.resolve());

    const run = async () => {
      if (slots[0]) slots[0].textContent = safeTexts[0];
      const firstEnter = animate(sel[0], { scale: finalScale, opacity: 1 }, transition);
      controlsRef.current = [firstEnter];
      await settle(firstEnter);

      while (!cancelled) {
        await wait(holdMs);
        if (cancelled) return;

        const isLast = !loop && (idx + 1 === safeTexts.length);
        if (isLast) break;

        const inc = 1 - active;
        const nextIdx = (idx + 1) % safeTexts.length;

        if (slots[inc]) slots[inc].textContent = safeTexts[nextIdx];

        await settle(animate(sel[inc], { scale: 0.05, opacity: 0 }, { duration: 0 }));
        if (cancelled) return;

        const enter = animate(sel[inc], { scale: finalScale, opacity: 1 }, transition);
        const exit = animate(sel[active], { scale: clampedMaxScale, opacity: 0 }, transition);
        controlsRef.current = [enter, exit];

        await settle(exit);
        if (cancelled) return;

        await settle(animate(sel[active], { scale: 0.05, opacity: 0 }, { duration: 0 }));
        active = inc;
        idx = nextIdx;
      }
    };
    run();

    return () => {
      cancelled = true;
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      controlsRef.current.forEach((c) => c && c.stop && c.stop());
    };
  }, [safeTexts, transition, clampedMaxScale, holdMs, animate, finalScale, loop]);

  const fontStyles = font;
  const safeTag = TAGS.includes(tag) ? tag : "h2";
  const Tag = safeTag;

  const srOnly = {
    position: "absolute",
    width: 1,
    height: 1,
    padding: 0,
    margin: -1,
    overflow: "hidden",
    clip: "rect(0 0 0 0)",
    whiteSpace: "nowrap",
    border: 0,
  };

  const slotStyle = {
    position: "absolute",
    inset: 0,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    whiteSpace: "pre",
    color,
    transformOrigin: "center center",
    willChange: "transform, opacity",
    ...fontStyles,
  };

  return (
    <div
      ref={scope}
      aria-label={safeTexts.join(", ")}
      style={{
        position: "relative",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "visible",
        minWidth: 1,
        minHeight: 1,
        width: "100%",
        height: "100%",
        ...style,
      }}
    >
      <Tag style={srOnly}>{safeTexts.join(", ")}</Tag>

      <span
        aria-hidden="true"
        style={{
          visibility: "hidden",
          whiteSpace: "pre",
          color,
          ...fontStyles,
        }}
      >
        {longest}
      </span>

      <span 
        ref={slot0Ref} 
        className="slot-0" 
        aria-hidden="true" 
        style={{ ...slotStyle, transform: "scale(0.05)", opacity: 0 }} 
      >
        {safeTexts[0]}
      </span>
      <span 
        ref={slot1Ref} 
        className="slot-1" 
        aria-hidden="true" 
        style={{ ...slotStyle, transform: "scale(0.05)", opacity: 0 }} 
      />
    </div>
  );
}

const __originkitPresetProps = {
  font: {
    variant: "Bold",
    fontSize: 120,
    textAlign: "center",
    fontFamily: "Inter",
    fontWeight: 700,
    lineHeight: "1em",
    letterSpacing: "-0.02em",
  },
};

export default function ZoomTextTunnel(props) {
  return <__OriginkitBase_ZoomTextTunnel {...__originkitPresetProps} {...props} />;
}
