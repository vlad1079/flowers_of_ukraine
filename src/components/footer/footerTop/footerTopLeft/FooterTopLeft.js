
import getImage from '../../../../utils/getImage';


const FooterTopLeft = () => {
    return (
        <div className="footer_top_left">
            <picture>
                <img src={getImage("footer/footer_logo.svg")} alt="logo" />
            </picture>
        </div>
    );
}

export default FooterTopLeft;
