

const MainPhotoReportBlocksItem = (props) => {
    const {photo} = props;
    return (
        <div>
            <img src={"./images/main/photo_report/" + photo.img} alt="photo report" />
            <h2>{photo.title}</h2>
            <p>{photo.cont}</p>
        </div>
    );
}

export default MainPhotoReportBlocksItem;