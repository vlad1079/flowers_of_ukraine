import { createContext } from "react";


const arrayHeaderBasket = [
    {
        id: 1,
        img: "favorites.svg",
        alt: "favorites",
    },
    {
        id: 2,
        img: "basket.svg",
        alt: "basket",
    },
];

const ArrayHeaderBasket = createContext(arrayHeaderBasket);
export default ArrayHeaderBasket;