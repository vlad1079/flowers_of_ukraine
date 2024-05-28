import { createContext } from "react";


const arrayFooterTopRight = [
    {
        id: 1,
        title: "ИНФОРМАЦИЯ",
        one: "О НАС",
        two: "ДОСТАВКА И ОПЛАТА",
        three: "ПОЛИТИКА КОНФИДЕНЦИАЛЬНОСТИ",
    },
    {
        id: 2,
        title: "СЛУЖБА ПОДДЕРЖКИ",
        one: "КАРТА САЙТА",
        two: "ВОЗВРАТ ТОВАРА",
        three: "СВЯЗАТЬСЯ С НАМИ",
        four: "ДЛЯ СОТРУДНИЧЕСТВА",
    },
    {
        id: 3,
        title: "ЛИЧНЫЙ КАБИНЕТ",
        one: "ЛИЧНЫЙ КАБИНЕТ",
        two: "ДОСТАВКА И ОПЛАТА",
        three: "ЗАКЛАДКИ",
        four: "СПИСОК НОВОСТЕЙ",
    },
    {
        id: 4,
        title: "ДОПОЛНИТЕЛЬНО",
        one: "ПОДАРОЧНЫЕ",
        two: "СЕРТИФИКАТЫ",
        three: "АКЦИИ",
        four: "ЦВЕТЫ В ОФИС",
    },
];

const ArrayFooterTopRight = createContext(arrayFooterTopRight);

export default ArrayFooterTopRight;