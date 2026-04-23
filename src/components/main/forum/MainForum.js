import getImage from '../../../utils/getImage';

import ForumBlocks from "./ForumBlocks";


const MainForum = () => {
    return (
        <section className="main_forum">
            <div className="main_forum_top">
                <h2>Форум</h2>
                <div className="main_forum_top_new">
                    <a href="#/">
                        <span>Все новости</span>
                        <picture>
                            <img src={getImage("main/forum/forum_arrow.svg")} alt="arrow" />
                        </picture>
                    </a>
                </div>
            </div>
            <ForumBlocks/>
        </section>
    );
}

export default MainForum;
