import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { loginUser, logout } from './authSlice';

export default function Auth() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const { user, status, error } = useSelector(state => state.auth);
  const dispatch = useDispatch();

  if (user) return (
    <div>
      <h2>Welcome, {user.firstName}</h2>
      <button onClick={() => dispatch(logout())}>Logout</button>
    </div>
  );

  return (
    <div>
      <h2>Auth Store</h2>
      <input placeholder="Username" value={username} onChange={e => setUsername(e.target.value)} />
      <input placeholder="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} />
      <button onClick={() => dispatch(loginUser({ username, password }))}>Login</button>
      {status === 'loading' && <p>Logging in...</p>}
      {status === 'failed' && <p>Error: {error}</p>}
    </div>
  );
}
