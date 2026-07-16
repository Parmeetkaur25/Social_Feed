import { createBrowserRouter } from "react-router-dom";

import Layout from "../components/Layout";
import Home from "../pages/Home";
import ErrorPage from "../components/ErrorPage";

import { profileLoader } from "../loaders/profileLoader";
import { newPostAction } from "../actions/newPostAction";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    errorElement: <ErrorPage />,
    children: [
      {
        index: true,
        loader: profileLoader,
        action: newPostAction,
        element: <Home />,
      },
    ],
  },
]);