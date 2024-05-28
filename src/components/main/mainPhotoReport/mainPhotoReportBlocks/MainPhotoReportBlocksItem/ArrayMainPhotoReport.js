import { createContext } from "react";


const arrayMainPhotoReport = [
    {
        id: 1,
        img: "photo_report1.svg",
        title: "Фото доставок наших букетов",
        cont: "Безупречное качество обслуживания и доставка в любую точку города",
    },
    {
        id: 2,
        img: "photo_report2.svg",
        title: "Видео отчеты клиентов",
        cont: "Безупречное качество обслуживания и доставка в любую точку города",
    },
    {
        id: 3,
        img: "photo_report3.svg",
        title: "Подарок каждому клиенту",
        cont: "К каждому заказу мы прилогаем комплимент от компании в виде маленького презента",
    },
];

const ArrayMainPhotoReport = createContext(arrayMainPhotoReport);

export default ArrayMainPhotoReport;