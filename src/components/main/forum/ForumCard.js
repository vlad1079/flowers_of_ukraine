

const ForumCard = (props) => {
    const {forum} = props;
    return (
        <a href="#/" className="main_forum_blocks_card">
            <picture>
                <img src={"./images/main/forum/" + forum.image} alt="flower" />
            </picture>
            <h2>{forum.title}</h2>
            <p>{forum.cont}</p>
        </a>
    );
}

export default ForumCard;