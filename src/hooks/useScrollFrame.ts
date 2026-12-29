import { useEffect, useLayoutEffect, useRef } from "react";
import { useMediaQuery } from "@mui/material";
import { media } from "../theme";

// Reads the layout and returns the function that writes the styles, so that all
// reads in a frame happen before the first write.
type Measure = (viewportHeight: number, now: number) => () => void;

const measures = new Set<Measure>();
let frame = 0;

const draw = () => {
    frame = 0;
    const now = performance.now();
    const writes = [...measures].map((measure) => measure(window.innerHeight, now));
    writes.forEach((write) => write());
};

export const requestFrame = () => {
    if (!frame && measures.size) frame = requestAnimationFrame(draw);
};

const EVENTS = ["scroll", "resize", "pageshow", "load"] as const;

const subscribe = (measure: Measure) => {
    if (!measures.size) {
        EVENTS.forEach((event) => window.addEventListener(event, requestFrame, { passive: true }));
    }
    measures.add(measure);

    return () => {
        measures.delete(measure);
        if (!measures.size) {
            EVENTS.forEach((event) => window.removeEventListener(event, requestFrame));
            cancelAnimationFrame(frame);
            frame = 0;
        }
    };
};

export const useReducedMotion = () =>
    useMediaQuery("(prefers-reduced-motion: reduce)", { noSsr: true });

// Runs `measure` before the first paint and then on every scroll or resize frame.
// Does nothing when the visitor prefers reduced motion.
export const useScrollFrame = (measure: Measure) => {
    const reducedMotion = useReducedMotion();
    const latest = useRef(measure);

    useLayoutEffect(() => {
        latest.current = measure;
    });

    useLayoutEffect(() => {
        if (reducedMotion) return;
        const run: Measure = (viewportHeight, now) => latest.current(viewportHeight, now);
        run(window.innerHeight, performance.now())();
        return subscribe(run);
    }, [reducedMotion]);

    useEffect(() => {
        document.fonts?.ready.then(requestFrame);
    }, []);
};

export const clamp = (value: number) => Math.max(0, Math.min(1, value));

export const smooth = (value: number) => {
    const t = clamp(value);
    return t * t * (3 - 2 * t);
};

// Distance from the top of the viewport, without the element's own transforms.
export const layoutTop = (el: HTMLElement) => {
    let y = 0;
    for (let node: HTMLElement | null = el; node; node = node.offsetParent as HTMLElement | null) {
        y += node.offsetTop;
    }
    return y - window.scrollY;
};

export const revealSx = {
    [media.motion]: {
        opacity: "var(--alpha,0)",
        transform: "translateY(var(--offset,26px))",
    },
};

export const setReveal = (el: HTMLElement, progress: number, distance: number) => {
    el.style.setProperty("--alpha", progress.toFixed(3));
    el.style.setProperty("--offset", `${((1 - progress) * distance).toFixed(1)}px`);
};
