import { useContext } from "react";
import ArrayMainStockCard from "./mainStockCard/ArrayMainStockCard";
import MainStockCard from "./mainStockCard/MainStockCard";


const MainStockBlocks = () => {
    const ArrayStockCard = useContext(ArrayMainStockCard);
    return (
        <ArrayMainStockCard.Provider value={ArrayStockCard}>
            <div className="main_stock_blocks">
            {ArrayStockCard.map((stock) => (
                <MainStockCard key={stock.id} stock={stock}></MainStockCard>
            ))}
            </div>
        </ArrayMainStockCard.Provider>
    );
}

export default MainStockBlocks;