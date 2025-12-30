import React from "react";
import {Link} from 'react-router-dom';
import PostAuthor from "./PostAuthor";

const PostItem = ({postID, blogImg, category, title, description}) => {
    const shortDesc = description.length > 140 ? description.substr(0, 140) + "..."
    : description
    const shorttitle = title.length > 30 ? title.substr(0, 30) + "..."
    :title
    return ( 
        <article className="post">
            <div className="post_thumbnail">
                <img src={blogImg} alt={title} />
            </div>
            <div className="post_content">
                <Link to={`/posts/${postID}`}>
                    <h3>{shorttitle}</h3>
                </Link>
                <p>{shortDesc}</p>
                <div className="post_footer">
                    <PostAuthor />
                    <Link to={`/posts/Categories/${category}`} className="btn category">
                       {category} 
                    </Link>
                </div>
            </div>
        </article>
    );
}
 
export default PostItem;