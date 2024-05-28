import Logo from "../../Logo";
import HeaderContentCenter from "./headerContentCenter/HeaderContentCenter";
import HeaderContentRight from "../../headerContentRight/HeaderContentRight";
const HeaderContentContainer = () => {
    return (
        <div className="header_content_container">
            <Logo/>
            <HeaderContentCenter/>
            <HeaderContentRight />
        </div>
    );
}

export default HeaderContentContainer;