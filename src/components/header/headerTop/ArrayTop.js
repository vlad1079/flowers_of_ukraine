import { createContext } from "react";


const arrayTop = [
    {
        id: 1 ,
        curren: "Валюта",
        val1: "Грн",
        val2: "Доллар",
    },
    {
        id: 2 ,
        curren: "Язык",
        val1: "RU",
        val2: "UA",
    },
    {
        id: 3 ,
        curren: "Город",
        val1: "Киев",
        val2: "Одесса",
    },
    {
        id: 4 ,
        image: "heart.svg",
        val1: 2,
        val2: "Закладки",
    },
    {
        id: 5 ,
        image: "lorry.svg",
        val1: "Доставка и оплата",
    },
    {
        id: 6 ,
        image: "phone.svg",
        val1: "Контакты",
    },
    {
        id: 7 ,
        image: "log_in.svg",
        val1: "Вход",
    },
    {
        id: 8 ,
        val1: "Регистрация",
    },
];

const ArrayTop = createContext(arrayTop);

export default ArrayTop;