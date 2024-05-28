

const HeaderTopMenu3 = (props) => {
    const {top} = props;
    return (
        <li>
            <picture>
                <img src={"./images/header/header_top/" + top.image} alt="lorry" />
            </picture>
            <span>{top.val1}</span>
        </li>
    );
}

export default HeaderTopMenu3;