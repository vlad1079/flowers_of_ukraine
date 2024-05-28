import MainStockBlocks from "./mainStockBlocks/MainStockBlocks";
import MainStockTop from "./mainStockTop/MainStockTop";


const MainStock = () => {
    return (
        <section className="main_stock">
            <MainStockTop/>
            <MainStockBlocks/>
        </section>
    );
}

export default MainStock;