import { FC, useRef } from "react";
import { Box, Typography } from "@mui/material";
import { personPhotoSx } from "../../../../../components/PersonPhoto";
import { clamp, useScrollFrame } from "../../../../../hooks/useScrollFrame";
import { deniz, growthAreas, strengths } from "../../../../../mock/landing";
import { colors, media } from "../../../../../theme";
import FeedbackChapter from "../FeedbackChapter";

const contours = Array.from({ length: 30 }, (_, i) => {
    const y = 100 + 24 * i;
    return `M-30 ${y} C 360 ${y + 410 - i * 9} 580 ${y - 235 + i * 18} 850 ${y + 162} S 1240 ${y + 520 - i * 15} 1550 ${y + 265}`;
});

const waveHeights = [6, 10, 15, 9, 19, 27, 18, 11, 8, 18, 12, 8, 4];

const FeedbackSection: FC = () => {
    const sectionRef = useRef<HTMLElement>(null);
    const portraitRef = useRef<HTMLDivElement>(null);

    // The portrait zooms in slowly while the section passes by.
    useScrollFrame((viewportHeight) => {
        const { top, height } = sectionRef.current!.getBoundingClientRect();
        const progress = clamp((viewportHeight - top) / (height + viewportHeight));
        return () => portraitRef.current!.style.setProperty("--portrait-scale", (1.005 + 0.07 * progress).toFixed(4));
    });

    return (
        <Box
            component="section"
            ref={sectionRef}
            id="geri-bildirim"
            aria-label="Kişisel geri bildirim"
            sx={{
                position: "relative",
                color: "#f9f9f7",
                overflow: "clip",
                background: `radial-gradient(ellipse at 3% 66%,#233e6a55,transparent 64%),linear-gradient(180deg,${colors.navy},#101e38 46%,#142948)`,
                [media.phone]: { background: `linear-gradient(${colors.navy},#172e51)` },
            }}
        >
            <Box
                component="svg"
                aria-hidden="true"
                viewBox="0 0 1500 1300"
                preserveAspectRatio="none"
                sx={{
                    position: "absolute",
                    inset: 0,
                    width: "100%",
                    height: "100%",
                    fill: "none",
                    stroke: "#8ba9e2",
                    strokeWidth: 1,
                    opacity: 0.09,
                    maskImage: "linear-gradient(transparent,black 35%,black 65%,transparent)",
                    pointerEvents: "none",
                }}
            >
                {contours.map((path) => <path key={path} d={path} />)}
            </Box>
            <Box
                sx={{
                    width: "min(1080px,86vw)",
                    m: "auto",
                    display: "grid",
                    gridTemplateColumns: ".88fr 1.12fr",
                    gap: "11%",
                    position: "relative",
                    alignItems: "start",
                    p: "30px 0 64px",
                    [media.laptop]: { gap: "8%", width: "88vw" },
                    [media.tablet]: { gap: "7%", gridTemplateColumns: ".85fr 1.15fr" },
                    [media.phone]: { display: "block", width: "min(87vw,530px)", p: "48px 0 50px" },
                }}
            >
                <Box
                    component="aside"
                    sx={{
                        position: "sticky",
                        top: "max(7vh,calc(50svh - 244px))",
                        mt: "max(60px,calc(48svh - 244px))",
                        mb: "calc(12svh + 44px)",
                        alignSelf: "start",
                        [media.laptop]: {
                            top: "max(9vh,calc(50svh - 214px))",
                            mt: "max(55px,calc(50svh - 214px))",
                        },
                        "@media (max-height: 620px) and (min-width: 721px)": { top: "22px" },
                        "@media (prefers-reduced-motion: reduce)": { position: "static" },
                        [media.phone]: {
                            position: "relative",
                            top: 0,
                            display: "flex",
                            alignItems: "center",
                            gap: "16px",
                            m: "0 0 32px",
                            pb: "28px",
                            borderBottom: "1px solid #e8f0ff29",
                        },
                    }}
                >
                    <Box
                        sx={{
                            position: "relative",
                            borderRadius: "50% 50% 19px 19px / 46% 46% 19px 19px",
                            overflow: "hidden",
                            backgroundColor: "#0c162d",
                            boxShadow: "0 18px 60px #0002",
                            isolation: "isolate",
                            "@media (max-height: 620px) and (min-width: 721px)": { maxHeight: "58svh" },
                            [media.phone]: { flex: "0 0 20%", borderRadius: 0, background: "none", boxShadow: "none" },
                        }}
                    >
                        <Box
                            ref={portraitRef}
                            role="img"
                            aria-label="Deniz, kampüs lansmanı kararını ekibiyle tartışıyor"
                            sx={{
                                position: "relative",
                                isolation: "isolate",
                                aspectRatio: "1.02",
                                overflow: "hidden",
                                "&::before": {
                                    ...personPhotoSx(deniz.photo),
                                    content: '""',
                                    position: "absolute",
                                    width: "100%",
                                    aspectRatio: "1",
                                    left: 0,
                                    top: "50%",
                                    transform: "translateY(-50%) scale(var(--portrait-scale,1.02))",
                                    transformOrigin: "50% 45%",
                                    zIndex: -2,
                                },
                                "&::after": {
                                    content: '""',
                                    position: "absolute",
                                    inset: 0,
                                    zIndex: -1,
                                    background: "linear-gradient(0deg,#03081dde 0%,transparent 35%)",
                                },
                                "@media (max-height: 620px) and (min-width: 721px)": { aspectRatio: "1.2" },
                                [media.phone]: {
                                    borderRadius: "50%",
                                    aspectRatio: "1",
                                    "&::before": { transform: "translateY(-50%) scale(1.14)" },
                                    "&::after": { background: "none" },
                                },
                            }}
                        />
                        <Box
                            sx={{
                                position: "absolute",
                                bottom: 22,
                                left: 26,
                                right: 26,
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "center",
                                "& small": { display: "block", color: "#eee", fontSize: ".8125rem" },
                                "& strong": {
                                    display: "block",
                                    fontSize: "1.3rem",
                                    fontWeight: 550,
                                    letterSpacing: "-.03em",
                                },
                                [media.phone]: {
                                    position: "static",
                                    justifyContent: "center",
                                    mt: "7px",
                                    "& small": { display: "none" },
                                    "& strong": { fontSize: ".9rem" },
                                },
                            }}
                        >
                            <div><small>Kampüs lansmanı</small><strong>{deniz.name}</strong></div>
                            <Box
                                aria-hidden="true"
                                sx={{
                                    display: "flex",
                                    gap: "3px",
                                    alignItems: "center",
                                    color: "#afebd2",
                                    "& i": { width: "2px", borderRadius: "3px", backgroundColor: "currentColor" },
                                    [media.phone]: { display: "none" },
                                }}
                            >
                                {waveHeights.map((height, i) => <i key={i} style={{ height }} />)}
                            </Box>
                        </Box>
                    </Box>
                    <Typography
                        sx={{
                            lineHeight: 1.62,
                            color: "#c5d1e5",
                            maxWidth: 400,
                            p: "21px 4px 0",
                            letterSpacing: "-.01em",
                            [media.phone]: { p: 0, color: "#d3def0", lineHeight: 1.48 },
                        }}
                    >
                        Ekip, yeni uygulamayı 10 kampüste aynı anda kullanıma açmayı tartışıyor. Deniz, küçük bir
                        denemeyle başlamayı teklif ediyor.
                    </Typography>
                </Box>
                <Box sx={{ minWidth: 0 }}>
                    <FeedbackChapter
                        overline="Deniz’e örnek geri bildirim"
                        title={<>Güçlü <em>yanların</em></>}
                        skills={strengths}
                    >
                        Efe, destek ekibinin yetişemeyeceğini söylediğinde durup onu dinledin. Önce iki kampüste deneme
                        fikrin, ekibin bu kaygıyı dikkate alarak ilerlemesini sağladı.
                    </FeedbackChapter>
                    <FeedbackChapter
                        grow
                        overline="Bir sonraki prova"
                        title={<>Gelişime açık <em>yönlerin</em></>}
                        skills={growthAreas}
                    >
                        Bir sonraki provada son iki dakikayı karara ayır.{" "}
                        <em>“Denemenin başarılı olduğunu nasıl anlayacağız?”</em> diye sorarak ekibin ortak bir ölçüt
                        belirlemesine yardımcı olabilirsin.
                    </FeedbackChapter>
                </Box>
            </Box>
        </Box>
    );
};

export default FeedbackSection;
