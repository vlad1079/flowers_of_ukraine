import { useContext } from "react";
import ArrayGift from "./ArrayGift";
import MainGiftCard from "./MainGiftCard";


const MainGiftBlocks = () => {
    const ArrGift = useContext(ArrayGift);
    return (
        <ArrayGift.Provider value={ArrGift}>
            <div className="main_gift_blocks">
                {ArrGift.map((gift) => (
                    <MainGiftCard key={gift.id} gift={gift}></MainGiftCard>
                ))}
            </div>
        </ArrayGift.Provider>
    );
}

export default MainGiftBlocks;