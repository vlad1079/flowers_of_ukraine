import { createContext } from "react"


const arrayDiscount = [
    {
        id: 1,
        image: "discout.jpg",
        span: "Скидки 6% на все букеты по предзаказу на 8 марта",
    },
    {
        id: 2,
        class: 2,
        image: "present1.jpg",
        span: "Розы",
    },
    {
        id: 3,
        class: 3,
        image: "present2.jpg",
        span: "Подарки",
    },
    {
        id: 4,
        class: 4,
        image: "present6.png",
        span: "Подарочные корзины",
    },
    {
        id: 5,
        image: "present4.jpg",
        image2: "present5.png",
        span: "Цветы в коробке",
    },
]

const ArrayDiscount = createContext(arrayDiscount);

export default ArrayDiscount;