import React from 'react';
import ReactDOM from 'react-dom/client';
import Main from './Main';
import './index.css';

const rootElement = document.getElementById('app');
if(rootElement) {
    ReactDOM.createRoot(rootElement).render(
        <Main /> 
    );
}