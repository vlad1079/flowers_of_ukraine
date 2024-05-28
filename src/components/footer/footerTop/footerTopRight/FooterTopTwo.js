

const FooterTopTwo = (props) => {
    const { menuF } = props;
    return (
        <ul>
            <li>{menuF.title}</li>
            <li><a href="">{menuF.one}</a></li>
            <li><a href="">{menuF.two}</a></li>
            <li><a href="">{menuF.three}</a></li>
            <li><a href="">{menuF.four}</a></li>
        </ul>
    );
}

export default FooterTopTwo;