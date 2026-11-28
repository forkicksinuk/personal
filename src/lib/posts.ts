import { getCollection } from 'astro:content';

export async function getPosts() {
  return (await getCollection('blog')).sort(
    (a, b) => b.data.created.valueOf() - a.data.created.valueOf() || a.id.localeCompare(b.id, 'zh-CN')
  );
}

export function postPath(id: string) {
  return `/posts/${id.split('/').map(encodeURIComponent).join('/')}`;
}
