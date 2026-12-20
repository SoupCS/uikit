import { StrictMode, useEffect, type ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Route, Routes } from 'react-router';
import { ButtonDemo } from './demos/ButtonDemo';
import { InputDemo } from './demos/InputDemo';
import { MapDemo } from './demos/MapDemo';
import { ModalDemo } from './demos/ModalDemo';
import { PaginationDemo } from './demos/PaginationDemo';
import { UsersPage } from './pages/UsersPage';
import './showcase.scss';

function DemoPage({ name, children }: { name: string; children: ReactNode }) {
  useEffect(() => {
    document.title = `${name} · UI Kit`;
  }, [name]);

  return (
    <>
      <h1>{name}</h1>
      {children}
    </>
  );
}

function App() {
  const path = window.location.pathname.replace(/\/$/, '').toLowerCase();
  const activePath = ['/input', '/pagination', '/modal', '/map'].includes(path) ? path : '/button';

  return (
    <main className="showcase">
      {path !== '/users' && (
        <nav className="demo-nav" aria-label="Демо компонентов">
          <a href="/button" aria-current={activePath === '/button' ? 'page' : undefined}>Button</a>
          <a href="/input" aria-current={activePath === '/input' ? 'page' : undefined}>Input</a>
          <a href="/pagination" aria-current={activePath === '/pagination' ? 'page' : undefined}>Pagination</a>
          <a href="/modal" aria-current={activePath === '/modal' ? 'page' : undefined}>Modal</a>
          <a href="/map" aria-current={activePath === '/map' ? 'page' : undefined}>MapView</a>
        </nav>
      )}
      <Routes>
        <Route path="/" element={<DemoPage name="Button"><ButtonDemo /></DemoPage>} />
        <Route path="/button" element={<DemoPage name="Button"><ButtonDemo /></DemoPage>} />
        <Route path="/input" element={<DemoPage name="Input"><InputDemo /></DemoPage>} />
        <Route path="/pagination" element={<DemoPage name="Pagination"><PaginationDemo /></DemoPage>} />
        <Route path="/modal" element={<DemoPage name="Modal"><ModalDemo /></DemoPage>} />
        <Route path="/map" element={<DemoPage name="MapView"><MapDemo /></DemoPage>} />
        <Route path="/users" element={<DemoPage name="Пользователи"><UsersPage /></DemoPage>} />
        <Route path="*" element={<DemoPage name="Button"><ButtonDemo /></DemoPage>} />
      </Routes>
    </main>
  );
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
);
