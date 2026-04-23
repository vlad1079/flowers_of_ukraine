
import getImage from '../../../utils/getImage';


const MainDiscount2 = (props) => {
    const { discount } = props;
    return (
        <div className={"main_discount" + discount.class}>
            <picture>
                <img src={getImage("main/discount_present/" + discount.image)} alt="present" />
            </picture>
            <span>{discount.span}</span>
        </div>
    );
}

export default MainDiscount2;
