import { createContext } from "react";


const arraySearchActive = [
    {
        id: 1,
        value: "Значение 1",
    },
    {
        id: 2,
        value: "Значение 2",
    },
    {
        id: 3,
        value: "Значение 3",
    },
    {
        id: 4,
        value: "Значение 4",
    },
    {
        id: 5,
        value: "Значение 5",
    },
];

const ArraySearchActive = createContext(arraySearchActive);

export default ArraySearchActive;