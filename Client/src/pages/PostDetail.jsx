import React from "react";
import {Link} from "react-router-dom";
import Thumbnail from "../Blog-Images/blog22.jpg";
import PostAuthor from "../components/PostAuthor";

const PostDetail = () => {
    return ( 
        <section className="post-detail">
            <div className="container post-detail_container">
                <div className="post-detail_header">
                    <PostAuthor/>
                   <div className="post-detail_buttons">
                   <Link to={`/posts/253764/edit`} className="btn sm primary">
                        Edit
                    </Link>
                    <Link to={`/posts/253764/delete`} className="btn sm danger">
                        Delete
                    </Link>
                   </div>
                </div>
            </div>
            <h1>This is the Post Title</h1>
            <div className="post-detail_thumbnail">
                <img src={Thumbnail} alt="" />
            </div>
            <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Totam, magni odit? Ea eos corrupti quia vero. Asperiores nesciunt eius sint ipsa, voluptatibus excepturi incidunt sunt fugiat rem suscipit error minima, reprehenderit sapiente quas eveniet? Facilis voluptatum laudantium corrupti unde aspernatur.</p>
            <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Rem optio excepturi, sunt obcaecati consectetur explicabo voluptate adipisci commodi quaerat, iste qui molestiae placeat eaque alias, ipsam natus ipsa aut libero eveniet dolore labore nemo sapiente. Nobis quibusdam voluptate maiores rem veniam voluptatibus id illo in nemo deserunt tenetur architecto, sit explicabo amet ad, libero quam. Voluptate, repudiandae! Aliquam soluta vero dicta provident in autem est quibusdam sunt magnam, nemo dolor rerum eum porro quas, explicabo optio nobis iusto? Repellat natus ad commodi, odit ut labore accusantium necessitatibus omnis libero mollitia voluptates dignissimos sed deleniti fuga tempore! Quas eaque explicabo aut!</p>
        </section>
    );
}
 
export default PostDetail;