import React from "react";
import ReactDOM from "react-dom/client"
import { RouterProvider } from "react-router-dom";
import {
  QueryClient,
  QueryClientProvider,
} from "@tanstack/react-query"

import { router } from "./router/router";

import "./styles/global.css";

import { queryClient } from "./query/queryClient";

ReactDOM.createRoot(document.getElementById("root")).render(
  <QueryClientProvider client={queryClient}>
    <RouterProvider router={router}/>
  </QueryClientProvider>
)