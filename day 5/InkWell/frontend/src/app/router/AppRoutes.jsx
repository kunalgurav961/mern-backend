import {createBrowserRouter, RouterProvider} from 'react-router'
import MainApp from '../../feature/Main/ui/pages/MainApp.jsx'

const AppRoutes = () => {
    const router = createBrowserRouter([
        {
            path: '/',
            element: <MainApp />
        }
    ])
  return <RouterProvider router={router} />
}

export default AppRoutes