import { FC, useEffect } from "react";
import { Box } from "@mui/material";
import FeedbackSection from "./components/FeedbackSection";
import InvitationSection from "./components/InvitationSection";
import JourneySection from "./components/JourneySection";
import OpeningSection from "./components/OpeningSection";
import ReportSection from "./components/ReportSection";

const LandingPage: FC = () => {
    // The page loads lazily, so the browser cannot scroll to the #section in the URL by itself.
    useEffect(() => {
        const id = window.location.hash.slice(1);
        if (id) document.getElementById(id)?.scrollIntoView();
    }, []);

    return (
        <>
            <Box
                component="a"
                href="#oturum"
                sx={{
                    position: "absolute",
                    left: "-100vw",
                    top: "1rem",
                    zIndex: 20,
                    "&:focus": { left: "1rem", p: "10px 15px", backgroundColor: "white" },
                }}
            >
                Oturuma geç
            </Box>
            <main id="baslangic">
                <OpeningSection />
                <FeedbackSection />
                <ReportSection />
                <JourneySection />
                <InvitationSection />
            </main>
        </>
    );
};

export default LandingPage;
