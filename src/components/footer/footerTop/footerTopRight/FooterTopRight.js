import { useContext } from "react";
import ArrayFooterTopRight from "./ArrayFooterTopRight";
import FooterTopOne from "./FooterTopOne";
import FooterTopTwo from "./FooterTopTwo";


const FooterTopRight = () => {
    const ArrFooterTop = useContext(ArrayFooterTopRight);
    return (
        <ArrayFooterTopRight.Provider value={ArrFooterTop}>
            <div className="footer_top_right">
                {ArrFooterTop.map((menuF) => (
                    menuF.four
                        ? <FooterTopTwo key={menuF.id} menuF={menuF} />
                        : <FooterTopOne key={menuF.id} menuF={menuF} />
                ))}
            </div>
        </ArrayFooterTopRight.Provider>
    );
}

export default FooterTopRight;
