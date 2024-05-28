import { useContext } from "react";
import ArraySesonal from "./ArraySesonal";
import MainSesonalCard from "./MainSesonalCard";


const MainSesonalBlocks = () => {
    const ArrSeson = useContext(ArraySesonal);
    return(
        <ArraySesonal.Provider value={ArrSeson}>
            <div className="main_sesonal_blocks">
                {ArrSeson.map((seson) => (
                    <MainSesonalCard key={seson.id} seson={seson}></MainSesonalCard>
                ))}
            </div>
        </ArraySesonal.Provider>
    );
}

export default MainSesonalBlocks;