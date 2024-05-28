

const MainStockTopArrow = (props) => {
    const {arrow} = props;
    return (
        <picture>
            <img src={"./images/main/stock/" + arrow.image} alt="arrow" />
        </picture>
    );
}

export default MainStockTopArrow;