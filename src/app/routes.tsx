import { createBrowserRouter, Navigate } from "react-router";
import { Landing } from "./pages/landing";
import { Login } from "./pages/login";
import { Signup } from "./pages/signup";
import { ForgotPassword } from "./pages/forgot-password";
import { VoterDashboard } from "./pages/voter-dashboard";
import { ArtistDashboard } from "./pages/artist-dashboard";
import { AdminPanel } from "./pages/admin-panel";
import { VideoUpload } from "./pages/video-upload";
import { RoleSelection } from "./pages/role-selection";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Landing />,
  },
  {
    path: "/role-selection",
    element: <RoleSelection />,
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/signup",
    element: <Signup />,
  },
  {
    path: "/forgot-password",
    element: <ForgotPassword />,
  },
  {
    path: "/voter/dashboard",
    element: <VoterDashboard />,
  },
  {
    path: "/artist/dashboard",
    element: <ArtistDashboard />,
  },
  {
    path: "/artist/upload",
    element: <VideoUpload />,
  },
  {
    path: "/admin",
    element: <AdminPanel />,
  },
  {
    path: "*",
    element: <Navigate to="/" replace />,
  },
]);

