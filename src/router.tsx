import { createBrowserRouter } from "react-router-dom";
import Layout from "./layouts/Layout";

// views
import Products from "./views/Products";
import NewProduct from "./views/NewProduct";
import EditProduct from "./views/EditProduct";

// actions/loaders
import { action as newProductAction } from "./views/newProduct.action";
import { action as updateAvailabilityAction } from "./views/product.action";
import { loader as productsLoader } from "./views/product.loader";
import { action as deleteProductAction } from "./components/productDetails.action";
import { action as editProductAction } from "./views/editProduct.action";
import { loader as editProductLoader } from "./views/editProduct.loader";

import { ErrorPage } from "./components/ErrorPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    hydrateFallbackElement: <div>Cargando...</div>,
    errorElement: <ErrorPage />,
    children: [
      {
        index: true,
        element: <Products />,
        loader: productsLoader,
        action: updateAvailabilityAction,
      },
      {
        path: "productos/nuevo",
        element: <NewProduct />,
        action: newProductAction,
      },
      {
        path: "productos/:id/editar", // ROA Pattern - Resource-oriented design
        element: <EditProduct />,
        loader: editProductLoader,
        action: editProductAction,
      },
      {
        path: "productos/:id/eliminar",
        action: deleteProductAction,
      },
    ],
  },
]);
