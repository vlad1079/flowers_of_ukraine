import { useContext } from "react";
import ArraySearchActive2 from "./ArraySearchActive2";
import SearchActiveVal2 from "./SearchActiveVal2";

const SearchActive2 = () => {
    const ArraySearch2 = useContext(ArraySearchActive2);
    return (
        <ArraySearchActive2.Provider value={ArraySearch2}>
            {ArraySearch2.map((val) => (
                <SearchActiveVal2 key={val.id} val={val}></SearchActiveVal2>
            ))}
        </ArraySearchActive2.Provider>
    );
}

export default SearchActive2;