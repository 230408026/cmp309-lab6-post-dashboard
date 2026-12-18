# Lab 6 — Post Explorer (Taylan)

**Student:** Taylan Emre Timur (230408026@st.biruni.edu.tr)

## Run

```bash
npm install
npm run dev
```

## Files

```
lab6/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── api/postsApi.js          fetchPosts(signal) using only Fetch API
    ├── reducer/postsReducer.js  pure reducer for FETCH_START / FETCH_SUCCESS / FETCH_ERROR
    ├── components/Post.jsx      title + body card
    ├── components/PostList.jsx  .map() list with key={item.id}
    ├── components/FilterForm.jsx controlled title filter input
    ├── App.jsx                  useReducer + useEffect orchestration
    ├── main.jsx
    └── styles.css
```

## Behaviour

- `postsReducer` holds `{ posts, loading, error }` and returns new objects for each action; every
  branch preserves immutability and has no side effects.
- `App` calls `useEffect` once after mounting. It creates an `AbortController` and a `mounted`
  flag; `FETCH_START` is dispatched before `fetchPosts(signal)`, then `FETCH_SUCCESS` with the
  array or `FETCH_ERROR` with a readable message. Cleanup aborts the request and sets
  `mounted = false`, so no state update happens after unmount.
- The UI has explicit states: `Loading posts...`, an error alert, `No posts found.` for an empty
  response, and `No posts match your filter.` when the search term excludes everything.
- Only the search string lives in `useState`; `visiblePosts` is derived during render from
  `state.posts` and the normalized search term. No filtered copy is stored in state and no effect
  is used for filtering.

## Restrictions respected

Functional components only, `useState` + `useEffect` + `useReducer`, controlled input, Fetch API,
no external data/UI libraries, no Context/Redux/Suspense/custom hooks.

## Challenges

1. **Abort vs error state.** An aborted fetch rejects with `AbortError`; checking its name before
   dispatching `FETCH_ERROR` stopped cleanup from flashing an error message.
2. **Pure reducer branches.** I used early `if` returns instead of a switch to keep each action's
   immutable object literal easy to read.
3. **Derived search results.** Keeping only the raw posts in reducer state and filtering in render
   avoided stale results when the search term changed quickly.
4. **Readable layout.** A responsive card grid made long post list easier to scan than a single
   tall column.
