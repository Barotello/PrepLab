import { FC } from "react";
import { Dialog, IconButton } from "@mui/material";
import { CloseIcon } from "../../../../../components/icons";
import { media } from "../../../../../theme";
import MeetingWindow from "../MeetingWindow";

interface MeetingDialogProps {
    open: boolean;
    onClose: () => void;
}

const MeetingDialog: FC<MeetingDialogProps> = ({ open, onClose }) => (
    <Dialog
        open={open}
        onClose={onClose}
        maxWidth={false}
        aria-label="Kampüs lansmanı toplantısı"
        slotProps={{
            backdrop: { sx: { backgroundColor: "#060d20c9", backdropFilter: "blur(10px)" } },
            paper: {
                sx: {
                    m: 0,
                    borderRadius: "22px",
                    backgroundColor: "#121929",
                    maxHeight: "95svh",
                    width: "min(1150px,94vw,157svh)",
                    maxWidth: "96vw",
                    [media.phone]: { width: "min(95vw,420px)", borderRadius: "14px" },
                },
            },
        }}
    >
        <MeetingWindow />
        <IconButton
            onClick={onClose}
            aria-label="Geniş görünümü kapat"
            sx={{
                position: "absolute",
                right: 8,
                bottom: 8,
                width: 44,
                height: 44,
                color: "white",
                fontSize: "1rem",
                backgroundColor: "#ffffff15",
                "&:hover": { backgroundColor: "#ffffff28" },
                [media.phone]: { bottom: 2, right: 1, backgroundColor: "transparent" },
            }}
        >
            <CloseIcon />
        </IconButton>
    </Dialog>
);

export default MeetingDialog;
