import { FC, ReactNode, useRef } from "react";
import { Box, SxProps, Theme } from "@mui/material";
import { layoutTop, revealSx, setReveal, smooth, useScrollFrame } from "../../hooks/useScrollFrame";

interface RevealProps {
    children: ReactNode;
    sx?: SxProps<Theme>;
}

// Fades its content in as it scrolls into view.
const Reveal: FC<RevealProps> = ({ children, sx }) => {
    const ref = useRef<HTMLDivElement>(null);

    useScrollFrame((viewportHeight) => {
        const el = ref.current!;
        const progress = smooth((viewportHeight * 1.02 - layoutTop(el)) / (viewportHeight * 0.3));
        return () => setReveal(el, progress, 27);
    });

    return (
        <Box ref={ref} sx={[revealSx, ...(Array.isArray(sx) ? sx : [sx])]}>
            {children}
        </Box>
    );
};

export default Reveal;
