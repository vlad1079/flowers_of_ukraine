import { createContext } from "react";


const arrayHeaderContentCenterMenu = [
    {
        id: 1,
        menuLink : "Католог товаров",
    },
    {
        id: 2,
        menuLink : "Форум",
    },
    {
        id: 3,
        menuLink : "Отзывы",
    },
    {
        id: 4,
        menuLink : "Акции",
    },
    {
        id: 5,
        menuLink : "Новости",
    },
    {
        id: 6,
        menuLink : "Информация",
    },
];

const ArrayHeaderContentCenterMenu = createContext(arrayHeaderContentCenterMenu);

export default ArrayHeaderContentCenterMenu;