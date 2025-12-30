import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import {createBrowserRouter , RouterProvider} from "react-router-dom";
// Layout 
import Layout from './components/Layout';
// Pages
import ErrorPage from './pages/ErrorPage';
import Home from './pages/Home';
import PostDetail from "./pages/PostDetail";
import Register from "./pages/Register";
import Login from "./pages/Login";
import UserProfile from "./pages/UserProfile";
import CreatePost from "./pages/CreatePost";
import EditPost from "./pages/EditPost";
import CategoryPost from "./pages/CategoryPost";
import AuthorPosts from "./pages/AuthorPosts";
import Dashboard from "./pages/Dashboard";
import Logout from "./pages/Logout";
import Authors from "./pages/Authors";
import DeletePost from './pages/DeletePost';
import PrivateRoute from './components/PrivateRoute';

const router = createBrowserRouter(
  [
    {
      path: '/',
      element: <Layout />,
      errorElement: <ErrorPage />,
      children: [
        {index: true, element: <Home/>},
        {path: "posts/:id", element: <PostDetail/>},
        {path: "posts/:id/edit", element: <EditPost/>},
        {path: "posts/:id/delete", element: <DeletePost/>},

        {path: "register", element: <Register/>},
        {path: "login", element: <Login/>},
        {path: "logout", element: <Logout/>},

        {path: "profile/:id", element: <UserProfile/>},
        {path: "myposts/:id", element: <Dashboard/>},

        {path: "categories/:category", element: <CategoryPost/>},
        {path: "authors", element: <Authors/>},
        {path: "authors/:id", element: <AuthorPosts/>},

        {path: "create", element: <PrivateRoute><CreatePost/></PrivateRoute>},
        
        {path: "*", element: <ErrorPage/>}
       

     


      ]
    }
  ]
)

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <RouterProvider router = {router}/>
  </React.StrictMode>
);