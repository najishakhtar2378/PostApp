import { useContext, useRef } from "react";
import { PostList } from "../store/post-list-store";

const CreatePost=()=>{
  const { addPost } = useContext(PostList);
 const UserIdElement= useRef()
 const PostTitleElement = useRef();
 const PostBodyElement = useRef();
 const ReactionsElement = useRef();
 const tagsElement= useRef();
 const handleOnSubmit=(event)=>{
  event.preventDefault();
  const UserId=UserIdElement.current.value
  const PostTitle =PostTitleElement.current.value
  const PostBody = PostBodyElement.current.value;
  const Reactions=ReactionsElement.current.value;
  const tags=tagsElement.current.value.split(" ")

   UserIdElement.current.value = " ";
   PostTitleElement.current.value = " ";
   PostBodyElement.current.value = " ";
   ReactionsElement.current.value = " ";
   tagsElement.current.value = " ";
  addPost(UserId,PostTitle,PostBody,Reactions,tags)
 };


  return (
    <form className="create-post" onSubmit={handleOnSubmit}>
      {/* userId */}
        <div className="mb-3">
        <label htmlFor="UserId" className="form-label">
          Enter your User Id
        </label>
        <input
          type="text"
          ref={UserIdElement}
          className="form-control"
          id="UserId"
          placeholder="your User Id"
        />
        </div>
        {/* title */}
      <div className="mb-3">
        <label htmlFor="title" className="form-label">
          Post Title
        </label>
        <input
          type="text"
          ref={PostTitleElement}
          className="form-control"
          id="title"
          placeholder="How are you fealing today"
        />
      </div>
      {/* body */}
      <div className="mb-3">
        <label htmlFor="Body" className="form-label">
          Post Content
        </label>
        <textarea
          type="text"
          ref={PostBodyElement}
          rows="4"
          className="form-control"
          id="Body"
          placeholder="Tell us more about it."
        />
      </div>
      {/* reactions */}
        <div className="mb-3">
        <label htmlFor="Reactions" className="form-label">
          Number of reactions
        </label>
        <input
          type="text"
          ref={ReactionsElement}
          className="form-control"
          id="Reactions"
          placeholder="How many people reacted to this post"
        />
        </div>
        {/* tags */}
         <div className="mb-3">
        <label htmlFor="tags" className="form-label">
          Enter your hashTag here
        </label>
        <input
          type="text"
          ref={tagsElement}
          className="form-control"
          id="tags"
          placeholder="please Enter tags using space "
        />
        </div>
      <button type="submit" className="btn btn-primary">
        Post
      </button>
    </form>
  );
}
export default CreatePost;