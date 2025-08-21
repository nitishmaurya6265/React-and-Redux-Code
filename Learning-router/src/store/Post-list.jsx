import { createContext, useReducer } from "react";

export const Postlist = createContext({
  postlist: [],
  addpost: () => {},
  addposts: () => {},
  deletepost: () => {},
});

const postlistreducer = (currval, action) => {
  let newpost = currval;
  if (action.type === "DELETE") {
    newpost = currval.filter((post) => post.id !== action.payload.postid);
  } else if (action.type === "ADD") {
    newpost = [
      
      action.payload
      ,
      ...currval,
    ];
  }
   else if (action.type === "ADD-POSTS") {
    newpost = action.payload.posts;
  }

  return newpost;
};

const PostlistProvider = ({ children }) => {
  const [postlist, dispatchlist] = useReducer(postlistreducer, []);

  const addpost = (useid, titlename, noreaction, body, tags) => {
    dispatchlist({
      type: "ADD",
      payload: {
        title: titlename,
        id: Date.now(),
        body: body,
        userid: useid,
        reaction: noreaction,
        tags: [tags],
      },
    });
  };

  const addposts = (posts) => {
    dispatchlist({
      type: "ADD-POSTS",
      payload: {
        posts,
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
    <Postlist.Provider value={{ postlist, deletepost, addpost, addposts }}>
      {children}
    </Postlist.Provider>
  );
};

// const d = [
//   {
//     title: "mumnai",
//     body: "i am hoing to",
//     id: Date.now(),
//     userid: 1,
//     reaction: "4",
//     tags: ["mumbai", "enjoy", "happy"],
//   },
// ];

export default PostlistProvider;
