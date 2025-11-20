import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { toggleTheme } from './themeSlice';

export default function ThemeManager() {
  const darkMode = useSelector(state => state.theme.darkMode);
  const dispatch = useDispatch();

  return (
    <div style={{ padding: '10px', background: darkMode ? '#333' : '#eee', color: darkMode ? '#fff' : '#000' }}>
      <h2>Theme Manager</h2>
      <button onClick={() => dispatch(toggleTheme())}>
        Switch to {darkMode ? 'Light' : 'Dark'} Mode
      </button>
    </div>
  );
}
