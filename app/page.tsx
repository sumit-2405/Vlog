import { client } from "@/lib/sanity";
import Link from "next/link";

export default async function Home() {
  const posts = await client.fetch(`*[_type == "post"]{
    title,
    slug,
    body
  }`);

  return (
    <main style={{ padding: "20px" }}>
      <h1>Vlog Posts</h1>

    {posts.map((post: any, index: number) => (
    <div key={index}>
    <Link href={`/post/${post.slug.current}`}>
      <h2 style={{ cursor: "pointer", color: "cyan" }}>
        {post.title}
      </h2>
    </Link>
    <p>{post.body}</p>
  </div>
))}
    </main>
  );
}