export const initialState = {
  posts: [],
  loading: false,
  error: null,
};

export function postsReducer(state, action) {
  if (action.type === 'FETCH_START') {
    return { ...state, loading: true, error: null };
  }

  if (action.type === 'FETCH_SUCCESS') {
    return {
      posts: action.payload,
      loading: false,
      error: null,
    };
  }

  if (action.type === 'FETCH_ERROR') {
    return {
      posts: [],
      loading: false,
      error: action.payload,
    };
  }

  return state;
}
