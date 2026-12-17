import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, HashRouter } from 'react-router-dom';
import { MotionConfig } from 'motion/react';
import '@fontsource-variable/antonio/wght.css';
import '@fontsource-variable/hanken-grotesk/wght.css';
import 'lenis/dist/lenis.css';
import './styles/site.css';
import './styles/finish.css'; // loads after site.css so the finish layer wins
import App from './App';

document.documentElement.classList.add('js');

// Ends a photo frame's loading skeleton (load and error don't bubble, so listen in the capture phase).
const markLoaded = (e: Event) => {
  if (e.target instanceof HTMLImageElement) e.target.dataset.loaded = '';
};
document.addEventListener('load', markLoaded, true);
document.addEventListener('error', markLoaded, true);

// The standalone build opens straight from a file, where only hash URLs work.
const Router = import.meta.env.MODE === 'standalone' ? HashRouter : BrowserRouter;

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Router>
      <MotionConfig reducedMotion="user">
        <App />
      </MotionConfig>
    </Router>
  </StrictMode>,
);
