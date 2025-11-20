import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addTodo, toggleTodo, deleteTodo, fetchTodos } from './todosSlice';

export default function Todos() {
  const [newTodo, setNewTodo] = useState('');
  const dispatch = useDispatch();
  const { items, status, error } = useSelector(state => state.todos);

  useEffect(() => { dispatch(fetchTodos()); }, [dispatch]);

  const handleAdd = () => {
    if (newTodo.trim()) { dispatch(addTodo(newTodo)); setNewTodo(''); }
  };

  return (
    <div>
      <h2>Todo RTK</h2>
      <input value={newTodo} onChange={e => setNewTodo(e.target.value)} placeholder="New Task" />
      <button onClick={handleAdd}>Add</button>
      {status === 'loading' && <p>Loading...</p>}
      {status === 'failed' && <p>Error: {error}</p>}
      <ul>
        {items.map(todo => (
          <li key={todo.id} style={{ textDecoration: todo.completed ? 'line-through' : 'none' }}>
            <span onClick={() => dispatch(toggleTodo(todo.id))} style={{ cursor: 'pointer' }}>{todo.title}</span>
            <button onClick={() => dispatch(deleteTodo(todo.id))} style={{ marginLeft: '5px' }}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
