import { RouterProvider } from 'react-router';
import { router } from './routes';
import { AuthProvider } from './auth-context';
import './seed-data';

export default function App() {
  return (
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  );
}