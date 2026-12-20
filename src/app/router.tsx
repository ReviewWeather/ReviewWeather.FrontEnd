import { createBrowserRouter, Navigate } from 'react-router'
import { AppShell } from '../components/layout/AppShell'
import { RepositoriesPage } from '../features/repositories/pages/RepositoriesPage'
import { RepositoryDetailPage } from '../features/repositories/pages/RepositoryDetailPage'
import { NotFoundPage } from '../pages/NotFoundPage'
import { RouteErrorPage } from '../pages/RouteErrorPage'

/**
 * URL → page. Everything is nested in AppShell, which renders the current page in its <Outlet />.
 * Comparable to [Route] attributes on controllers, but for the browser's address bar.
 */
export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppShell />,
    errorElement: <RouteErrorPage />,
    children: [
      { index: true, element: <Navigate to="/repositories" replace /> },
      { path: 'repositories', element: <RepositoriesPage /> },
      { path: 'repositories/:id', element: <RepositoryDetailPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
])
