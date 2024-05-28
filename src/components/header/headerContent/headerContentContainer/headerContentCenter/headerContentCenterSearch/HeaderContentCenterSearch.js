import SearchActive from "./searchActive/SearchActive";
import SearchActive2 from "./searchActive2/SearchActive2";



const HeaderContentCenterSearch = () => {
    return (
        <div className="header_content_center_search">
            <input type="search" placeholder="Поиск по категориям" list="search_active" name="search_active" />
            <SearchActive/>
            <input type="search" id="search_active2" placeholder="Поиск по товарам" />
            <SearchActive2/>
        </div>
    );
}

export default HeaderContentCenterSearch;