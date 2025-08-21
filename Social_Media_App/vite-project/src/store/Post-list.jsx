import React, { createContext, useReducer } from "react";

export const Postlist = createContext({
  postlist: [],
  addpost: () => {},
  deletepost: () => {},
});

const postlistreducer = (currval, action) => {
  let newpost = currval;
  if (action.type === "DELETE") {
    newpost = currval.filter((post) => post.id !== action.payload.postid);
  } else if (action.type === "ADD") {
    newpost = [
      {
        title: action.payload.title,
        body: action.payload.body,
        userid: action.payload.userid,
        reaction: action.payload.reaction,
        tags: action.payload.tags,
        id: Date.now(), // Generate a unique ID
      },
      ...currval,
    ];
  }
  return newpost;
};

const PostlistProvider = ({ children }) => {
  const [postlist, dispatchlist] = useReducer(postlistreducer, []);

  const addpost = (userid, title, body, reaction, tags) => {
    dispatchlist({
      type: "ADD",
      payload: {
        title: title,
        body: body,
        id:Date.now(),
        userid: userid,
        reaction: reaction,
        tags: [tags],
      },
    });
  };

  const deletepost = (postid) => {
    dispatchlist({
      type: "DELETE",
      payload: {
        postid,
      },
    });
  };

  return (
    <Postlist.Provider value={{ postlist, deletepost, addpost }}>
      {children}
    </Postlist.Provider>
  );
};

export default PostlistProvider;
