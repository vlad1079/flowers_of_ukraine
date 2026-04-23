
import getImage from '../../../utils/getImage';


const FooterBottomPicture = (props) => {
    const { card } = props;
    return (
        <picture>
            <img src={getImage("footer/" + card.image)} alt="card" />
        </picture>
    );
}

export default FooterBottomPicture;
