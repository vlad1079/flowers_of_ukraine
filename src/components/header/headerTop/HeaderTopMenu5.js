
import getImage from '../../../utils/getImage';


const HeaderTopMenu5 = (props) => {
    const { top } = props;
    return (
        <li>
            <picture>
                <img src={getImage("header/header_top/" + top.image)} alt="log in" />
            </picture>
            <button>{top.val1}</button>
        </li>
    );
}

export default HeaderTopMenu5;
