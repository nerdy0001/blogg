import React from "react";
import { useState } from "react";
import PostItem from "./PostItem";
import {DUMMY_POSTS}  from "../data.js";

const Posts = () => {
    const [posts, setPost] = useState(DUMMY_POSTS);
    return ( 
        <section className="posts">
            <div className="container posts_container">
                {posts.map(({id, blogImg, category, title, desc, authorID}) => (
                    <PostItem key={id} blogImg={blogImg} category={category}
                    title={title} description={desc} authorID={authorID}/>
                ))}
            </div>
        </section>
    );
}
 
export default Posts;