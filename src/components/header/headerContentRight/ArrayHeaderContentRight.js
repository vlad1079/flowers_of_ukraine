import { createContext } from "react";


const arrayHeaderContentRight = [
    {
        id: 1,
        socialLink: "viber.svg",
        alt: "viber",
    },
    {
        id: 2,
        socialLink: "inst.svg",
        alt: "instagram",
    },
    {
        id: 3,
        socialLink: "telegram.svg",
        alt: "telegram",
    },
    {
        id: 4,
        socialLink: "facebook.svg",
        alt: "facebook",
    },
];

const ArrayHeaderContentRight = createContext(arrayHeaderContentRight);
export default ArrayHeaderContentRight;