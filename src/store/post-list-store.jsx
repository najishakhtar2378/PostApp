// 10:28 hours to start 
import { createContext, useReducer } from "react";
  export const PostList = createContext({
     postList: [],
     addPost: () => {},
     deletePost: () => {},
   });
   const postListReducer=(currPostList,action)=>{
    let newPostList=currPostList;
    if(action.type==="DELETE_POST"){
      newPostList=currPostList.filter(
        (post)=>post.id !==action.payload.postId
      );
      
    }else if(action.type==="ADD_POST"){
      newPostList=[action.payload,...currPostList];
    }
    return newPostList;
   }
   const PostListProvider=({children})=>{
    
        const [postList,dispatchPostList]=useReducer(postListReducer,DEFAULT_POST_LIST);
          const addPost = (UserId, PostTitle, PostBody, Reactions, tags) => {
          dispatchPostList({
            type:'ADD_POST',
            payload:{
              id:Date.now,
              title:PostTitle,
              body:PostBody,
              reactions: Reactions,
              userId:UserId,
              tags: tags
            }

          })
          };
          const deletePost = (postId) => {
           dispatchPostList({
            type: "DELETE_POST",
            payload:{
              postId,
            },
           });
          };
      
    return(
      <PostList.Provider value={{postList, addPost, deletePost}}>{children}</PostList.Provider>
    );

   };
   const DEFAULT_POST_LIST = [
     {
       id: "1",
       title: "Going to mumbai",
       body: "Hii freind i am going to mumbai ,in my summer vacation,hope to enjoy lot .peace out",
       reactions: 2,
       userId: "User-9",
       tags: ["vacation", "Mumbai", "Enjoye"],
     },
     {
       id: "2",
       title: "paas ho gye bhai",
       body: "finally 4 sal baad b Tech pass ho gye bhai you believe me ",
       reactions: 15,
       userId: "User-12",
       tags: ["Graduating ", "Unbelievale"],
     },
   ]
   export default PostListProvider;