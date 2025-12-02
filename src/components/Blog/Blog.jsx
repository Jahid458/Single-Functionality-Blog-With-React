import React from 'react';
import { FaBookmark } from "react-icons/fa";


export const Blog = ({blog,handleBookMark,handlemarkRead}) => {
    
  return (
    <div className='m-2'>

        <div className="card bg-base-100 w-96 shadow-sm">
  <figure className="px-10 pt-10">
    <img
      src={blog.cover}
      alt="Shoes"
      className="rounded-xl" />
  </figure>
  <div className="card-body items-center text-center">
    <div className="author flex justify-around gap-7 items-center">
        <h3>{blog.author}</h3>
        <img className='w-12' src={blog.author_img}alt="" />
        <button onClick={() =>handleBookMark(blog)}><FaBookmark size={25}/></button>
    </div>
    <h2 className="card-title">{blog.title}</h2>
    <p>A card component has a figure, a body part, and inside body there are title and actions parts</p>
     <div className="flex gap-7">
         {
    blog.hashtags.map((has)=><p key={has} >{has}</p>)
   }
     </div>
    <div className="card-actions">
      <button onClick={() => handlemarkRead(blog.reading_time,blog.id)} className="btn btn-primary">Mark as read</button>
    </div>
  </div>
</div>
    </div>
  )
}
