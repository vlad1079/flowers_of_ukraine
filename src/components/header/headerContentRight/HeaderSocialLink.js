import { useContext } from "react";
import ArrayHeaderContentRight from "./ArrayHeaderContentRight";
import HeaderSocialLinks from "./HeaderSocialLinks";


const HeaderSociallink = () => {
    const ArraySocLink = useContext(ArrayHeaderContentRight);
    return (
        <ArrayHeaderContentRight.Provider value={ArraySocLink}>
        <ul>
            {ArraySocLink.map((link) => (
                <HeaderSocialLinks key={link.id} link={link}></HeaderSocialLinks>
            ))}
        </ul>
        </ArrayHeaderContentRight.Provider>
    );
}

export default HeaderSociallink;