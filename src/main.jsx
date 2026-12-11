import React from 'react';
import { createRoot } from 'react-dom/client';
import AppContainer from './components/appContainer';
import './styles/index.scss';

createRoot(document.getElementById('app')).render(<AppContainer />);
