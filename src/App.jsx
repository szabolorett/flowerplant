import "./App.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from "./Layout";
import Home from "./views/Home";
import MyPlants from "./views/MyPlants";
import About from "./views/About";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: "myplants", element: <MyPlants /> },
      { path: "about", element: <About /> }
    ]
  }
], { basename: "/flowerplant" });

export default function App() {
  return <RouterProvider router={router} />;
}