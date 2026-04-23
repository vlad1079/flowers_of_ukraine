
import getImage from '../../../utils/getImage';


const HeaderBasketLinks = (props) => {
    const { link } = props;
    return (
        <div>
            <picture>
                <img src={getImage("header/header_content/" + link.img)} alt={link.alt} />
            </picture>
        </div>
    );
}

export default HeaderBasketLinks;
