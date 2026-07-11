import React from 'react';
import ReactDOM from 'react-dom/client';
import { AllData } from './Data/AllData';
import App from './App';
import {createBrowserRouter,RouterProvider,} from "react-router";
import ScrollToTop from 'react-scroll-to-top';


let router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
  },
]);

ReactDOM.createRoot(document.getElementById("root")).render(
  <AllData>
    <ScrollToTop smooth/>
  <RouterProvider router={router} />
  
  </AllData>
);



