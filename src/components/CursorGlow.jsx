import { useEffect, useRef } from "react";

/**
 * A two-part custom cursor: a small solid dot that tracks the pointer exactly,
 * and a larger ring that eases toward it with a spring-like lag. The ring grows
 * and brightens over interactive elements (buttons, links, inputs).
 *
 * Renders nothing on touch-only devices or when the user prefers reduced motion.
 */
export default function CursorGlow() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;

    document.body.classList.add("has-custom-cursor");

    const dot = dotRef.current;
    const ring = ringRef.current;

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;
    let visible = false;
    let frame;

    function onMove(e) {
      mouseX = e.clientX;
      mouseY = e.clientY;

      if (!visible) {
        visible = true;
        ringX = mouseX;
        ringY = mouseY;
        dot.classList.add("is-visible");
        ring.classList.add("is-visible");
      }

      const interactive = e.target.closest(
        "button, a, input, [role='button'], .brand-row"
      );
      ring.classList.toggle("is-hovering", Boolean(interactive));
    }

    function onDown() {
      ring.classList.add("is-pressed");
    }
    function onUp() {
      ring.classList.remove("is-pressed");
    }
    function onLeave() {
      visible = false;
      dot.classList.remove("is-visible");
      ring.classList.remove("is-visible");
    }

    function tick() {
      // ease the ring toward the pointer for a trailing effect
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;

      dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;

      frame = requestAnimationFrame(tick);
    }

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    document.addEventListener("mouseleave", onLeave);
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.removeEventListener("mouseleave", onLeave);
      document.body.classList.remove("has-custom-cursor");
    };
  }, []);

  return (
    <>
      <div ref={ringRef} className="cursor-ring" aria-hidden="true" />
      <div ref={dotRef} className="cursor-dot" aria-hidden="true" />
    </>
  );
}
