

const HeaderSocialLinks = (props) => {
    const {link} = props;
    return (
        <li>
            <a href="">
                <img src={"./images/header/header_content/" + link.socialLink} alt={link.alt} />
            </a>
        </li>
    );
}

export default HeaderSocialLinks;