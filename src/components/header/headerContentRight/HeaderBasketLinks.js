

const HeaderBasketLinks = (props) => {
    const {link} = props;
    return (
        <div>
            <picture>
                <img src={"./images/header/header_content/" + link.img} alt={link.alt} />
            </picture>
        </div>
    );
}

export default HeaderBasketLinks;