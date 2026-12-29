import { FC } from "react";
import { Box, IconButton } from "@mui/material";
import {
    CameraIcon,
    ClockIcon,
    ExpandIcon,
    HandIcon,
    HangUpIcon,
    MicIcon,
    PeopleIcon,
} from "../../../../../components/icons";
import { personPhotoSx } from "../../../../../components/PersonPhoto";
import { participants } from "../../../../../mock/landing";
import { media } from "../../../../../theme";

interface MeetingWindowProps {
    // Shows the expand button. Leave it out for the enlarged view itself.
    onExpand?: () => void;
}

const barSx = {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    px: "10px",
    position: "relative",
    fontSize: ".9rem",
    fontWeight: 500,
    letterSpacing: "-.01em",
    [media.phone]: { px: "8px" },
};

const metaSx = {
    display: "flex",
    alignItems: "center",
    fontSize: ".8125rem",
    color: "#d3d9e6",
    fontVariantNumeric: "tabular-nums",
};

const dockItemSx = {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    width: 36,
    height: 36,
    borderRadius: "50%",
    backgroundColor: "#ffffff15",
    lineHeight: 1,
    [media.phone]: { width: 29, height: 29, "& svg": { width: 15, height: 15 } },
};

const TalkingIndicator: FC = () => (
    <Box
        component="i"
        role="img"
        aria-label="Konuşuyor"
        sx={{
            display: "flex",
            alignItems: "center",
            gap: "2px",
            position: "absolute",
            top: 10,
            right: 10,
            borderRadius: "20px",
            backgroundColor: "#12232de3",
            p: "5px 7px",
            color: "#9df6c9",
            "& b": { width: "2px", borderRadius: "3px", backgroundColor: "currentColor" },
            [media.phone]: {
                top: 5,
                right: 5,
                p: "3px 5px",
                gap: "1.5px",
                "& b": { width: "1.5px" },
                "& b:nth-of-type(2)": { height: "9px !important" },
                "& b:nth-of-type(3)": { height: "6px !important" },
                "& b:nth-of-type(4)": { display: "none" },
            },
        }}
    >
        {[6, 12, 9, 4].map((height) => <b key={height} style={{ height }} />)}
    </Box>
);

const MeetingWindow: FC<MeetingWindowProps> = ({ onExpand }) => (
    <Box
        role="group"
        aria-label="Kampüs lansmanı grup mülakatı. Deniz konuşurken diğer yedi katılımcı onu dinliyor."
        sx={{
            borderRadius: "clamp(16px,1.6vw,23px)",
            p: "0 12px",
            overflow: "hidden",
            position: "relative",
            background: "linear-gradient(146deg,#212739,#161c2c 43%,#121929)",
            color: "white",
            boxShadow: onExpand
                ? "0 0 0 1px #ffffff35,0 3px 7px #14204036,0 16px 30px #0b193634,0 34px 75px #0d19364a"
                : "none",
            [media.phone]: { borderRadius: "16px", p: "0 7px" },
        }}
    >
        <Box
            sx={{
                ...barSx,
                height: 51,
                [media.shortDesktop]: { height: 44 },
                [media.phone]: { px: "8px", height: 43, fontSize: ".8125rem" },
            }}
        >
            <Box
                component="span"
                sx={{ display: "flex", alignItems: "center", gap: "10px", [media.phone]: { gap: "7px" } }}
            >
                <Box
                    component="i"
                    sx={{
                        width: 7,
                        height: 7,
                        borderRadius: "50%",
                        backgroundColor: "#7de2b5",
                        boxShadow: "0 0 0 4px #7adba816",
                        ml: "2px",
                    }}
                />
                Kampüs lansmanı
            </Box>
            <Box
                component="span"
                sx={{
                    ...metaSx,
                    gap: "10px",
                    "& b": { width: "1px", height: 13, backgroundColor: "#ffffff36", mx: "3px" },
                    [media.phone]: { fontSize: ".75rem", gap: "6px", "& svg": { width: 16, height: 16 } },
                    [media.smallPhone]: { display: "none" },
                }}
            >
                <PeopleIcon />8 <b /> Vaka tartışması
            </Box>
        </Box>
        <Box
            sx={{
                display: "grid",
                gridTemplateColumns: "repeat(4,minmax(0,1fr))",
                gap: "7px",
                [media.phone]: {
                    gap: "5px",
                    ...(!onExpand && { gridTemplateColumns: "repeat(2,1fr)" }),
                },
            }}
        >
            {participants.map(({ name, photo, isTalking }) => (
                <Box
                    key={name}
                    sx={{
                        isolation: "isolate",
                        position: "relative",
                        aspectRatio: "1.24",
                        overflow: "hidden",
                        borderRadius: "11px",
                        backgroundColor: "#363a46",
                        "&::before": {
                            ...personPhotoSx(photo),
                            content: '""',
                            position: "absolute",
                            width: "100%",
                            aspectRatio: "1",
                            left: 0,
                            top: "50%",
                            transform: "translateY(-50%)",
                            zIndex: -2,
                        },
                        "&::after": {
                            content: '""',
                            position: "absolute",
                            inset: 0,
                            zIndex: -1,
                            borderRadius: "inherit",
                            background: "linear-gradient(0deg,#020719a6,transparent 30%)",
                            boxShadow: isTalking ? "inset 0 0 0 2px #95efc4" : "none",
                        },
                        [media.phone]: { aspectRatio: onExpand ? "1" : "1.27", borderRadius: "7px" },
                    }}
                >
                    <Box
                        component="span"
                        sx={{
                            position: "absolute",
                            fontSize: ".8rem",
                            fontWeight: 500,
                            bottom: 8,
                            left: 12,
                            textShadow: "0 1px 4px #0008",
                            [media.phone]: { left: 6, bottom: 4, fontSize: ".75rem", lineHeight: 1.15 },
                        }}
                    >
                        {name}
                    </Box>
                    {isTalking && <TalkingIndicator />}
                </Box>
            ))}
        </Box>
        <Box
            sx={{
                ...barSx,
                height: 60,
                [media.shortDesktop]: { height: 52 },
                [media.phone]: { px: "8px", height: 47 },
            }}
        >
            <Box
                component="span"
                sx={{
                    ...metaSx,
                    gap: "8px",
                    [media.phone]: { fontSize: ".75rem", gap: "4px", "& svg": { width: 14, height: 14 } },
                    [media.smallPhone]: { "& svg": { display: "none" } },
                }}
            >
                <ClockIcon />12:46
            </Box>
            <Box
                aria-hidden="true"
                sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    position: "absolute",
                    left: "50%",
                    top: "50%",
                    transform: "translate(-50%,-50%)",
                    [media.phone]: { gap: "6px" },
                }}
            >
                <Box component="span" sx={dockItemSx}><MicIcon /></Box>
                <Box component="span" sx={dockItemSx}><CameraIcon /></Box>
                <Box component="span" sx={dockItemSx}><HandIcon /></Box>
                <Box
                    component="span"
                    sx={{
                        ...dockItemSx,
                        borderRadius: "24px",
                        width: 52,
                        backgroundColor: "#db4a4b",
                        "& svg": { width: 21, height: 21 },
                        [media.phone]: { width: 38, height: 29, "& svg": { width: 17, height: 17 } },
                    }}
                >
                    <HangUpIcon />
                </Box>
            </Box>
            {onExpand && (
                <IconButton
                    onClick={onExpand}
                    aria-label="Toplantı görüntüsünü büyüt"
                    aria-haspopup="dialog"
                    sx={{
                        width: 44,
                        height: 44,
                        mr: "-10px",
                        color: "inherit",
                        fontSize: ".9rem",
                        "&:hover": { backgroundColor: "#ffffff28" },
                        [media.phone]: { "& svg": { width: 17, height: 17 } },
                    }}
                >
                    <ExpandIcon />
                </IconButton>
            )}
        </Box>
    </Box>
);

export default MeetingWindow;
