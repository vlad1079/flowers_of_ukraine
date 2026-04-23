
import getImage from '../../../utils/getImage';


const MainMapContactContent = () => {
    return (
        <div className="main_map_contact_content">
            <picture>
                <img src={getImage("header/header_content/logo.svg")} alt="logo" />
            </picture>
            <div>
                <div>
                    <picture>
                        <img src={getImage("main/map_contact/phone.svg")} alt="phone" />
                    </picture>
                    <span>Телефон:</span>
                </div>
                <a href="tel:++380638293030">+38 (063) 829 30 30</a>
                <a href="tel:++380678293030">+38 (067) 829 30 30</a>
            </div>
            <div>
                <div>
                    <img src={getImage("main/map_contact/skype.svg")} alt="skype" />
                    <span>Skype</span>
                </div>
                <a href="http://Flowers-Ukraine">Flowers-Ukraine</a>
            </div>
            <div>
                <div>
                    <picture>
                        <img src={getImage("main/map_contact/email.svg")} alt="mail" />
                    </picture>
                    <span>Почта</span>
                </div>
                <a href="mailto:flowers.ukraine2014@gmail.com">flowers.ukraine2014@gmail.com</a>
            </div>
            <div>
                <a href="https://www.instagram.com/"><picture><img src={getImage("main/map_contact/inst.svg")} alt="inst" /></picture></a>
                <a href="https://www.skype.com/"><picture><img src={getImage("main/map_contact/skype.svg")} alt="skype" /></picture></a>
                <a href="https://www.facebook.com/"><picture><img src={getImage("main/map_contact/facebook.svg")} alt="facebook" /></picture></a>
            </div>
        </div>
    );
}

export default MainMapContactContent;
