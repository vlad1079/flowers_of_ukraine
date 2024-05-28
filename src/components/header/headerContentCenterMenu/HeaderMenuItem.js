

const HeaderMenuItem = (props) => {
    const {product} = props;
    return (
            
                <li>
                    <a href="">{product.menuLink}</a>
                </li>
    );
}

export default HeaderMenuItem;