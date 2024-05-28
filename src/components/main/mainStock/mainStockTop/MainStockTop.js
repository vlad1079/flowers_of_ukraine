import { useContext } from "react";
import ArrayMainStockArrow from "./mainStockTopArrow/ArrayMainStockArrow";
import MainStockTopArrow from "./mainStockTopArrow/MainStockTopArrow";


const MainStockTop = () => {
    const ArrayArrow = useContext(ArrayMainStockArrow);
    return (
        <ArrayMainStockArrow.Provider value={ArrayArrow}>
            <div className="main_stock_top">
                <h2>Акции</h2>
                <div className="main_stock_arrow">
                    {ArrayArrow.map((arrow) => (
                        <MainStockTopArrow key={arrow} arrow={arrow}></MainStockTopArrow>
                    ))}
                </div>
            </div>
        </ArrayMainStockArrow.Provider>
    );
}

export default MainStockTop;