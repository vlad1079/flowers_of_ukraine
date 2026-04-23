
import getImage from '../../../utils/getImage';


const MainSesonalCard = (props) => {
    const { seson } = props;
    return (
        <div className="main_sesonal_card">
            <div className="main_sesonal_card_top">
                <picture>
                    <img src={getImage("main/stock/" + seson.health)} alt="health" />
                </picture>
                <picture>
                    <img src={getImage("main/sesonal/" + seson.image)} alt={seson.title} />
                </picture>
            </div>
            <span>{seson.top || "top"}</span>
            <div className="main_stock_card_raiting">
                <picture>
                    <img src={getImage("main/stock/" + seson.rait)} alt="raiting" />
                </picture>
            </div>
            <div className="main_sesonal_card_price">
                <h3>{seson.title}</h3>
                <span>{seson.price}</span>
            </div>
            <a href={seson.orderLink || "/"}>Заказать</a>
            <a href={seson.quickOrderLink || "/"}>Быстрый заказ</a>
        </div>
    );
}

export default MainSesonalCard;
