import { FC, useState } from "react";
import { Accordion, AccordionDetails, AccordionSummary, Box, Typography } from "@mui/material";
import { ChevronDownIcon } from "../../../../../components/icons";
import { PersonAvatar } from "../../../../../components/PersonPhoto";
import Reveal from "../../../../../components/Reveal";
import { deniz, lessons } from "../../../../../mock/landing";
import { colors, media } from "../../../../../theme";
import { sectionPadding, windowSx } from "../sectionStyles";

const JourneySection: FC = () => {
    const [openLesson, setOpenLesson] = useState<number | null>(0);

    return (
        <Box
            component="section"
            id="yolculuk"
            sx={{ p: sectionPadding, pt: "clamp(46px,5.2vw,95px)", backgroundColor: colors.paper }}
        >
            <Box
                sx={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    alignItems: "center",
                    gap: "9%",
                    m: "auto",
                    width: "min(1110px,86vw)",
                    [media.laptop]: { gap: "5%", width: "90vw", gridTemplateColumns: ".91fr 1.09fr" },
                    [media.tablet]: { gridTemplateColumns: "1fr", gap: "38px", width: "88vw", maxWidth: 590 },
                    [media.phone]: { width: "min(91vw,530px)" },
                }}
            >
                <Reveal sx={{ [media.tablet]: { textAlign: "center" }, [media.phone]: { px: "7px" } }}>
                    <Typography
                        variant="h2"
                        sx={{
                            textWrap: "initial",
                            "& em": { whiteSpace: "nowrap" },
                            [media.laptop]: { fontSize: "clamp(3.3rem,5.3vw,4.1rem)" },
                            [media.tablet]: {
                                textWrap: "balance",
                                "& br": { display: "none" },
                                "& em": { display: "block" },
                            },
                            [media.phone]: {
                                fontSize: "clamp(2.72rem,9.7vw,3.65rem)",
                                "& br": { display: "block" },
                                "& em": { display: "inline" },
                            },
                        }}
                    >
                        Sana özel <br />öğrenme <em>yolculuğu</em>
                    </Typography>
                    <Typography
                        variant="subtitle1"
                        component="p"
                        sx={{
                            mt: "20px",
                            maxWidth: 440,
                            color: colors.muted,
                            [media.tablet]: { mx: "auto", maxWidth: 540 },
                            [media.phone]: { fontSize: "1.03rem", maxWidth: 460, lineHeight: 1.56 },
                        }}
                    >
                        Raporundaki gelişim alanlarından başla. Hedeflediğin departmana veya şirkete göre şekillenen
                        eğitimlerle adım adım ilerle.
                    </Typography>
                </Reveal>
                <Reveal sx={{ ...windowSx, overflow: "hidden", [media.phone]: { borderRadius: "19px" } }}>
                    <Box
                        sx={{
                            p: "21px 28px 27px",
                            color: "white",
                            background:
                                "linear-gradient(90deg,#0b244bac,#294e7c28),linear-gradient(0deg,#101c36ba,#17346738),url(/images/hero.jpg) center 74% / cover",
                            [media.phone]: { p: "17px 19px 20px" },
                        }}
                    >
                        <Box
                            sx={{ display: "flex", alignItems: "center", gap: "9px", fontSize: ".91rem", fontWeight: 550 }}
                        >
                            <PersonAvatar photo={deniz.photo} small />
                            Deniz’in öğrenme planı
                        </Box>
                        <Typography
                            variant="h3"
                            sx={{
                                fontSize: "1.63rem",
                                fontWeight: 580,
                                m: "34px 0 4px",
                                [media.phone]: { mt: "26px", fontSize: "1.5rem" },
                            }}
                        >
                            Stratejik planlama
                        </Typography>
                        <Box component="span" sx={{ fontSize: ".94rem" }}>Ürün yönetimi</Box>
                    </Box>
                    <Box
                        sx={{
                            p: "12px 24px 15px 29px",
                            [media.phone]: { p: "6px 17px 12px" },
                            [media.smallPhone]: { px: "13px" },
                        }}
                    >
                        {lessons.map(({ title, description, exercise }, i) => (
                            <Accordion
                                key={title}
                                disableGutters
                                square
                                elevation={0}
                                expanded={openLesson === i}
                                onChange={(_, expanded) => setOpenLesson(expanded ? i : null)}
                                sx={{
                                    backgroundColor: "transparent",
                                    // Vertical line that connects the steps.
                                    "&::before": {
                                        // MUI hides this line next to an expanded item; here it always shows.
                                        display: `${i === lessons.length - 1 ? "none" : "block"} !important`,
                                        opacity: "1 !important",
                                        left: 8,
                                        right: "auto",
                                        top: 37,
                                        bottom: -26,
                                        width: "1px",
                                        height: "auto",
                                        backgroundColor: "#dee5f0",
                                    },
                                }}
                            >
                                <AccordionSummary
                                    expandIcon={<ChevronDownIcon />}
                                    sx={{
                                        minHeight: 66,
                                        p: "10px 0",
                                        zIndex: 1,
                                        fontWeight: 580,
                                        letterSpacing: "-.02em",
                                        lineHeight: 1.4,
                                        "& .MuiAccordionSummary-content": {
                                            m: 0,
                                            alignItems: "center",
                                            gap: "16px",
                                            [media.phone]: { gap: "12px" },
                                            [media.smallPhone]: { gap: "10px" },
                                        },
                                        "& .MuiAccordionSummary-expandIconWrapper": { color: "#747f94", fontSize: "1rem" },
                                        "&.Mui-focusVisible": { backgroundColor: "transparent" },
                                        "&.Mui-expanded, &.Mui-expanded .MuiAccordionSummary-expandIconWrapper": {
                                            color: colors.blue,
                                        },
                                    }}
                                >
                                    <Box
                                        component="i"
                                        sx={{
                                            flexShrink: 0,
                                            width: 17,
                                            height: 17,
                                            borderRadius: "50%",
                                            backgroundColor: "white",
                                            border: "1.5px solid #acb7cd",
                                            boxShadow: "0 0 0 4px #fff",
                                            ".Mui-expanded &": {
                                                border: `5px solid ${colors.blue}`,
                                                boxShadow: "0 0 0 4px #e2e9ff",
                                            },
                                        }}
                                    />
                                    {title}
                                </AccordionSummary>
                                <AccordionDetails
                                    sx={{
                                        p: "0 0 16px 33px",
                                        color: colors.muted,
                                        lineHeight: 1.6,
                                        letterSpacing: "-.012em",
                                        [media.phone]: { pl: "29px" },
                                        [media.smallPhone]: { pl: "26px" },
                                    }}
                                >
                                    {description}
                                    <Box
                                        sx={{
                                            p: "14px 16px",
                                            borderRadius: "12px",
                                            backgroundColor: "#eff3fd",
                                            color: "#24355a",
                                            m: "15px 0 5px",
                                            [media.phone]: { p: "12px 14px" },
                                        }}
                                    >
                                        <Box
                                            component="strong"
                                            sx={{
                                                display: "block",
                                                color: colors.blue,
                                                mb: "4px",
                                                fontSize: ".88rem",
                                                fontWeight: 700,
                                            }}
                                        >
                                            Uygulama
                                        </Box>
                                        {exercise}
                                    </Box>
                                </AccordionDetails>
                            </Accordion>
                        ))}
                    </Box>
                </Reveal>
            </Box>
        </Box>
    );
};

export default JourneySection;
