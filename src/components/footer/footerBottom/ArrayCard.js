import { createContext } from "react";


const arrayCard = [
    {
        id: 1,
        image: "maestro.jpg",
    },
    {
        id: 2,
        image: "mastercard.jpg",
    },
    {
        id: 3,
        image: "visa_electron.jpg",
    },
    {
        id: 4,
        image: "visa.jpg",
    },
];

const ArrayCard = createContext(arrayCard);

export default ArrayCard;