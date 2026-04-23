
import getImage from '../../../utils/getImage';


const HeaderSocialLinks = (props) => {
    const { link } = props;
    return (
        <li>
            <a href={link.href || "/"}>
                <img src={getImage("header/header_content/" + link.socialLink)} alt={link.alt} />
            </a>
        </li>
    );
}

export default HeaderSocialLinks;
