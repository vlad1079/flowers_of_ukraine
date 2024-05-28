import HeaderContentCenterSearch from "./headerContentCenterSearch/HeaderContentCenterSearch";
import HeaderMenuBlock from "../../../headerContentCenterMenu/HeaderMenuBlock";

const HeaderContentCenter = () => {
    return (
        <div className="header_content_center">
            <HeaderContentCenterSearch/>
            <HeaderMenuBlock />
        </div>
    );
}

export default HeaderContentCenter;