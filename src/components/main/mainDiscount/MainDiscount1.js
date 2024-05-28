

const MainDiscount1 = (props) => {
    const {discount} = props;
    return (
        <div className="main_discount1">
            <picture>
                <img src={"./images/main/discount_present/" + discount.image} alt="discout" />
            </picture>
            <span>{discount.span}</span>
        </div>
    );
}

export default MainDiscount1;