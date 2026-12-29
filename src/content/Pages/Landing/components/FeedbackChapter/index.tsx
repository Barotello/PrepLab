import { FC, ReactNode, useRef } from "react";
import { Box, ButtonBase, Typography } from "@mui/material";
import { visuallyHidden } from "@mui/utils";
import { ReplayIcon } from "../../../../../components/icons";
import {
    clamp,
    layoutTop,
    requestFrame,
    revealSx,
    setReveal,
    smooth,
    useScrollFrame,
} from "../../../../../hooks/useScrollFrame";
import { SkillProgress } from "../../../../../model/skillProgress";
import { media } from "../../../../../theme";
import SkillScale from "../SkillScale";

interface FeedbackChapterProps {
    overline: string;
    title: ReactNode;
    skills: SkillProgress[];
    children: ReactNode;
    // The chapter about what to improve: warmer accent and a title that turns green.
    grow?: boolean;
}

const keySx = {
    display: "inline-flex",
    gap: "8px",
    alignItems: "center",
    color: "#e0e9fa",
    "&::before": { content: '""', width: 15, height: 8, borderRadius: "5px", backgroundColor: "#8cbaff" },
    [media.phone]: { gap: "7px" },
    [media.smallPhone]: { gap: "6px", "&::before": { width: 12 } },
};

const goalKeySx = {
    ...keySx,
    color: "#b2f8d5",
    "&::before": {
        ...keySx["&::before"],
        height: 9,
        background: "linear-gradient(90deg,#2ace99,#95f7c2)",
        borderRadius: "0 6px 6px 0",
    },
};

const FeedbackChapter: FC<FeedbackChapterProps> = ({ overline, title, skills, children, grow = false }) => {
    const chapterRef = useRef<HTMLElement>(null);
    const overlineRef = useRef<HTMLDivElement>(null);
    const titleRef = useRef<HTMLHeadingElement>(null);
    const copyRef = useRef<HTMLParagraphElement>(null);
    const scaleRefs = useRef<(HTMLDivElement | null)[]>([]);
    // Kept outside React state because it changes on every animation frame.
    const animation = useRef({ started: null as number | null, progress: 0, replay: false, fill: skills.map(() => 0) });

    // Scrolling fills the bars up to the first rehearsal. The growth part then also runs on time, so that a
    // pause or a scroll back never looks like a loss of skill.
    useScrollFrame((h, now) => {
        const headingTop = layoutTop(titleRef.current!);
        const copyTop = layoutTop(copyRef.current!);
        const scales = scaleRefs.current.filter((el) => el !== null);
        const tops = scales.map(layoutTop);
        const [first, middle, last] = tops;

        return () => {
            const state = animation.current;
            const heading = smooth((h * 0.98 - headingTop) / (h * 0.3));
            setReveal(titleRef.current!, heading, 22);
            setReveal(overlineRef.current!, heading, 15);
            setReveal(copyRef.current!, smooth((h * 0.985 - copyTop) / (h * 0.22)), 20);

            if (first > h + 4) {
                Object.assign(state, { started: null, progress: 0, replay: false, fill: skills.map(() => 0) });
            }
            if (state.started === null && middle < h * 0.725 && last < h * 0.875) state.started = now;

            const started = state.started !== null;
            let elapsed = started ? Math.max(0, now - state.started!) : 0;
            if (last < -80 && started) elapsed = 2500;

            const scrolled = clamp((h * 0.72 - middle) / (h * 0.31));
            const timed = clamp((elapsed - 180) / 1220);
            const boosted = state.replay ? 0 : Math.min(scrolled, clamp((elapsed - 130) / 740));
            state.progress = Math.max(state.progress, timed, boosted);

            scales.forEach((scale, i) => {
                setReveal(scale, smooth((h * 0.98 - tops[i]) / (h * 0.17)), 16);
                state.fill[i] = Math.max(
                    state.fill[i],
                    smooth((h * 0.965 - tops[i]) / (h * 0.225)),
                    started ? smooth(elapsed / 155) : 0
                );
                const growth = smooth((state.progress - i * 0.105) / 0.79);
                scale.style.setProperty("--fill-progress", state.fill[i].toFixed(4));
                scale.style.setProperty("--extent", `${(100 * growth).toFixed(2)}%`);
                scale.style.setProperty("--lit", Math.min(1, growth * 8).toFixed(3));
            });

            if (grow) {
                const t = smooth(state.progress);
                const mix = (from: number, to: number) => Math.round(from + (to - from) * t);
                chapterRef.current!.style.setProperty(
                    "--future-ink",
                    `rgb(${mix(255, 168)},${mix(220, 241)},${mix(175, 204)})`
                );
            }
            if (started && state.progress < 1) requestFrame();
        };
    });

    const replay = () => {
        Object.assign(animation.current, { replay: true, started: performance.now(), progress: 0 });
        requestFrame();
    };

    return (
        <Box
            component="section"
            ref={chapterRef}
            sx={{
                minHeight: "max(690px,103svh)",
                py: "14svh",
                display: "flex",
                alignItems: "center",
                position: "relative",
                borderTop: grow ? "1px solid #d4dff328" : "none",
                [media.tablet]: { minHeight: "max(640px,95svh)" },
                [media.phone]: { minHeight: "auto", p: grow ? "78px 0" : "50px 0 78px" },
                "@media (max-height: 620px) and (min-width: 721px)": { py: "85px" },
            }}
        >
            <Box sx={{ minWidth: 0, width: "100%" }}>
                <Typography
                    ref={overlineRef}
                    variant="overline"
                    component="div"
                    sx={{
                        color: "#b7c6e4",
                        ...revealSx,
                        [media.phone]: { fontSize: ".8125rem", letterSpacing: ".105em" },
                        [media.smallPhone]: { letterSpacing: ".075em" },
                    }}
                >
                    {overline}
                </Typography>
                <Typography
                    ref={titleRef}
                    variant="h2"
                    sx={{
                        mt: "18px",
                        "& em": { color: grow ? "#a8f1cc" : "#a8e9d8" },
                        ...revealSx,
                        [media.motion]: {
                            ...revealSx[media.motion],
                            ...(grow && { "& em": { color: "var(--future-ink,#ffdcaf)" } }),
                        },
                        [media.phone]: { mt: "13px" },
                    }}
                >
                    {title}
                </Typography>
                <Box
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: "18px",
                        flexWrap: "wrap",
                        mt: "28px",
                        minHeight: 44,
                        fontSize: ".927rem",
                        lineHeight: 1.25,
                        letterSpacing: "-.01em",
                        [media.phone]: { mt: "17px", fontSize: ".89rem", gap: "16px" },
                        [media.smallPhone]: { gap: "11px", fontSize: ".875rem" },
                    }}
                >
                    <Box component="span" sx={keySx}>İlk prova</Box>
                    <Box component="span" sx={goalKeySx}>Gelişim hedefi</Box>
                    <ButtonBase
                        onClick={replay}
                        disableRipple
                        aria-label="Gelişim animasyonunu tekrar oynat"
                        title="Tekrar oynat"
                        sx={{
                            display: "none",
                            gap: "6px",
                            ml: "auto",
                            mr: "-7px",
                            px: "7px",
                            minWidth: 44,
                            minHeight: 44,
                            borderRadius: "22px",
                            fontSize: ".884rem",
                            fontWeight: 500,
                            color: "#d0dff9",
                            letterSpacing: "-.012em",
                            "& svg": { width: 17, height: 17, strokeWidth: 1.85, transition: "transform .42s ease" },
                            "&:hover, &:focus-visible": { color: "white", backgroundColor: "#efffff10" },
                            "&:hover svg": { transform: "rotate(-45deg)" },
                            "&:active svg": { transform: "rotate(-120deg)" },
                            [media.motion]: { display: "inline-flex" },
                            [media.phone]: { mr: "-9px", "& svg": { width: 19, height: 19 } },
                            "@media (max-width: 425px), (min-width: 721px) and (max-width: 864px)": {
                                "& span": { display: "none" },
                            },
                        }}
                    >
                        <ReplayIcon />
                        <span>Tekrar oynat</span>
                    </ButtonBase>
                </Box>
                <p style={visuallyHidden}>
                    Her çubuğun ilk bölümü örnek oturumdaki seviyeyi, ikinci bölümü sonraki provalarda ulaşılabilecek bir
                    hedefi gösterir.
                </p>
                <Box
                    sx={{
                        display: "grid",
                        gap: "26px",
                        m: "17px 0 33px",
                        [media.phone]: { m: "14px 0 27px", gap: "23px" },
                    }}
                >
                    {skills.map((skill, i) => (
                        <SkillScale
                            key={skill.name}
                            ref={(el) => {
                                scaleRefs.current[i] = el;
                            }}
                            skill={skill}
                        />
                    ))}
                </Box>
                <Typography
                    ref={copyRef}
                    sx={{
                        color: "#d8e2f3",
                        fontSize: "clamp(1.04rem,1.32vw,1.19rem)",
                        letterSpacing: "-.01em",
                        lineHeight: 1.65,
                        textWrap: "pretty",
                        "& em": { fontFamily: "Georgia,serif", fontSize: "1.05em", color: "#fff" },
                        ...revealSx,
                        [media.phone]: { fontSize: "1.03rem", lineHeight: 1.6 },
                    }}
                >
                    {children}
                </Typography>
            </Box>
        </Box>
    );
};

export default FeedbackChapter;
