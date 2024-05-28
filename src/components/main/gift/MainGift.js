import MainGiftBlocks from "./MainGiftBlocks"


const MainGift = () => {
    return (
        <section className="main_gift">
            <div className="main_gift_top">
                <h2>Подарки</h2>
                <div className="main_gift_arrow">
                    <picture>
                        <img src={"./images/main/stock/arrowL.svg"} alt="arrow" />
                    </picture>
                    <picture>
                        <img src={"./images/main/stock/arrowR.svg"} alt="arrow" />
                    </picture>
                </div>
            </div>
            <MainGiftBlocks/>
        </section>
    );
}

export default MainGift;