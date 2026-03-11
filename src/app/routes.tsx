import { createBrowserRouter } from "react-router";
import { MainLayout } from "./components/MainLayout";
import { SponsorshipPage } from "./components/SponsorshipPage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: MainLayout,
  },
  {
    path: "/sponsorship",
    Component: SponsorshipPage,
  },
]);
