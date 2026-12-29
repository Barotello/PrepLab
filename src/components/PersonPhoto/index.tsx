import { FC } from "react";
import { Avatar } from "@mui/material";
import { media } from "../../theme";

// people.jpg holds eight portraits in a 4 x 2 grid, numbered 0-7 from the top left.
export const personPhotoSx = (photo: number) => ({
    backgroundImage: "url(/images/people.jpg)",
    backgroundRepeat: "no-repeat",
    backgroundSize: "400% 200%",
    backgroundPosition: `${((photo % 4) * 100) / 3}% ${photo < 4 ? 0 : 100}%`,
});

interface PersonAvatarProps {
    photo: number;
    small?: boolean;
}

export const PersonAvatar: FC<PersonAvatarProps> = ({ photo, small = false }) => (
    <Avatar
        aria-hidden="true"
        sx={{
            ...personPhotoSx(photo),
            width: small ? 32 : 43,
            height: small ? 32 : 43,
            ...(small
                ? { boxShadow: "0 0 0 1px #ffffff87" }
                : { [media.phone]: { width: 38, height: 38 } }),
        }}
    >
        {" "}
    </Avatar>
);
