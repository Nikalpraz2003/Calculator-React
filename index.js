import React from 'react';
import {BrowserRouter} from 'react-router-dom';
import App from './App';
import { createRoot } from 'react-dom/client'; // Import createRoot from 'react-dom/client'


const container = document.getElementById('root'); // Get the root DOM element
const root = createRoot(container); // Create a root

root.render( // Use the root.render method
  <>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </>
);

 