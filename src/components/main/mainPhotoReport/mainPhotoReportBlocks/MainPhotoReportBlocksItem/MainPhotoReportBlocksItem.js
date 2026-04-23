
import getImage from '../../../../../utils/getImage';


const MainPhotoReportBlocksItem = (props) => {
    const { photo } = props;
    return (
        <div>
            <img src={getImage("main/photo_report/" + photo.img)} alt={photo.title} />
            <h2>{photo.title}</h2>
            <p>{photo.cont}</p>
        </div>
    );
}

export default MainPhotoReportBlocksItem;
