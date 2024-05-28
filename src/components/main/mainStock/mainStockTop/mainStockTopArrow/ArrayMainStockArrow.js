import { createContext } from "react";


const arrayMainStockArrow = [
    {
        id: 1,
        image: "arrowL.svg",
    },
    {
        id: 2,
        image: "arrowR.svg",
    },
];

const ArrayMainStockArrow = createContext(arrayMainStockArrow);

export default ArrayMainStockArrow;