import { FC } from "react";
import { Box } from "@mui/material";
import Logo from "../../components/Logo";
import UnderlineLink from "../../components/UnderlineLink";
import { media } from "../../theme";

const Footer: FC = () => (
    <Box
        component="footer"
        sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            p: "34px 0",
            color: "white",
            maxWidth: 1250,
            m: "clamp(90px,13vw,200px) auto 0",
            borderTop: "1px solid #ffffff44",
            [media.phone]: { mt: "130px", p: "25px 6px" },
        }}
    >
        <Logo markColor="currentColor" />
        <Box sx={{ fontSize: ".9rem" }}>
            <UnderlineLink href="#baslangic">Başa dön</UnderlineLink>
        </Box>
    </Box>
);

export default Footer;
