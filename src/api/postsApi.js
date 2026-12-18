const ENDPOINT = 'https://jsonplaceholder.typicode.com/posts';

export async function fetchPosts(signal) {
  const result = await fetch(ENDPOINT, { signal });

  if (!result.ok) {
    throw new Error(`Posts request failed with status ${result.status}`);
  }

  return result.json();
}
