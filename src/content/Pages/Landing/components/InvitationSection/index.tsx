import { FC, SubmitEvent, useRef, useState } from "react";
import { Box, Button, InputBase, Typography } from "@mui/material";
import Reveal from "../../../../../components/Reveal";
import Footer from "../../../../../layout/Footer";
import { colors, media } from "../../../../../theme";

const InvitationSection: FC = () => {
    const inputRef = useRef<HTMLInputElement>(null);
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");
    const [invalid, setInvalid] = useState(false);

    // TODO: send the address to the waitlist API once there is one. Nothing is stored yet, and the message says so.
    const handleSubmit = (event: SubmitEvent) => {
        event.preventDefault();
        if (!inputRef.current?.validity.valid) {
            setInvalid(true);
            setMessage("Geçerli bir e-posta adresi gir.");
            inputRef.current?.focus();
            return;
        }
        setEmail("");
        setMessage("Kayıtlar henüz açılmadı. E-posta adresin kaydedilmedi.");
    };

    return (
        <Box
            component="section"
            id="davet"
            sx={{
                textAlign: "center",
                position: "relative",
                isolation: "isolate",
                overflow: "clip",
                p: "clamp(90px,11vw,165px) 24px 0",
                backgroundColor: colors.paper,
                "&::before": {
                    content: '""',
                    position: "absolute",
                    zIndex: -1,
                    inset: 0,
                    background:
                        "linear-gradient(#fafaf8 0%,#fdf9f2ae 35%,#ffffff1f 65%,#0b1d3ab3 91%,#07152c 100%),url(/images/hero.jpg) center / 100% 100%",
                },
                [media.phone]: { px: "16px", "&::before": { backgroundSize: "100% 100%,150% 100%" } },
            }}
        >
            <Reveal>
                <Typography
                    variant="overline"
                    component="div"
                    sx={{ color: "#314471", fontWeight: 650, mb: "20px" }}
                >
                    Erken erişim
                </Typography>
                <Typography
                    variant="h2"
                    sx={{
                        [media.phone]: { fontSize: "clamp(2.36rem,9.2vw,3.6rem)" },
                        [media.smallPhone]: { fontSize: "10.3vw" },
                    }}
                >
                    İlk 1.000 kişiye<br /><em>ilk oturum ücretsiz.</em>
                </Typography>
                <Typography
                    variant="subtitle1"
                    component="p"
                    sx={{
                        m: "24px auto 0",
                        color: "#313e56",
                        maxWidth: 515,
                        [media.phone]: { fontSize: "1.03rem", maxWidth: 460, lineHeight: 1.56, px: "7px" },
                    }}
                >
                    Bekleme listesine katıl. Oturumlar açıldığında sana haber verelim.
                </Typography>
                <Box
                    component="form"
                    noValidate
                    onSubmit={handleSubmit}
                    sx={{
                        maxWidth: 505,
                        m: "30px auto 0",
                        backgroundColor: "#fff",
                        boxShadow: "0 3px 5px #10285815,0 14px 35px #1c294a23",
                        p: "6px",
                        borderRadius: "100px",
                        display: "flex",
                        alignItems: "center",
                        gap: "5px",
                        "&:has(input:focus-visible)": { outline: "3px solid #6284fb", outlineOffset: "2px" },
                        [media.phone]: { p: "5px", maxWidth: 450, mt: "26px" },
                    }}
                >
                    <InputBase
                        type="email"
                        required
                        value={email}
                        onChange={(event) => {
                            setEmail(event.target.value);
                            setMessage("");
                            setInvalid(false);
                        }}
                        error={invalid}
                        inputRef={inputRef}
                        placeholder="E-posta adresin"
                        autoComplete="email"
                        inputProps={{
                            "aria-label": "E-posta adresin",
                            "aria-describedby": "form-result",
                            autoCapitalize: "none",
                            spellCheck: false,
                        }}
                        sx={{
                            flex: 1,
                            minWidth: 0,
                            p: "0 8px 0 17px",
                            height: 50,
                            lineHeight: 1.3,
                            "& input::placeholder": { color: "#757575", opacity: 1 },
                            [media.phone]: { p: "0 3px 0 11px" },
                        }}
                    />
                    <Button
                        type="submit"
                        sx={{
                            boxShadow: "none",
                            whiteSpace: "nowrap",
                            [media.phone]: { px: "17px", minHeight: 47, fontSize: ".925rem" },
                            [media.smallPhone]: { px: "15px" },
                        }}
                    >
                        Listeye katıl
                    </Button>
                </Box>
                <Box
                    id="form-result"
                    role="status"
                    sx={{
                        m: "14px auto 0",
                        minHeight: 32,
                        lineHeight: 1.5,
                        fontSize: ".94rem",
                        "&:not(:empty)": {
                            display: "inline-block",
                            backgroundColor: "#fff",
                            p: "10px 15px",
                            borderRadius: "14px",
                        },
                    }}
                >
                    {message}
                </Box>
            </Reveal>
            <Footer />
        </Box>
    );
};

export default InvitationSection;
