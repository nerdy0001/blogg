import React, {useState} from "react";
import { DUMMY_POSTS } from "../data";
import PostItem from "../components/PostItem";

const AuthorPosts = () => {
    const [posts, setPosts] = useState(DUMMY_POSTS);

    return ( 
        <section className="author-posts">
            {posts.length > 0 ? (
                <div className="container posts_container">
                    {posts.map(({id, blogImg, category, title, desc, authorID}) => (
                        <PostItem key={id} blogImg={blogImg} postID={id} category={category}
                        title={title} description={desc} authorID={authorID}/>
                    ))}
                </div>
            )  : (<h2 className="center">No Post Found</h2>)}
        </section>
    );
}
 
export default AuthorPosts;