import { FC, ReactNode } from "react";
import { Box } from "@mui/material";

interface UnderlineLinkProps {
    href: string;
    children: ReactNode;
}

// Text link whose underline grows from the left on hover.
const UnderlineLink: FC<UnderlineLinkProps> = ({ href, children }) => (
    <Box
        component="a"
        href={href}
        sx={{
            position: "relative",
            "&::after": {
                content: '""',
                position: "absolute",
                left: 0,
                bottom: "-2px",
                width: "100%",
                height: "1px",
                background: "currentColor",
                transform: "scaleX(0)",
                transformOrigin: "left",
                transition: "transform .35s",
            },
            "&:hover::after": { transform: "scaleX(1)" },
        }}
    >
        {children}
    </Box>
);

export default UnderlineLink;
