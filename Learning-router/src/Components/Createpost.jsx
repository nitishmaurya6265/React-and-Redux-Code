import React, { useContext, useRef } from "react";
import { Postlist } from "../store/Post-list";


export default function Createpost() {
  const { addpost } = useContext(Postlist);
  const userid = useRef("");
  const title = useRef("");
  const reaction = useRef("");
  const content = useRef("");
  const tag = useRef("");
  

  const addnewpost = (event) => {
    event.preventDefault();;
    const useid = userid.current.value;
    const titlename = title.current.value;
    const noreaction = reaction.current.value;
    const body = content.current.value;
    const tags = tag.current.value;
    addpost(useid, titlename, noreaction, body, tags);
    userid.current.value = "";
    title.current.value = "";
    reaction.current.value = "";
    content.current.value = "";
    tag.current.value = "";
  
  };

  return (
    <div className="postfield">
      <form>
        <div className="mb-3">
          <label htmlFor="userid" className="form-label">
            UserId
          </label>
          <input
            type="text"
            ref={userid}
            placeholder="Enter your user id"
            className="form-control"
            id="userid"
          />
        </div>

        <div className="mb-3 ">
          <label htmlFor="title" className="form-label">
            Title
          </label>
          <input
            type="text"
            ref={title}
            className="form-control"
            id="title"
            placeholder="Write your title"
          />
        </div>

        <div className="mb-3">
          <label htmlFor="reaction" className="form-label">
            Reaction
          </label>
          <input
            type="text"
            ref={reaction}
            placeholder="Enter the number of reaction"
            className="form-control"
            id="reaction"
          />
        </div>
        <div className="mb-3">
          <label htmlFor="body" className="form-label">
            Content
          </label>
          <input
            type="text"
            ref={content}
            placeholder="Write your Post here"
            className="form-control"
            id="body"
          />
        </div>

        <div className="mb-3">
          <label htmlFor="tag" className="form-label">
            Tag
          </label>
          <input
            type="text"
            ref={tag}
            placeholder="Write Tags"
            className="form-control"
            id="tag"
          />
        </div>

        <button
          type="submit"
          className="btn btn-primary post"
          onClick={addnewpost}
        >
          Post
        </button>
      </form>
    </div>
  );
}
