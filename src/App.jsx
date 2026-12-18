import { useEffect, useReducer, useState } from 'react';
import { fetchPosts } from './api/postsApi.js';
import { initialState, postsReducer } from './reducer/postsReducer.js';
import FilterForm from './components/FilterForm.jsx';
import PostList from './components/PostList.jsx';

export default function App() {
  const [state, dispatch] = useReducer(postsReducer, initialState);
  const [search, setSearch] = useState('');

  useEffect(() => {
    const controller = new AbortController();
    let mounted = true;

    async function loadPosts() {
      dispatch({ type: 'FETCH_START' });
      try {
        const data = await fetchPosts(controller.signal);
        if (mounted) {
          dispatch({ type: 'FETCH_SUCCESS', payload: data });
        }
      } catch (error) {
        if (error.name === 'AbortError') {
          return;
        }
        if (mounted) {
          dispatch({
            type: 'FETCH_ERROR',
            payload: error.message || 'Unknown error while fetching posts.',
          });
        }
      }
    }

    loadPosts();

    return () => {
      mounted = false;
      controller.abort();
    };
  }, []);

  const term = search.trim().toLowerCase();
  const visiblePosts = term
    ? state.posts.filter((post) => post.title.toLowerCase().includes(term))
    : state.posts;

  return (
    <main className="wrapper">
      <header>
        <h1>Post Explorer</h1>
        <p>Data source: JSONPlaceholder posts endpoint (fetched once when the page opens).</p>
      </header>

      <FilterForm filter={search} onFilterChange={setSearch} />

      {state.loading && <p className="message">Loading posts...</p>}

      {state.error && (
        <p className="message error" role="alert">
          {state.error}
        </p>
      )}

      {!state.loading && !state.error && state.posts.length === 0 && (
        <p className="message">No posts found.</p>
      )}

      {!state.loading && !state.error && state.posts.length > 0 && (
        <section>
          <p className="summary">
            {visiblePosts.length} of {state.posts.length} posts shown
          </p>
          {visiblePosts.length === 0 ? (
            <p className="message">No posts match your filter.</p>
          ) : (
            <PostList posts={visiblePosts} />
          )}
        </section>
      )}
    </main>
  );
}
