import { FC } from "react";
import { Box, Button } from "@mui/material";
import Logo from "../../components/Logo";
import UnderlineLink from "../../components/UnderlineLink";
import { colors, media } from "../../theme";
import headerItems from "./headerItems";

const Header: FC = () => (
    <Box
        component="header"
        sx={{
            m: "auto",
            maxWidth: 1540,
            p: "clamp(20px,2.15vw,32px) clamp(22px,5.3vw,84px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "28px",
            [media.shortDesktop]: { py: "18px" },
            [media.laptop]: { px: "4vw" },
            [media.tablet]: { px: "6vw" },
            [media.phone]: { p: "20px 5.6vw 16px" },
        }}
    >
        <Logo />
        <Box
            component="nav"
            aria-label="Sayfa bölümleri"
            sx={{
                display: "flex",
                gap: "clamp(22px,2.75vw,50px)",
                fontSize: ".9375rem",
                fontWeight: 550,
                letterSpacing: "-.025em",
                [media.tablet]: { display: "none" },
            }}
        >
            {headerItems.map((item) => (
                <UnderlineLink key={item.href} href={item.href}>{item.label}</UnderlineLink>
            ))}
        </Box>
        <Button
            href="#davet"
            sx={{
                backgroundColor: colors.ink,
                px: "23px",
                fontSize: ".92rem",
                minHeight: 44,
                boxShadow: "none",
                [media.phone]: { px: "19px", minHeight: 42, fontSize: ".875rem" },
            }}
        >
            Erken erişim
        </Button>
    </Box>
);

export default Header;
