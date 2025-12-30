import React, { useState } from "react";
import {Link} from 'react-router-dom';
import Avatar1 from "../Blog-Images/avatar3.jpg";
import Avatar2 from "../Blog-Images/avatar1.jpg";
import Avatar3 from "../Blog-Images/avatar2.jpg";
import Avatar4 from "../Blog-Images/avatar5.jpg";
import Avatar5 from "../Blog-Images/avatar4.jpg";
import Avatar6 from "../Blog-Images/avatar6.jpg";

const authorsData = [
    {id: 1, avatar: Avatar1, name: "Lucky", post: 3},
    {id: 2, avatar: Avatar2, name: "Victoria", post: 5},
    {id: 3, avatar: Avatar3, name: "Wendy", post: 2},
    {id: 4, avatar: Avatar4, name: "Divine", post: 9},
    {id: 5, avatar: Avatar5, name: "Abubakar", post: 7},
    {id: 6, avatar: Avatar6, name: "Michelle", post: 12},

]
const Authors = () => {
    const [authors, setAuthors] = useState(authorsData);
    return ( 
        <section className="authors">
            {authors.length > 0 ? (
                <div className="container authors_container">
                    {
                        authors.map(({id, avatar, name, post}) => {
                            return (
                                <Link to={`/post/users/${id}`} key={id} className="author">
                                    <div className="author_avatar">
                                        <img src={avatar} alt={`Image of ${name}`} />
                                    </div>
                                    <div className="author_info">
                                        <h4>{name}</h4>
                                        <p>{post}</p>
                                    </div>
                                </Link>
                            )
                        })
                    }
                </div>
            ) : (
                <h2 className="center">No users/authors found</h2>
            ) }
        </section>
    );
}
 
export default Authors;