
import getImage from '../../../utils/getImage';


const HeaderTopMenu2 = (props) => {
    const { top } = props;
    return (
        <li>
            <div>
                <picture>
                    <img src={getImage("header/header_top/" + top.image)} alt="heart" />
                </picture>
                <span>{top.val1}</span>
            </div>
            <span>{top.val2}</span>
        </li>
    );
}

export default HeaderTopMenu2;
