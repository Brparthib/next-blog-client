import BlogCard from "@/components/modules/Blogs/BlogCard";
import { IPost } from "@/types";

export const metadata = {
  title: "All Blogs | Next Blog",
};



export default async function AllBlogsPage() {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_API}/post`, {
    cache: "no-store",
  });
  const { data: blogs } = await res.json();

  return (
    <div className="mt-32">
      <h2 className="text-center mb-10 text-4xl">All Blog Posts</h2>
      <div className="grid grid-cols-3 gap-8 p-10">
        {blogs.map((blog: IPost) => (
          <BlogCard key={blog?.id} post={blog} />
        ))}
      </div>
    </div>
  );
}
