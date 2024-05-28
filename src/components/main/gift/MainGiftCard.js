

const MainGiftCard = (props) => {
    const {gift} = props;
    return (
        <div className="main_gift_card">
            <picture>
                <img src={"./images/main/stock/" + gift.health} alt="health" />
            </picture>
            <picture>
                <img src={"./images/main/gift/card/" + gift.image} alt="napoleon" />
            </picture>
            <span>top</span>
            <div className="main_gift_card_raiting">
                <picture>
                    <img src={"./images/main/stock/" + gift.rait} alt="raiting" />
                </picture>
            </div>
            <div className="main_gift_card_price">
                <h3>{gift.title}</h3>
                <span>{gift.price}</span>
            </div>
            <a href="">Заказать</a>
            <a href="">Быстрый заказ</a>
        </div>
    );
}

export default MainGiftCard;