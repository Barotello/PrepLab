import { FC } from "react";
import { Box } from "@mui/material";
import { SkillArea } from "../../../../../model/skillArea";
import { colors } from "../../../../../theme";

interface RadarChartProps {
    areas: SkillArea[];
    selected: number;
}

const CENTER = { x: 180, y: 145 };
const RADIUS = 110;
const RINGS = [22, 44, 66, 88, RADIUS];

const RadarChart: FC<RadarChartProps> = ({ areas, selected }) => {
    const point = (index: number, radius: number) => {
        const angle = (Math.PI * 2 * index) / areas.length - Math.PI / 2;
        return [CENTER.x + Math.cos(angle) * radius, CENTER.y + Math.sin(angle) * radius];
    };
    const polygon = (points: number[][]) => points.map((p) => p.join(",")).join(" ");

    const averages = areas.map(({ skills }, i) => {
        const mean = skills.reduce((sum, { level }) => sum + level, 0) / skills.length;
        return point(i, (mean / 100) * RADIUS);
    });
    const [selectedX, selectedY] = averages[selected];

    return (
        <Box
            component="svg"
            viewBox="0 0 360 286"
            role="img"
            aria-label="Deniz’in yedi beceri alanındaki dağılımı"
            sx={{
                width: "100%",
                height: "auto",
                overflow: "visible",
                "& text": { fill: "#4f5c75", fontSize: "13px", fontWeight: 500 },
                "& text.selected": { fill: "#1c40bb", fontWeight: 750 },
            }}
        >
            <g fill="none" stroke="#dfe6f2" strokeWidth={1}>
                {RINGS.map((radius) => (
                    <polygon key={radius} points={polygon(areas.map((_, i) => point(i, radius)))} />
                ))}
                {areas.map(({ label }, i) => {
                    const [x, y] = point(i, RADIUS);
                    return <line key={label} x1={CENTER.x} y1={CENTER.y} x2={x} y2={y} />;
                })}
            </g>
            {areas.map(({ label }, i) => {
                const [x, y] = point(i, 132);
                return (
                    <text key={label} x={x} y={y + 5} textAnchor="middle" className={i === selected ? "selected" : ""}>
                        {label}
                    </text>
                );
            })}
            <polygon
                points={polygon(averages)}
                fill="#d8e4ff"
                fillOpacity={0.74}
                stroke="#3455c7"
                strokeWidth={2.2}
                strokeLinejoin="round"
            />
            {averages.map(([cx, cy], i) => (
                <circle key={areas[i].label} cx={cx} cy={cy} r={3.7} fill="#3654be" stroke="white" strokeWidth={1.5} />
            ))}
            <circle
                r={6}
                fill={colors.blue}
                stroke="white"
                strokeWidth={2}
                style={{ cx: selectedX, cy: selectedY, transition: "cx .45s,cy .45s" }}
            />
        </Box>
    );
};

export default RadarChart;
