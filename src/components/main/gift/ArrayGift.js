import { createContext } from "react";


const arrayGift = [
    {
        id: 1,
        health: "health.svg",
        image: "napoleon.jpg",
        rait: "raiting.svg",
        title: "Торт Наполеон",
        price: "2280 грн",
    },
    {
        id: 2,
        health: "health.svg",
        image: "kievskiy.jpg",
        rait: "raiting.svg",
        title: "Киевский торт",
        price: "1680 грн",
    },
    {
        id: 3,
        health: "health.svg",
        image: "levantiner.jpg",
        rait: "raiting.svg",
        title: "Торт Левантинер",
        price: "1270 грн",
    },
    {
        id: 4,
        health: "health.svg",
        image: "born_day.jpg",
        rait: "raiting.svg",
        title: "ТТорт на день рождения",
        price: "2020 грн",
    },
    {
        id: 5,
        health: "health.svg",
        image: "napoleon.jpg",
        rait: "raiting.svg",
        title: "Торт Наполеон",
        price: "2280 грн",
    },
    {
        id: 6,
        health: "health.svg",
        image: "kievskiy.jpg",
        rait: "raiting.svg",
        title: "Киевский торт",
        price: "1680 грн",
    },
    {
        id: 7,
        health: "health.svg",
        image: "levantiner.jpg",
        rait: "raiting.svg",
        title: "Торт Левантинер",
        price: "1270 грн",
    },
    {
        id: 8,
        health: "health.svg",
        image: "born_day.jpg",
        rait: "raiting.svg",
        title: "ТТорт на день рождения",
        price: "2020 грн",
    },
];

const ArrayGift = createContext(arrayGift);

export default ArrayGift;