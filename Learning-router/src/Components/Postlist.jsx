import React, { useContext, useEffect, useState } from "react";
import Post from "./Post";
import Welcomemessage from "./Welcomemessage";
import { Postlist as list } from "../store/Post-list";
import Loadingmess from "./Loadingmess";
export default function Postlist() {
  const { postlist, addposts } = useContext(list);

  const [fetching,setfetching]=useState(false)

  useEffect(()=>{
    setfetching(true)
    fetch("https://dummyjson.com/posts")
      .then((res) => res.json())
      .then((data) => {
        addposts(data.posts);
        setfetching(false)
      });

  },[])


  return (
    <div>
      {fetching && <Loadingmess/>}
      { !fetching && postlist.length === 0 && <Welcomemessage  />}
      { postlist.map((post) => (
        <Post key={post.id} post={post} />
      ))}
    </div>
  );
}
