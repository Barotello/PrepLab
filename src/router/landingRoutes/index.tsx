import { lazy } from "react";

const LandingPage = lazy(() => import("../../content/Pages/Landing"));

const landingRouteItems = [
    {
        path: "/",
        element: <LandingPage />,
    },
];

export default landingRouteItems;
