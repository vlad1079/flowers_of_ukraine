// import discount from '../../images/main/discount_present/discout.jpg';
// import present1 from '../../images/main/discount_present/present1.jpg';
// import present2 from '../../images/main/discount_present/present2.jpg';
// import present6 from '../../images/main/discount_present/present6.png';
// import present4 from '../../images/main/discount_present/present4.jpg';
// import present5 from '../../images/main/discount_present/present5.png';
// import photo_report1 from '../../images/main/photo_report/photo_report_1n.svg';
// import photo_report2 from '../../images/main/photo_report/photo_report_2na.svg';
// import photo_report3 from '../../images/main/photo_report/photo_report_3n.svg';
// import arrowL from '../../images/main/stock/arrowL.svg';
// import arrowR from '../../images/main/stock/arrowR.svg';
// import health from '../../images/main/stock/health.svg';
// import red_rose from '../../images/main/stock/red_rose.jpg';
// import raiting from '../../images/main/stock/raiting.svg';
// import pink_rose from '../../images/main/stock/pink_rose.jpg';
// import beeng_love from '../../images/main/stock/beeng_love.jpg';
// import all_for_you from '../../images/main/stock/all_for_you.jpg';
// import reverie from '../../images/main/sesonal/reverie.jpg';
// import sunny_mood from '../../images/main/sesonal/sunny_mood.jpg';
// import flower_bed from '../../images/main/sesonal/flower_bed.jpg';
// import basket_thumbelina from '../../images/main/sesonal/basket_thumbelina.jpg';
// import napoleon from '../../images/main/gift/card/napoleon.jpg';
// import kievskiy from '../../images/main/gift/card/kievskiy.jpg';
// import levantiner from '../../images/main/gift/card/levantiner.jpg';
// import born_day from '../../images/main/gift/card/born_day.jpg';
// import arrowF from '../../images/main/forum/forum_arrow.svg';
// import forum1 from '../../images/main/forum/forum1.jpg';
// import forum2 from '../../images/main/forum/forum2.jpg';
// import forum3 from '../../images/main/forum/forum3.jpg';
// import map_logo from '../../images/main/map_contact/contact_logo.svg';
// import phoneM from '../../images/main/map_contact/phone.svg';
// import skypeM from '../../images/main/map_contact/skype.svg';
// import mallM from '../../images/main/map_contact/email.svg';
// import instM from '../../images/main/map_contact/inst.svg';
// import skypeC from '../../images/main/map_contact/skype2.svg';
// import facebookM from '../../images/main/map_contact/facebook.svg';
import MainPhotoReport from './mainPhotoReport/MainPhotoReport';
import MainStock from './mainStock/MainStock';
import MainSesonal from './sesonal/MainSesonal';
import MainGift from './gift/MainGift';
import MainMapContact from './mainMapContact/MainMapContact';
import MainDiscount from './mainDiscount/MainDiscount';

const Main = () => {
    return (
        <main className="main">
            <div className="main_container">
                <MainDiscount/>
                <MainPhotoReport/>
                <MainStock/>
                <MainSesonal/>
                <MainGift/>
                <MainMapContact/>
            </div>
        </main>
    );
}

export default Main;
