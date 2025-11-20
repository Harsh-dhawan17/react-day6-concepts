import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchPosts } from './apiSlice';

export default function APILoader() {
  const dispatch = useDispatch();
  const { posts, status, error } = useSelector(state => state.api);

  useEffect(() => { dispatch(fetchPosts()); }, [dispatch]);

  return (
    <div>
      <h2>API Loader</h2>
      {status === 'loading' && <p>Loading...</p>}
      {status === 'failed' && <p>Error: {error}</p>}
      {posts.map(post => <div key={post.id}><b>{post.title}</b><p>{post.body}</p></div>)}
    </div>
  );
}
