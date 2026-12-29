import { createTheme } from "@mui/material/styles";

const breakpoints = { values: { xs: 0, sm: 721, md: 931, lg: 1101, xl: 1541 } };
const { down } = createTheme({ breakpoints }).breakpoints;

// Media queries shared by the pages. The named ones follow the theme breakpoints.
export const media = {
    laptop: down("lg"),
    tablet: down("md"),
    phone: down("sm"),
    smallPhone: "@media (max-width: 375px)",
    shortDesktop: "@media (min-width: 1000px) and (max-height: 850px)",
    motion: "@media (prefers-reduced-motion: no-preference)",
};

export const colors = {
    ink: "#111d35",
    navy: "#0e1b34",
    muted: "#525f74",
    blue: "#2446bc",
    border: "#e1e5ed",
    paper: "#fafaf8",
};

const displayFont = '"Iowan Old Style","Palatino Linotype","Book Antiqua",Palatino,Georgia,"Times New Roman",serif';

const heading = {
    fontFamily: displayFont,
    fontWeight: 400,
    letterSpacing: "-.055em",
    lineHeight: 1.025,
    textWrap: "balance",
    "& em": {
        fontFamily: 'Georgia,"Times New Roman",serif',
        letterSpacing: "-.057em",
        color: colors.blue,
    },
};

const theme = createTheme({
    breakpoints,
    palette: {
        primary: { main: colors.blue, dark: "#1639b3" },
        text: { primary: colors.ink, secondary: colors.muted },
        background: { default: "#f8f7f4", paper: "#fff" },
        divider: colors.border,
    },
    typography: {
        fontFamily: '"Avenir Next",Avenir,"Helvetica Neue",Inter,Arial,sans-serif',
        h1: {
            ...heading,
            fontSize: "clamp(3.9rem,6.7vw,6.9rem)",
            [media.shortDesktop]: { fontSize: "clamp(4rem,8.9svh,5.3rem)" },
            [media.phone]: { fontSize: "clamp(2.64rem,9.95vw,4.1rem)", lineHeight: 1.05 },
            [media.smallPhone]: { fontSize: "11.1vw" },
        },
        h2: {
            ...heading,
            fontSize: "clamp(3.3rem,5.25vw,5.5rem)",
            [media.phone]: { fontSize: "clamp(2.72rem,9.7vw,3.65rem)", lineHeight: 1.065 },
        },
        h3: { fontSize: "1.35rem", fontWeight: 650, letterSpacing: "-.035em", lineHeight: 1.23 },
        // Lead paragraph under a section heading.
        subtitle1: {
            fontSize: "clamp(1.0625rem,1.31vw,1.27rem)",
            letterSpacing: "-.022em",
            lineHeight: 1.55,
            textWrap: "balance",
        },
        body1: { fontSize: "1rem", lineHeight: 1.55 },
        overline: { fontSize: ".78rem", fontWeight: 500, lineHeight: 1.4, letterSpacing: ".13em" },
        button: { fontSize: "1rem", fontWeight: 600, letterSpacing: "-.017em", lineHeight: 1.2, textTransform: "none" },
    },
    components: {
        MuiButton: {
            defaultProps: { variant: "contained", disableRipple: true },
            styleOverrides: {
                root: {
                    minHeight: 52,
                    padding: "0 26px",
                    borderRadius: 100,
                    boxShadow: "0 3px 6px #10258618,0 9px 18px #10258617",
                    transition: "transform .26s,background .26s,box-shadow .26s",
                    "&:hover": { transform: "translateY(-2px)", boxShadow: "0 9px 26px #1e39aa2b" },
                    "&:active": { transform: "translateY(0)" },
                },
            },
        },
    },
});

export default theme;
