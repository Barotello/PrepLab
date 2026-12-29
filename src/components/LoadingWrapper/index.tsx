import { FC } from "react";
import { Box, CircularProgress } from "@mui/material";

interface LoadingWrapperProps {
    size?: number;
    height?: string;
}

const LoadingWrapper: FC<LoadingWrapperProps> = ({ size = 40, height = "100%" }) => (
    <Box sx={{ display: "flex", alignItems: "center", justifyContent: "center", height }}>
        <CircularProgress size={size} aria-label="Yükleniyor" />
    </Box>
);

export default LoadingWrapper;
