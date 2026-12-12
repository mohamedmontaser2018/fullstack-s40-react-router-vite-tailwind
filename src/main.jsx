import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import AboutPage from './About/AboutPage.jsx'
import DownloadPage from './Download/DownloadPage.jsx'

// one object per page: the URL path and the component to show
const ahmed = createBrowserRouter([
  { path: '/', element: <App /> },
  { path: '/about', element: <AboutPage /> },
  { path: '/download', element: <DownloadPage /> },
  { path: '*', element: <h1 className="text-center text-3xl p-20">404 – Page not found</h1> },
])

createRoot(document.getElementById('root')).render(<RouterProvider router={ahmed} />)
