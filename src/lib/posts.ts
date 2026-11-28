import { getCollection } from 'astro:content';

export async function getPosts() {
  return (await getCollection('blog')).sort(
    (a, b) => b.data.created.valueOf() - a.data.created.valueOf()
  );
}

export function postPath(id: string) {
  return `/posts/${id.split('/').map(encodeURIComponent).join('/')}`;
}
