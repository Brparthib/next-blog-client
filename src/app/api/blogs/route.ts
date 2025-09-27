import { NextResponse } from "next/server";

export const blogs = [
  {
    id: 1,
    title: "Getting Started with Next.js",
    content:
      "Next.js introduces new features for building fast and scalable web applications. Learn how to set up your first project and explore its App Router.",
    thumbnail: "https://picsum.photos/seed/nextjs-article/1200/800",
    isFeatured: true,
    tags: ["Next.js", "React", "Web Development"],
    authorId: 1,
  },
  {
    id: 2,
    title: "Mastering React Hooks",
    content:
      "Hooks simplify state and lifecycle management in React apps. This guide covers useState, useEffect, and custom hooks with real examples.",
    thumbnail: "https://picsum.photos/seed/react-hooks/1200/800",
    isFeatured: false,
    tags: ["React", "JavaScript", "Frontend"],
    authorId: 2,
  },
  {
    id: 3,
    title: "Node.js for Beginners",
    content:
      "Node.js allows JavaScript to run on the server. Learn the basics of setting up a server, handling routes, and connecting with databases.",
    thumbnail: "https://picsum.photos/seed/nodejs-beginners/1200/800",
    isFeatured: false,
    tags: ["Node.js", "Backend", "JavaScript"],
    authorId: 3,
  },
  {
    id: 4,
    title: "Understanding MongoDB",
    content:
      "MongoDB is a NoSQL database that stores data in JSON-like documents. Explore CRUD operations, indexing, and schema design.",
    thumbnail: "https://picsum.photos/seed/mongodb-guide/1200/800",
    isFeatured: true,
    tags: ["MongoDB", "Database", "NoSQL"],
    authorId: 4,
  },
  {
    id: 5,
    title: "Deploying Apps with Vercel",
    content:
      "Vercel makes deployment seamless for frontend frameworks. Learn how to connect your GitHub repo and deploy a Next.js project in minutes.",
    thumbnail: "https://picsum.photos/seed/vercel-deploy/1200/800",
    isFeatured: false,
    tags: ["Vercel", "Deployment", "Next.js"],
    authorId: 5,
  },
];

export const GET = async () => {
  return Response.json(blogs);
};

export const POST = async (req: Request) => {
  const blog = await req.json();
  const newBlog = {
    ...blog,
    id: blogs.length + 1,
  };
  blogs.push(newBlog);

  return new NextResponse(JSON.stringify(newBlog), {
    status: 201,
    headers: {
        "Content-Type": "application/json"
    }
  });
};
