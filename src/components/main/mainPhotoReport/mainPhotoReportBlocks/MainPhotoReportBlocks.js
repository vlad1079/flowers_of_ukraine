import { useContext } from "react"
import MainPhotoReportBlocksItem from "./MainPhotoReportBlocksItem/MainPhotoReportBlocksItem";
import ArrayMainPhotoReport from "./MainPhotoReportBlocksItem/ArrayMainPhotoReport";


const MainPhotoReportBlocks = () => {
    const ArrayPhotoReport = useContext(ArrayMainPhotoReport);
    return (
        <ArrayMainPhotoReport.Provider value={ArrayPhotoReport}>
        <div className="main_photo_report_blocks" >
                {ArrayPhotoReport.map((photo) => (
                    <MainPhotoReportBlocksItem key={photo.id} photo={photo}></MainPhotoReportBlocksItem>
                ))}
        </div>
        </ArrayMainPhotoReport.Provider>
    );
}

export default MainPhotoReportBlocks;