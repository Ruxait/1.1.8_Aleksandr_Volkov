import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';

const Header = () => {
  return <h3>To live is to fight ©</h3>;
};
createRoot(document.getElementById('root')).render(<Header />);
