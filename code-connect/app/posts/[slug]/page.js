import { Suspense } from "react";
import logger from "../../logger";
import { remark } from 'remark';
import html from 'remark-html';
import styles from './page.module.css'
import { CardPost } from "@/app/components/CardPost/CardPost";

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

  const post = data[0] ?? null;

  if (post != null) {
    const processedContent = await remark()
      .use(html)
      .process(post.markdown);
    var contentHtml = processedContent.toString();
  }

  post.markdown = contentHtml

  return post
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

  return (
    <>
      <CardPost post={post} highlight />
      <h3 className={styles.subtitle}>{post.title}</h3>
      <div className={styles.code}>
        <div dangerouslySetInnerHTML={{ __html: post.markdown }} />
      </div>
    </>
  );
}
