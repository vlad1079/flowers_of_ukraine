

const FooterBottomPicture = (props) => {
    const {card} = props;
    return (
        <picture>
            <img src={"./images/footer/" + card.image} alt="card" />
        </picture>
    );
}

export default FooterBottomPicture;