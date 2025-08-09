import { SignedIn, SignedOut } from "@clerk/clerk-react";
import { Navigate, createBrowserRouter, RouterProvider } from "react-router-dom";
import SignInPage from "./pages/SignInPage";
import SignUpPage from "./pages/SignUpPage";
import {Home} from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import { MainContent } from "./components/MainContent";
import { Settings } from "./components/Settings";
import { Income } from "./components/Income";
import { Expense } from "./components/Expense";

const ProtectedRoute = () => (
  <>
    <SignedIn>
      <Dashboard />
    </SignedIn>
    <SignedOut>
      <Navigate to="/signIn" />
    </SignedOut>
  </>
);

const router = createBrowserRouter([
  { path: "/", element: <Home /> },
  { path: "/signIn/*", element: <SignInPage /> },
  { path: "/signUp/*", element: <SignUpPage /> },  
  { 
    path: "/dashboard", 
    element: <ProtectedRoute />, 
    children: [
      { path:"",index: true, element: <Navigate to="main" replace /> }, 
      { path: "main", element: <MainContent /> },
      { path: "expense", element: <Expense /> },
      { path: "income", element: <Income /> },
      { path: "settings", element: <Settings /> }, 
    ] 
  }
]);

export default function App() {
  return <RouterProvider router={router} />;
}
