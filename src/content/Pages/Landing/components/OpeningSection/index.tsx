import { FC, useRef, useState } from "react";
import { Box, Button, Typography } from "@mui/material";
import { DocumentIcon, PeopleIcon } from "../../../../../components/icons";
import { clamp, smooth, useScrollFrame } from "../../../../../hooks/useScrollFrame";
import Header from "../../../../../layout/Header";
import { colors, media } from "../../../../../theme";
import MeetingDialog from "../MeetingDialog";
import MeetingWindow from "../MeetingWindow";

const steps = [
    { icon: DocumentIcon, duration: "10 dakika", text: "vakayı incele" },
    { icon: PeopleIcon, duration: "20 dakika", text: "ekibinle tartış" },
];

const OpeningSection: FC = () => {
    const [dialogOpen, setDialogOpen] = useState(false);
    const sectionRef = useRef<HTMLDivElement>(null);
    const paintingRef = useRef<HTMLDivElement>(null);
    const meetingRef = useRef<HTMLDivElement>(null);

    // The painting moves slower than the page and the meeting window straightens up.
    useScrollFrame(() => {
        const { top, height } = sectionRef.current!.getBoundingClientRect();
        const progress = clamp(-top / Math.max(1, height));
        return () => {
            paintingRef.current!.style.setProperty("--travel", `${(progress * height * 0.085).toFixed(1)}px`);
            meetingRef.current!.style.setProperty("--tilt", `${((1 - smooth(progress * 3)) * 1.8).toFixed(2)}deg`);
            meetingRef.current!.style.setProperty("--lift", `${(-smooth(progress * 2.7) * 11).toFixed(1)}px`);
        };
    });

    return (
        <Box
            ref={sectionRef}
            sx={{
                backgroundColor: colors.navy,
                position: "relative",
                isolation: "isolate",
                overflow: "clip",
                "&::after": {
                    content: '""',
                    position: "absolute",
                    inset: 0,
                    zIndex: -1,
                    pointerEvents: "none",
                    background: `linear-gradient(180deg,#fffdf7aa 0%,#fffdfa41 43%,transparent 61%,#0e1b3417 73%,#0e1b34cb 92%,${colors.navy} 100%)`,
                },
                [media.phone]: {
                    "&::after": {
                        background: `linear-gradient(180deg,#fffef8a6 0%,#fffdf760 46%,#fff5e622 55%,#0e1b3426 70%,#0e1b34d9 91%,${colors.navy} 100%)`,
                    },
                },
            }}
        >
            <Box
                ref={paintingRef}
                aria-hidden="true"
                sx={{
                    position: "absolute",
                    zIndex: -2,
                    inset: "-4% 0 0",
                    background: "url(/images/hero.jpg) center / 100% 100%",
                    pointerEvents: "none",
                    [media.motion]: { transform: "translateY(var(--travel,0px))" },
                    [media.tablet]: { inset: "-2% -14% 0" },
                    [media.phone]: { inset: "-2% -21% 0" },
                }}
            />
            <Header />
            <Box
                sx={{
                    textAlign: "center",
                    position: "relative",
                    p: "clamp(28px,5svh,72px) 20px 0",
                    [media.shortDesktop]: { pt: "20px" },
                    [media.tablet]: { pt: "38px" },
                    [media.phone]: { p: "clamp(39px,6svh,64px) 14px 0" },
                    [media.smallPhone]: { pt: "32px" },
                }}
            >
                <Typography variant="h1">
                    Grup mülakatını<br /><em>birlikte prova edelim.</em>
                </Typography>
                <Typography
                    variant="subtitle1"
                    component="p"
                    sx={{
                        m: "24px auto 0",
                        maxWidth: 600,
                        color: "#354259",
                        "& br": { [media.phone]: { display: "none" } },
                        [media.shortDesktop]: { mt: "17px", fontSize: "1.07rem" },
                        [media.tablet]: { fontSize: "1.05rem" },
                        [media.phone]: {
                            maxWidth: 390,
                            mt: "18px",
                            fontSize: "1.045rem",
                            lineHeight: 1.5,
                            textWrap: "pretty",
                            px: "6px",
                        },
                        [media.smallPhone]: { fontSize: "1rem" },
                    }}
                >
                    8 kişilik canlı bir oturumda gerçek bir iş vakasını tartış.<br />{" "}
                    Sana özel geri bildirimle öğrenme yolculuğuna başla.
                </Typography>
                <Button
                    href="#davet"
                    sx={{
                        mt: "25px",
                        [media.shortDesktop]: { mt: "19px", minHeight: 48 },
                        [media.tablet]: { minHeight: 50 },
                        [media.phone]: { mt: "23px" },
                    }}
                >
                    Bekleme listesine katıl
                </Button>
                <Typography
                    component="div"
                    sx={{
                        fontSize: ".875rem",
                        color: "#364054",
                        letterSpacing: "-.012em",
                        mt: "10px",
                        [media.shortDesktop]: { mt: "7px" },
                        [media.phone]: { fontSize: ".84rem", color: "#28384e" },
                        [media.smallPhone]: { fontSize: ".81rem" },
                    }}
                >
                    İlk 1.000 kişiye ilk oturum ücretsiz.
                </Typography>
            </Box>
            <Box
                id="oturum"
                sx={{
                    width: "min(842px,76vw)",
                    m: "clamp(28px,4.3svh,52px) auto 0",
                    scrollMarginTop: "8svh",
                    perspective: "1500px",
                    [media.shortDesktop]: { mt: "23px", width: "min(750px,74vw)" },
                    [media.laptop]: { width: "min(800px,84vw)" },
                    [media.phone]: {
                        width: "min(91vw,540px)",
                        mt: "clamp(36px,6.5svh,62px)",
                        scrollMarginTop: "4vh",
                    },
                }}
            >
                <Box
                    ref={meetingRef}
                    sx={{
                        transformOrigin: "center 70%",
                        [media.motion]: {
                            transform: "translate3d(0,var(--lift,0px),0) rotateX(var(--tilt,0deg))",
                        },
                    }}
                >
                    <MeetingWindow onExpand={() => setDialogOpen(true)} />
                </Box>
            </Box>
            <Box
                sx={{
                    display: "flex",
                    justifyContent: "center",
                    gap: "32px",
                    mt: "36px",
                    p: "14px 16px 59px",
                    position: "relative",
                    color: "#dbe3f5",
                    [media.phone]: { p: "15px 10px 34px", mt: "18px", gap: "19px", fontSize: ".89rem" },
                    [media.smallPhone]: { gap: "13px" },
                }}
            >
                {steps.map(({ icon: StepIcon, duration, text }) => (
                    <Box
                        key={text}
                        sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: "12px",
                            "& + &": { borderLeft: "1px solid #ffffff3d", pl: "32px" },
                            "& strong": { fontWeight: 600, color: "white" },
                            [media.phone]: {
                                gap: "9px",
                                "& + &": { pl: "19px" },
                                "& strong": { display: "block" },
                            },
                            [media.smallPhone]: { gap: "7px", "& + &": { pl: "13px" } },
                        }}
                    >
                        <StepIcon
                            sx={{
                                width: 22,
                                height: 22,
                                color: "#c2cff2",
                                [media.phone]: { width: 19, height: 19 },
                                [media.smallPhone]: { display: "none" },
                            }}
                        />
                        <span><strong>{duration}</strong> {text}</span>
                    </Box>
                ))}
            </Box>
            <MeetingDialog open={dialogOpen} onClose={() => setDialogOpen(false)} />
        </Box>
    );
};

export default OpeningSection;
