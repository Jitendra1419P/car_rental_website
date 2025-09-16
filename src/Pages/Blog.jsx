import React from "react";
import blogdata from "../Blog.json";
import Header from "../Components/Header";

const Blog = () => {
  return (
    <>
      <Header hedar="Blog & News" span="Latest" title="News" />
      <div className="blog lg:px-[12%] px-[8%] py-[50px] lg:py-[90px]">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {blogdata.map((blog) => (
            <div key={blog.id} className="blog-item bg-[#1r1f22] group">
              <div className="blog-image overflow-hidden">
                <img
                  src={blog.image}
                  alt={blog.title}
                  className="group-hover:scale-110 transition-all duration-300 w-full h-[250px] object-cover"
                />
              </div>
              <div className="blog-content p-5 py-8">
                <div className="ate bg-red-600 w-fit px-4 py-0.5 text-md text-white font-bricolage rounded-md mb-3">
                  {blog.date}
                </div>
                <h4 className="text-lg lg:text-2xl font-bricolage text-white font-semibold uppercase">
                  {blog.name}
                </h4>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Blog;
