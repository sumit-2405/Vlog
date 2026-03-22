import { client } from "@/lib/sanity";

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  
  const { slug } = await params; // ✅ FIX 1

  const post = await client.fetch(
    `*[_type == "post" && slug.current == $slug][0]`,
    { slug } // ✅ FIX 2
  );

  if (!post) return <div>Post not found</div>;

  return (
    <main style={{ padding: "20px" }}>
      <h1>{post.title}</h1>
      <p>{post.body}</p>
    </main>
  );
}