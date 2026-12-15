import { Suspense } from "react";
import logger from "../../logger";

async function getPostBySlug(slug) {
  "use cache";

  const url = `http://localhost:3042/posts?slug=${encodeURIComponent(slug)}`;
  const response = await fetch(url);

  if (!response.ok) {
    logger.error("Ocorreu um erro!");
    return null;
  }

  logger.info("Post obtido com sucesso!");
  const data = await response.json();

  return data[0] ?? null;
}

export default function PagePost({ params }) {
  return (
    <Suspense fallback={<p>Carregando post...</p>}>
      <PostContent params={params} />
    </Suspense>
  );
}

async function PostContent({ params }) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    return <h1 style={{ color: "white" }}>Post não encontrado</h1>;
  }

  return <h1 style={{ color: "white" }}>{post.title}</h1>;
}
