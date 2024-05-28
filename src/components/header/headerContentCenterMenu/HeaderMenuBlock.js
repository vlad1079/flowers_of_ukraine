import { useContext } from "react";
import ArrayHeaderContentCenterMenu from "./ArrayHeaderContentCenterMenu"
import HeaderMenuItem from "./HeaderMenuItem"


const HeaderMenuBlock = () => {
    const ArrayHeaderMenu = useContext(ArrayHeaderContentCenterMenu);
    return (
        <ArrayHeaderContentCenterMenu.Provider value={ArrayHeaderMenu}>
            
            <div className="header_content_center_menu">
                <ul>
                    {ArrayHeaderMenu.map((product) => (
                        <HeaderMenuItem key={product.id} product={product}></HeaderMenuItem>
                    ))}
                </ul>
            </div>
        </ArrayHeaderContentCenterMenu.Provider>
    );
}

export default HeaderMenuBlock;