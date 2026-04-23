
import getImage from '../../../../../utils/getImage';


const MainStockTopArrow = (props) => {
    const { arrow } = props;
    return (
        <picture>
            <img src={getImage("main/stock/" + arrow.image)} alt="arrow" />
        </picture>
    );
}

export default MainStockTopArrow;
