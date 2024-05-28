import heart from '../../images/header/header_top/heart.svg';
import lorry from '../../images/header/header_top/lorry.svg';
import phone from '../../images/header/header_top/phone.svg';
import log_in from '../../images/header/header_top/log_in.svg';
// import Logo from './Logo';
// import HeaderMenuBlock from './headerContentCenterMenu/HeaderMenuBlock';
// import HeaderContentRight from './headerContentRight/HeaderContentRight';
import HeaderContent from './headerContent/HeaderContent';
import HeaderTop from './headerTop/HeaderTop';

const Header = () => {
    return (
        <header className="header">
            <HeaderTop/>
            {/* <div className="header_top">
                <div className="header_container">
                    <ul>
                        <li>
                            <span>Валюта</span>
                            <select name="changed">
                                <option value="1">Грн</option>
                                <option value="2">Доллар</option>
                            </select>
                        </li>
                        <li>
                            <span>Язык</span>
                            <select name="changed">
                                <option value="1">RU</option>
                                <option value="2">UA</option>
                            </select>
                        </li>
                        <li>
                            <span>Город</span>
                            <select name="changed">
                                <option value="1">Киев</option>
                                <option value="2">Одесса</option>
                            </select>
                        </li>
                        <li>
                            <div>
                                <picture>
                                    <img src={heart} alt="heart" />
                                </picture>
                                <span>2</span>
                            </div>
                            <span>Закладки</span>
                        </li>
                        <li>
                            <picture>
                                <img src={lorry} alt="lorry" />
                            </picture>
                            <span>Доставка и оплата</span>
                        </li>
                        <li>
                            <picture>
                                <img src={phone} alt="phone" />
                            </picture>
                            <span>Контакты</span>
                        </li>
                    </ul>
                    <ul>
                        <li>
                            <picture>
                                <img src={log_in} alt="log in" />
                            </picture>
                            <button>Вход</button>
                        </li>
                        <li>
                            <button>Регистрация</button>
                        </li>
                    </ul>
                </div>
            </div> */}
            <HeaderContent/>
        </header>
    );
}

export default Header;