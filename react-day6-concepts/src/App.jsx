import React from 'react';
import ThemeManager from './features/theme/ThemeManager';
import Todos from './features/todos/Todos';
import Cart from './features/cart/Cart';
import Auth from './features/auth/Auth';
import APILoader from './features/apiLoader/APILoader';

function App() {
  return (
    <div style={{ padding: '20px' }}>
      <h1>All-in-One Redux Toolkit App</h1>
      <ThemeManager />
      <hr />
      <Todos />
      <hr />
      <Cart />
      <hr />
      <Auth />
      <hr />
      <APILoader />
    </div>
  );
}

export default App;
