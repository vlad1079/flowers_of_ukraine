import { useContext } from "react";
import ArrayForum from "./ArrayForum";
import ForumCard from "./ForumCard";


const ForumBlocks = () => {
    const ArrForum = useContext(ArrayForum);
    return (
        <ArrayForum.Provider value={ArrForum}>
            <div className="main_forum_blocks">
                {ArrForum.map((forum) => (
                    <ForumCard key={forum.id} forum={forum}></ForumCard>
                ))}
            </div>
        </ArrayForum.Provider>
    );
}

export default ForumBlocks;