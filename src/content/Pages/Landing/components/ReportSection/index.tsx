import { FC, useState } from "react";
import { Box, ButtonBase, NativeSelect, Typography } from "@mui/material";
import { ChevronDownIcon, DocumentIcon } from "../../../../../components/icons";
import { PersonAvatar } from "../../../../../components/PersonPhoto";
import Reveal from "../../../../../components/Reveal";
import { deniz, skillAreas } from "../../../../../mock/landing";
import { colors, media } from "../../../../../theme";
import RadarChart from "../RadarChart";
import { sectionPadding, windowSx } from "../sectionStyles";

const captionSx = {
    fontSize: ".875rem",
    color: colors.muted,
    [media.phone]: { fontSize: ".79rem" },
    [media.smallPhone]: { fontSize: ".75rem" },
};

const ReportSection: FC = () => {
    const [selected, setSelected] = useState(1);
    const area = skillAreas[selected];

    return (
        <Box
            component="section"
            id="rapor"
            sx={{ p: sectionPadding, background: "linear-gradient(#f6f8fc,#fafaf8)", position: "relative" }}
        >
            <Reveal
                sx={{ textAlign: "center", m: "0 auto 54px", px: "20px", [media.phone]: { mb: "34px" } }}
            >
                <Typography variant="h2">Kişisel <em>raporun</em></Typography>
                <Typography
                    variant="subtitle1"
                    component="p"
                    sx={{
                        m: "20px auto 0",
                        maxWidth: 550,
                        color: colors.muted,
                        [media.phone]: { fontSize: "1.03rem", maxWidth: 460, lineHeight: 1.56 },
                    }}
                >
                    7 alanda 28 becerini incele. Her birinin grup tartışmasına nasıl yansıdığını gör.
                </Typography>
            </Reveal>
            <Reveal
                sx={{
                    ...windowSx,
                    width: "min(1176px,88vw)",
                    m: "auto",
                    [media.laptop]: { width: "93vw" },
                    [media.phone]: { borderRadius: "19px", width: "min(91vw,530px)" },
                }}
            >
                <Box
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: "12px",
                        p: "21px 28px",
                        borderBottom: `1px solid ${colors.border}`,
                        [media.phone]: { p: "16px", gap: "9px" },
                    }}
                >
                    <Box sx={{ display: "flex", alignItems: "center", gap: "12px", [media.phone]: { gap: "9px" } }}>
                        <PersonAvatar photo={deniz.photo} />
                        <Box sx={{ lineHeight: 1.4 }}>
                            <Box component="strong" sx={{ display: "block", fontWeight: 660, letterSpacing: "-.016em" }}>
                                {deniz.name}
                            </Box>
                            <Box component="span" sx={{ ...captionSx, display: "block" }}>Kampüs lansmanı</Box>
                        </Box>
                    </Box>
                    <Box
                        component="span"
                        sx={{
                            ...captionSx,
                            display: "flex",
                            alignItems: "center",
                            gap: "8px",
                            [media.phone]: {
                                fontSize: ".79rem",
                                gap: "6px",
                                textAlign: "right",
                                maxWidth: 135,
                                lineHeight: 1.4,
                            },
                            [media.smallPhone]: { fontSize: ".75rem", "& svg": { display: "none" } },
                        }}
                    >
                        <DocumentIcon />Değerlendirme raporu
                    </Box>
                </Box>
                <Box
                    sx={{
                        display: "grid",
                        gridTemplateColumns: "27% 38% 35%",
                        alignItems: "center",
                        p: "25px 0",
                        [media.laptop]: { gridTemplateColumns: "30% 34% 36%" },
                        [media.tablet]: { gridTemplateColumns: "1fr 1fr", gap: "15px", p: "22px" },
                        [media.phone]: { display: "block", p: "17px" },
                    }}
                >
                    <Box
                        sx={{
                            p: "8px 18px",
                            borderRight: `1px solid ${colors.border}`,
                            [media.laptop]: { px: "10px" },
                            [media.tablet]: {
                                gridColumn: "1/-1",
                                display: "flex",
                                alignItems: "center",
                                gap: "20px",
                                p: 0,
                                borderRight: "none",
                            },
                        }}
                    >
                        <Typography
                            variant="overline"
                            component="div"
                            sx={{
                                fontWeight: 650,
                                color: colors.muted,
                                m: "0 10px 15px",
                                letterSpacing: ".095em",
                                [media.tablet]: { m: 0 },
                                [media.phone]: { display: "none" },
                            }}
                        >
                            Beceri alanları
                        </Typography>
                        <Box
                            role="group"
                            aria-label="Beceri alanı seç"
                            sx={{
                                display: "flex",
                                flexDirection: "column",
                                gap: "3px",
                                [media.tablet]: { display: "none" },
                            }}
                        >
                            {skillAreas.map(({ title }, i) => (
                                <ButtonBase
                                    key={title}
                                    disableRipple
                                    aria-pressed={i === selected}
                                    onClick={() => setSelected(i)}
                                    sx={{
                                        justifyContent: "flex-start",
                                        textAlign: "left",
                                        minHeight: 44,
                                        lineHeight: 1.4,
                                        p: "10px 12px",
                                        borderRadius: "9px",
                                        color: "#455168",
                                        fontSize: ".925rem",
                                        letterSpacing: "-.015em",
                                        transition: "background .18s,color .18s",
                                        "&:hover": { backgroundColor: "#f5f7fc" },
                                        "&[aria-pressed=true]": {
                                            backgroundColor: "#eaf0ff",
                                            color: "#193da9",
                                            fontWeight: 600,
                                        },
                                    }}
                                >
                                    {title}
                                </ButtonBase>
                            ))}
                        </Box>
                        <NativeSelect
                            disableUnderline
                            value={selected}
                            onChange={(event) => setSelected(Number(event.target.value))}
                            IconComponent={ChevronDownIcon}
                            inputProps={{ "aria-label": "Beceri alanı seç" }}
                            sx={{
                                display: "none",
                                flex: 1,
                                [media.tablet]: { display: "flex" },
                                "& .MuiNativeSelect-select.MuiNativeSelect-select": {
                                    height: "auto",
                                    p: "12px 38px 12px 15px",
                                    fontWeight: 550,
                                    lineHeight: 1.4,
                                    borderRadius: "10px",
                                    border: "1px solid #dbe5fc",
                                    color: "#1a399c",
                                    backgroundColor: "#eff3ff",
                                    whiteSpace: "normal",
                                    [media.phone]: { pl: "10px", pr: "29px" },
                                },
                                "& .MuiNativeSelect-icon": {
                                    right: 13,
                                    top: "calc(50% - .6em)",
                                    color: colors.blue,
                                    [media.phone]: { right: 7, width: 17 },
                                },
                            }}
                        >
                            {skillAreas.map(({ title }, i) => <option key={title} value={i}>{title}</option>)}
                        </NativeSelect>
                    </Box>
                    <Box sx={{ px: "7px", [media.phone]: { m: "14px auto 19px", maxWidth: 380, p: 0 } }}>
                        <RadarChart areas={skillAreas} selected={selected} />
                    </Box>
                    <Box
                        aria-live="polite"
                        sx={{
                            p: "15px 30px 15px 5px",
                            [media.laptop]: { pr: "20px" },
                            [media.tablet]: { p: "15px 5px" },
                            [media.phone]: { p: "0 2px 12px" },
                        }}
                    >
                        <Typography
                            variant="h3"
                            sx={{ textWrap: "balance", [media.phone]: { fontSize: "1.25rem" } }}
                        >
                            {area.title}
                        </Typography>
                        <Typography
                            sx={{
                                lineHeight: 1.6,
                                mt: "13px",
                                color: colors.muted,
                                letterSpacing: "-.01em",
                                textWrap: "pretty",
                                [media.phone]: { mt: "9px" },
                            }}
                        >
                            {area.comment}
                        </Typography>
                        <Box sx={{ display: "grid", gap: "12px", mt: "24px", [media.phone]: { mt: "18px" } }}>
                            {area.skills.map(({ name, level }, i) => (
                                <Box
                                    // The index keeps the bar mounted, so its width animates between areas.
                                    key={i}
                                    sx={{
                                        display: "grid",
                                        gridTemplateColumns: "1.9fr 1fr",
                                        alignItems: "center",
                                        gap: "14px",
                                        color: "#303f59",
                                        fontSize: ".875rem",
                                        lineHeight: 1.3,
                                        [media.phone]: { gridTemplateColumns: "1.65fr 1fr" },
                                    }}
                                >
                                    <span>{name}</span>
                                    <Box
                                        aria-hidden="true"
                                        sx={{
                                            height: 6,
                                            borderRadius: "4px",
                                            backgroundColor: "#e9effb",
                                            overflow: "hidden",
                                        }}
                                    >
                                        <Box
                                            style={{ transform: `scaleX(${level / 100})` }}
                                            sx={{
                                                height: "100%",
                                                backgroundColor: "#4965c9",
                                                borderRadius: "inherit",
                                                transformOrigin: "left",
                                                transition: "transform .55s cubic-bezier(.2,.7,.32,1)",
                                            }}
                                        />
                                    </Box>
                                </Box>
                            ))}
                        </Box>
                    </Box>
                </Box>
            </Reveal>
        </Box>
    );
};

export default ReportSection;
