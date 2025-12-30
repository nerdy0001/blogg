import React from "react";
import avatar from "../Blog-Images/avatar1.jpg";
import {Link} from "react-router-dom";

const PostAuthor = () => {
    return ( 
        <Link to={`posts/users/4285u2u`} className="post_author">
           <div className="post_author-avatar">
               <img src={avatar} alt="avatar" />
           </div>
           <div className="post_author-details">
               <h5>By: V3NOM</h5>
               <small>Just Now</small>
           </div>
        </Link>
    );
}
 
export default PostAuthor;