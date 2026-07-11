import React from 'react';
import ReactDOM from 'react-dom/client';
import { AllData } from './Data/AllData';
import App from './App';
import {createBrowserRouter,RouterProvider,} from "react-router";
import ScrollToTop from 'react-scroll-to-top';
import AllPropirtes from './Propirts/AllPropirtes';
import AllDetails from './Details/AllDetails';
import AllContact from './contact/AllContact';
import { CartProvider } from 'react-use-cart';
import AllProducts from './products/AllProducts';

let router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
  },
  {
    path: "properties",
    element:<AllPropirtes />,
  },
  {
    path: "details",
    element:<AllDetails />,
  },
  {
    path: "contact",
    element:<AllContact />,
  },
  {
    path: "products",
    element:<AllProducts />,
  },
]);

ReactDOM.createRoot(document.getElementById("root")).render(
  <AllData>
    <ScrollToTop smooth/>
    <CartProvider>
  <RouterProvider router={router} />
  </CartProvider>
  </AllData>
);



