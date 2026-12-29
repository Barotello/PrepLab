import { FC } from "react";
import { Box } from "@mui/material";
import { colors, media } from "../../theme";

interface LogoProps {
    markColor?: string;
}

const Logo: FC<LogoProps> = ({ markColor = colors.blue }) => (
    <Box
        component="a"
        href="#baslangic"
        sx={{
            display: "inline-flex",
            alignItems: "center",
            gap: "7px",
            fontSize: "1.55rem",
            letterSpacing: "-.057em",
            lineHeight: 1,
            fontWeight: 750,
            "& svg": { width: 31, height: 31, fill: markColor },
            [media.phone]: {
                fontSize: "1.4rem",
                gap: "5px",
                "& svg": { width: 27, height: 27, fill: markColor },
            },
        }}
    >
        <svg viewBox="0 0 36 36" aria-hidden="true">
            <path d="M3 32V16C3 8.8 8.8 3 16 3h16v8H16a5 5 0 0 0-5 5v16Z" />
            <path d="M15 29v-8a6 6 0 0 1 6-6h11a14 14 0 0 1-14 14Z" />
        </svg>
        PrepLab
    </Box>
);

export default Logo;
