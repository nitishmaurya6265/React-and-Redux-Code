import React, { useContext, useEffect, useState } from "react";
import Post from "./Post";
import Welcomemessage from "./Welcomemessage";
import { Postlist as list } from "../store/Post-list";
import Loadingmess from "./Loadingmess";
export default function Postlist() {
  const { postlist,  } = useContext(list);

 


  return (
    <div>

      {  postlist.length === 0 && <Welcomemessage  />}
      { postlist.map((post) => (
        <Post key={post.id} post={post} />
      ))}
    </div>
  );
}
