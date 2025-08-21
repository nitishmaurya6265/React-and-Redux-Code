import React, { useContext } from "react";
import { FaDeleteLeft } from "react-icons/fa6";
import { Postlist } from "../store/Post-list";
export default function Post({ post }) {
  const { deletepost } = useContext(Postlist);
  return (
    <div>
      <div className="card postcont" style={{ width: "18rem" }}>
        <div className="card-body">
          <h5 className="card-title">{post.title}</h5>
          <span
            className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
            onClick={() => deletepost(post.id)}
          >
            {<FaDeleteLeft />}
          </span>
          <p className="card-text">{post.body}</p>
          {post.tags.map((p) => (
            <span className="badge text-bg-secondary tag" key={p}>
              {p}
            </span>
          ))}
          <div className="alert alert-success " role="alert">
            <span>This Post has been reacted by {post.reaction} People</span>
          </div>
        </div>
      </div>
    </div>
  );
}
