import { ReactNode } from "react";
import { SvgIcon, SvgIconProps } from "@mui/material";

// Line icons from the landing design.
const lineIcon = (paths: ReactNode) => {
    const LineIcon = ({ sx, ...props }: SvgIconProps) => (
        <SvgIcon
            {...props}
            sx={[
                {
                    width: "1.2em",
                    height: "1.2em",
                    fontSize: "inherit",
                    fill: "none",
                    stroke: "currentColor",
                    strokeWidth: 1.7,
                    strokeLinecap: "round",
                    strokeLinejoin: "round",
                },
                ...(Array.isArray(sx) ? sx : [sx]),
            ]}
        >
            {paths}
        </SvgIcon>
    );
    return LineIcon;
};

export const ClockIcon = lineIcon(<><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>);
export const PeopleIcon = lineIcon(
    <>
        <circle cx="9" cy="8" r="3.5" />
        <path d="M2 20v-1c0-3.2 2.6-5 7-5s7 1.8 7 5v1M16 5a3.5 3.5 0 0 1 0 6.5M18 15c2.5.6 3.5 2 3.5 4.5" />
    </>
);
export const MicIcon = lineIcon(
    <><rect x="9" y="2" width="6" height="13" rx="3" /><path d="M5 10v2a7 7 0 0 0 14 0v-2M12 19v3" /></>
);
export const CameraIcon = lineIcon(
    <><rect x="2" y="5" width="14" height="14" rx="3" /><path d="m16 10 6-4v12l-6-4" /></>
);
export const HandIcon = lineIcon(
    <path d="M7 12V5a1.5 1.5 0 0 1 3 0V3a1.5 1.5 0 0 1 3 0v1a1.5 1.5 0 0 1 3 0v2a1.5 1.5 0 0 1 3 0v8a7 7 0 0 1-7 8c-4 0-5-3-7-6l-2-4c-1-2 1-3 2-2Z M10 5v5m3-6v6m3-4v5" />
);
export const ExpandIcon = lineIcon(<path d="M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5" />);
export const ChevronDownIcon = lineIcon(<path d="m6 9 6 6 6-6" />);
export const CloseIcon = lineIcon(<path d="m5 5 14 14M19 5 5 19" />);
export const DocumentIcon = lineIcon(
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6ZM14 2v6h6M8 12h8M8 16h5" />
);
export const ReplayIcon = lineIcon(<path d="M4 10a8.3 8.3 0 1 1 .65 6.25M4 4v6h6" />);

export const HangUpIcon = (props: SvgIconProps) => (
    <SvgIcon {...props}>
        <path d="M1.5 13.5c.1-2.1 5.1-5 10.5-5s10.4 2.9 10.5 5l-1.7 2.3c-.4.6-1.4.6-2 .2l-2.9-1.9-.3-2.1a14 14 0 0 0-7.2 0l-.3 2.1L5.2 16c-.6.4-1.6.4-2-.2Z" />
    </SvgIcon>
);
