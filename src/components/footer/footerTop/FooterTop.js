import FooterTopLeft from "./footerTopLeft/FooterTopLeft";
import FooterTopRight from "./footerTopRight/FooterTopRight";


const FooterTop = () => {
    return (
        <div className="footer_top">
            <FooterTopLeft/>
            <FooterTopRight/>
        </div>
    );
}

export default FooterTop;