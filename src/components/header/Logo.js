import logo from '../../images/header/header_content/logo.svg';

const Logo = () => {
    return (
        <div className="header_content_left">
            <a href="#">
                <picture>
                    <img src={logo} alt="logo" />
                </picture>
            </a>
        </div>
    );
}

export default Logo;