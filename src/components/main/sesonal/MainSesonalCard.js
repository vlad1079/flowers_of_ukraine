

const MainSesonalCard = (props) => {
    const {seson} = props;
    return (
        <div className="main_sesonal_card">
            <div className="main_sesonal_card_top">
                <picture>
                    <img src={"./images/main/stock/" + seson.health} alt="health" />
                </picture>
                <picture>
                    <img src={"./images/main/sesonal/" + seson.image} alt="basket_thumbelina" />
                </picture>
            </div>
            <span>top</span>
            <div className="main_stock_card_raiting">
                <picture>
                    <img src={"./images/main/stock/" + seson.rait} alt="raiting" />
                </picture>
            </div>
            <div className="main_sesonal_card_price">
                <h3>Корзина Дюймовочка</h3>
                <span>2020 грн</span>
            </div>
            <a href="">Заказать</a>
            <a href="">Быстрый заказ</a>
        </div>
    );
}

export default MainSesonalCard;