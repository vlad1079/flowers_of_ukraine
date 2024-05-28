import { useContext } from "react";
import ArrayCard from "./ArrayCard";
import FooterBottomPicture from "./FooterBottomPicture";


const FooterBottomBlocks = () => {
    const ArrCard = useContext(ArrayCard);
    return (
        <ArrayCard.Provider value={ArrCard}>
            <div>
                <h4>Способы оплаты:</h4>
                {ArrCard.map((card) => (
                    <FooterBottomPicture key={card.id} card={card}/>
                ))}
            </div>
        </ArrayCard.Provider>
    );
}

export default FooterBottomBlocks;