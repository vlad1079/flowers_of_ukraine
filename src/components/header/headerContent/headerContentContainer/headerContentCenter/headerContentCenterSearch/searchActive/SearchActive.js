import { useContext } from "react";
import ArraySearchActive from "./ArraySearchActive";
import SearchActiveVal from "./SearchActiveVal";

const SearchActive = () => {
    const ArraySearch = useContext(ArraySearchActive);
    return (
        <ArraySearchActive.Provider value={ArraySearch}>
            {ArraySearch.map((val) => (
                <SearchActiveVal key={val.id} val={val}></SearchActiveVal>
            ))}
        </ArraySearchActive.Provider>
    );
}

export default SearchActive;