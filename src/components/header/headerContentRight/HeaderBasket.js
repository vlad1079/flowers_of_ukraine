import { useContext } from "react";
import ArrayHeaderBasket from "./ArrayHeaderBasket";
import HeaderBasketLinks from "./HeaderBasketLinks";


const HeaderBasket = () => {
    const HBasket = useContext(ArrayHeaderBasket);
    return (
        <ArrayHeaderBasket.Provider value={ArrayHeaderBasket}>
                {HBasket.map((link) =>(
                    <HeaderBasketLinks key={link.id} link={link}></HeaderBasketLinks>
                ))}
        </ArrayHeaderBasket.Provider>
    );
}

export default HeaderBasket;