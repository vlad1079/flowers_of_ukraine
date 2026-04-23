
import getImage from '../../../../../utils/getImage';


const MainStockCard = (props) => {
    const { stock } = props;
    return (
        <div className="main_stock_card">
            <div className="main_stock_card_top">
                <span>{stock.stock}</span>
                <picture>
                    <img src={getImage("main/stock/" + stock.imgHealth)} alt="health" />
                </picture>
            </div>
            <picture>
                <img src={getImage("main/stock/" + stock.image)} alt={stock.title} />
            </picture>
            <span>{stock.top}</span>
            <div className="main_stock_card_raiting">
                <picture>
                    <img src={getImage("main/stock/" + stock.imgRaiting)} alt="raiting" />
                </picture>
            </div>
            <div className="main_stock_card_med">
                <h3>{stock.title}</h3>
                <div className="main_stock_card_price">
                    <span>{stock.oldPrice}</span>
                    <span>{stock.newPrice}</span>
                </div>
            </div>
            <a href={stock.orderLink || "/"}>Заказать</a>
            <a href={stock.quickOrderLink || "/"}>Быстрый заказ</a>
        </div>
    );
}

export default MainStockCard;
