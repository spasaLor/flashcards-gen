import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { createBrowserRouter, RouterProvider } from "react-router";
import MainPage from "./components/MainPage.jsx";
import MyFlashcards from "./components/MyFlashcards.jsx";
import DisplayCollection from "./components/DisplayCollection.jsx";
import AllCollections from "./components/AllCollections.jsx";

const routes = createBrowserRouter([
  {
    path: "/",
    Component: App,
    children: [
      { path: "create", Component: MainPage },
      {
        path: "collections",
        Component: MyFlashcards,
        children: [
          { path: "all", Component: AllCollections },
          { path: ":collectionId", Component: DisplayCollection },
        ],
      },
    ],
  },
]);
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={routes}></RouterProvider>
  </StrictMode>
);
