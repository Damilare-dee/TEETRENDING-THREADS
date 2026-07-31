import { StrictMode } from 'react';
import { createRoot, Root } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

declare global {
  interface Window {
    __react_root__?: Root;
  }
}

let container = document.getElementById('root');

if (container) {
  let containerObj = container as HTMLElement & { _reactRoot?: Root };
  let root = containerObj._reactRoot || window.__react_root__;

  if (!root) {
    // Check if container was already passed to createRoot previously
    const hasReactContainer = Object.keys(containerObj).some((key) =>
      key.startsWith('__reactContainer$')
    );

    if (hasReactContainer) {
      // Replace container with a clean clone to reset React container binding
      const newContainer = containerObj.cloneNode(false) as HTMLElement & { _reactRoot?: Root };
      containerObj.parentNode?.replaceChild(newContainer, containerObj);
      containerObj = newContainer;
    }

    root = createRoot(containerObj);
    containerObj._reactRoot = root;
    window.__react_root__ = root;
  }

  root.render(
    <StrictMode>
      <App />
    </StrictMode>
  );
}

