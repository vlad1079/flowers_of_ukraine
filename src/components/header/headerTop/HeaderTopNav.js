import { useContext } from "react";
import ArrayTop from "./ArrayTop";
import HeaderTopMenu1 from "./HeaerTopMenu1";
import HeaderTopMenu2 from "./HeaderTopMenu2";
import HeaderTopMenu3 from "./HeaderTopMenu3";
import HeaderTopMenu4 from "./HeaderTopMenu4";
import HeaderTopMenu5 from "./HeaderTopMenu5";


const HeaderTopNav = () => {
    const ArrTop = useContext(ArrayTop);
    return (
        <ArrayTop.Provider value={ArrTop}>
            <ul>
                {ArrTop.map((top) => {
                    if (top.id === 1 || top.id === 2 || top.id === 3) {
                        return <HeaderTopMenu1 key={top.id} top={top} />;
                    }
                    if (top.id === 4) {
                        return <HeaderTopMenu2 key={top.id} top={top} />;
                    }
                    if (top.id === 5 || top.id === 6) {
                        return <HeaderTopMenu3 key={top.id} top={top} />;
                    }
                    return null;
                })}
            </ul>
            <ul>
                {ArrTop.map((top) => {
                    if (top.id === 7) {
                        return <HeaderTopMenu5 key={top.id} top={top} />;
                    }
                    if (top.id === 8) {
                        return <HeaderTopMenu4 key={top.id} top={top} />;
                    }
                    return null;
                })}
            </ul>
        </ArrayTop.Provider>
    );
}

export default HeaderTopNav;
