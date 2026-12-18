import React from 'react'
import ReactDOM from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import ListSurah from './pages/ListSurah.tsx';
import DetailSurah from './pages/DetailSurah.tsx';
import PrivacyPolicy from './pages/PrivacyPolicy.tsx';
import Home from './pages/Home.tsx';
import NotFound from './pages/404.tsx';
import './index.css';
import 'react-loading-skeleton/dist/skeleton.css';

const router = createBrowserRouter([
    {
        path: "/",
        element: <Home />,
        errorElement: <NotFound />
    },
    {
        path: "/surah",
        element: <ListSurah />,
        errorElement: <NotFound />
    },
    {
        path: "/surah/:id",
        element: <DetailSurah />,
        errorElement: <NotFound />
    },
    {
        path: "/kebijakan_privasi",
        element: <PrivacyPolicy />,
        errorElement: <NotFound />
    },
    {
        path: "*",
        element: <NotFound />
    }
]);

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>,
);