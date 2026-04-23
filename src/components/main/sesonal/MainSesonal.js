import getImage from '../../../utils/getImage';

import MainSesonalBlocks from "./MainSesonalBlocks";


const MainSesonal = () => {
    return (
        <section className="main_sesonal">
            <div className="main_sesonal_top">
                <h2>Сезонные</h2>
                <div className="main_sesonal_arrow">
                    <picture>
                        <img src={getImage("main/stock/arrowL.svg")} alt="arrow" />
                    </picture>
                    <picture>
                        <img src={getImage("main/stock/arrowR.svg")} alt="arrow" />
                    </picture>
                </div>
            </div>
            <MainSesonalBlocks/>
        </section>
    );
}

export default MainSesonal;
