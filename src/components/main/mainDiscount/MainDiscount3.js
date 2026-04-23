
import getImage from '../../../utils/getImage';


const MainDiscount3 = (props) => {
    const { discount } = props;
    return (
        <div className="main_discount6">
            <picture className="main_discount7"><img src={getImage("main/discount_present/" + discount.image)} alt="present" />
            </picture>
            <picture className="main_discount8"><img src={getImage("main/discount_present/" + discount.image2)} alt="present" />
            </picture>
            <span>{discount.span}</span>
        </div>
    );
}

export default MainDiscount3;
