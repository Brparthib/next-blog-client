import BlogDetailsCard from "@/components/modules/Blogs/BlogDetailsCard";
import { getBlogById } from "@/services/PostServices";
import { IPost } from "@/types";

export async function generateStaticParams() {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_API}/post`);
  const { data: blogs } = await res.json();

  return blogs.slice(0, 2).map((blog: IPost) => ({
    blogId: String(blog.id),
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ blogId: string }>;
}) {
  const { blogId } = await params;

  const blog = await getBlogById(blogId);

  return {
    title: blog?.title,
  };
}

export default async function BlogDetailsPage({
  params,
}: {
  params: Promise<{ blogId: string }>;
}) {
  const { blogId } = await params;

  const { data: blog } = await getBlogById(blogId);

  return (
    <div>
      <BlogDetailsCard blog={blog} />
    </div>
  );
}
