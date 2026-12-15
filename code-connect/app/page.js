import Link from "next/link";
import { CardPost } from "./components/CardPost/CardPost";
import logger from "./logger";
import styles from './page.module.css'
import { Suspense } from "react";

async function getAllPosts(page) {
  "use cache"

  const response = await fetch(`http://localhost:3042/posts?_page=${page}&_per_page=6`)

  if (!response.ok) {
    logger.error('Ocorreu um erro!')
    return {}
  }

  logger.info('Posts obtidos com sucesso!')
  return response.json()
}

export default function Home({ searchParams }) {
  return (
    <Suspense fallback={<p>Carregando posts...</p>}>
      <PostList searchParams={searchParams} />
    </Suspense>
  );
}

async function PostList({ searchParams }) {
  const { page = "1" } = await searchParams;
  const { data: posts, prev, next } = await getAllPosts(page);

  return (
    <main className={styles.grid}>
      {posts.map((post) => (
        <CardPost post={post} key={post.id} />
      ))}
      <div className={styles.links}>
        {prev && <Link href={`/?page=${prev}`}>Página anterior</Link>}
        {next && <Link href={`/?page=${next}`}>Próxima página</Link>}
      </div>
    </main>
  );
}
