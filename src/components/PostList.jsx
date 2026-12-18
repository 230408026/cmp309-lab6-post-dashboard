import Post from './Post.jsx';

export default function PostList({ posts }) {
  return (
    <div className="post-grid">
      {posts.map((item) => (
        <Post key={item.id} title={item.title} body={item.body} />
      ))}
    </div>
  );
}
