import { FC, Ref } from "react";
import { Box } from "@mui/material";
import { revealSx } from "../../../../../hooks/useScrollFrame";
import { SkillProgress } from "../../../../../model/skillProgress";
import { media } from "../../../../../theme";

interface SkillScaleProps {
    skill: SkillProgress;
    ref?: Ref<HTMLDivElement>;
}

// Blue bar for the current level, green bar for the goal. FeedbackChapter drives the
// --fill-progress, --extent and --lit variables; without them both bars are complete.
const SkillScale: FC<SkillScaleProps> = ({ skill: { name, current, goal }, ref }) => (
    <Box ref={ref} sx={revealSx}>
        <Box
            component="span"
            sx={{
                display: "block",
                lineHeight: 1.28,
                letterSpacing: "-.015em",
                fontWeight: 500,
                fontSize: "1.07rem",
                mb: "12px",
                [media.phone]: { fontSize: "1rem", mb: "11px" },
            }}
        >
            {name}
        </Box>
        <Box
            aria-hidden="true"
            sx={{
                position: "relative",
                height: 10,
                borderRadius: "30px",
                backgroundColor: "#e3ecff20",
                [media.phone]: { height: 9 },
            }}
        >
            <Box
                sx={{
                    position: "absolute",
                    inset: "0 auto 0 0",
                    width: `${current}%`,
                    borderRadius: "inherit",
                    background: "linear-gradient(95deg,#507ed8 0%,#8cbaff 100%)",
                    transformOrigin: "0 50%",
                    [media.motion]: { transform: "scaleX(var(--fill-progress,1))" },
                }}
            />
            <Box sx={{ position: "absolute", top: 0, bottom: 0, left: `${current}%`, width: `${goal - current}%` }}>
                <Box
                    sx={{
                        position: "absolute",
                        left: "-5px",
                        top: 0,
                        bottom: 0,
                        width: "calc(100% + 5px)",
                        background: "linear-gradient(90deg,#8cbaff 0 5px,#25c890 5px,#73f3b0 100%)",
                        borderRadius: "0 20px 20px 0",
                        [media.motion]: { width: "calc(var(--extent,100%) + 5px)", opacity: "var(--lit,1)" },
                        "&::before": {
                            content: '""',
                            position: "absolute",
                            left: "4px",
                            top: "-2px",
                            bottom: "-2px",
                            width: "2px",
                            backgroundColor: "#172c48",
                            borderRadius: "3px",
                        },
                        "&::after": {
                            content: '""',
                            position: "absolute",
                            top: "50%",
                            right: 0,
                            transform: "translate(35%,-50%)",
                            width: 11,
                            height: 11,
                            borderRadius: "50%",
                            backgroundColor: "#b8ffda",
                            boxShadow: "0 0 0 4px #68efb222,0 0 15px #4decb57a",
                        },
                    }}
                />
            </Box>
        </Box>
    </Box>
);

export default SkillScale;
