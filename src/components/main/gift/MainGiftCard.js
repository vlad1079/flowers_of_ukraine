
import getImage from '../../../utils/getImage';


const MainGiftCard = (props) => {
    const { gift } = props;
    return (
        <div className="main_gift_card">
            <picture>
                <img src={getImage("main/stock/" + gift.health)} alt="health" />
            </picture>
            <picture>
                <img src={getImage("main/gift/card/" + gift.image)} alt={gift.title} />
            </picture>
            <span>top</span>
            <div className="main_gift_card_raiting">
                <picture>
                    <img src={getImage("main/stock/" + gift.rait)} alt="raiting" />
                </picture>
            </div>
            <div className="main_gift_card_price">
                <h3>{gift.title}</h3>
                <span>{gift.price}</span>
            </div>
            <a href={gift.orderLink || "/"}>Заказать</a>
            <a href={gift.quickOrderLink || "/"}>Быстрый заказ</a>
        </div>
    );
}

export default MainGiftCard;
