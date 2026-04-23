import { useContext } from "react";
import ArrayDiscount from "./ArrayDiscount";
import MainDiscount1 from "./MainDiscount1";
import MainDiscount2 from "./MainDiscount2";
import MainDiscount3 from "./MainDiscount3";


const MainDiscount = () => {
    const ArrDiscount = useContext(ArrayDiscount);
    return (
        <ArrayDiscount.Provider value={ArrDiscount}>
            <section className="main_discount">
                {ArrDiscount.map((discount) => {
                    if (discount.id === 1) {
                        return <MainDiscount1 key={discount.id} discount={discount} />;
                    }
                    if (discount.id === 2 || discount.id === 3 || discount.id === 4) {
                        return <MainDiscount2 key={discount.id} discount={discount} />;
                    }
                    if (discount.id === 5) {
                        return <MainDiscount3 key={discount.id} discount={discount} />;
                    }
                    return null;
                })}
            </section>
        </ArrayDiscount.Provider>
    );
}

export default MainDiscount;
