import HeaderBasket from "./HeaderBasket";
import HeaderSociallink from "./HeaderSocialLink";


const HeaderContentRight = () => {
    return (
        <div className="header_content_right">
            <HeaderSociallink/>
            <a href="tel:+380678293030">+38 (067) 829 30 30</a>
            <div>
                <HeaderBasket />
                <span>₴ 1 520</span>
            </div>
        </div>
    );
}

export default HeaderContentRight;