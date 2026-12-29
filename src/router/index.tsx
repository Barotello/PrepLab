import { FC, Suspense } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import allRouteItems from "./routeItems";
import LoadingWrapper from "../components/LoadingWrapper";

const AppRouter: FC = () => {
    const routeElements = Object.values(allRouteItems).flat().map((route) => (
        <Route key={route.path} path={route.path} element={route.element} />
    ));

    return (
        <Suspense fallback={<LoadingWrapper height="100vh" />}>
            <Routes>
                {routeElements}
                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
        </Suspense>
    );
};

export default AppRouter;
