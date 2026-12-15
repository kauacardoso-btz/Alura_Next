import { CardPost } from "./components/CardPost/CardPost";
import logger from "./logger";
import styles from './page.module.css'

async function getAllPosts() {
  "use cache"

  const response = await fetch('http://localhost:3042/posts')

  if (!response.ok) {
    logger.error('Ocorreu um erro!')
    return {}
  }

  logger.info('Posts obtidos com sucesso!')
  return response.json()
}

export default async function Home() {
  const posts = await getAllPosts()

  return (
    <main className={styles.grid}>
      {posts.map(post => <CardPost post={post} key={post.id}/>)}
    </main>
  );
}
