import { createBrowserRouter, RouterProvider, Navigate } from "react-router-dom";
import LandingPage from "../pages/LandingPage";
import Credential from "../pages/auth/Credential";
import SellerLayout from "../components/Layout/SellerLayout";
import Sellerdashboard from "../pages/SellerPages/Sellerdashboard";
import ProductList from "../pages/SellerPages/ProductList";
import SellerOrders from "../pages/SellerPages/SellerOrders";


const Routes = () => {
    const router = createBrowserRouter([
        {
            path: "/",
            element: <LandingPage />,
        },
        {
            path: "/auth",
            element: <Credential />,
        },

           {
            path: "/seller",
            element: <SellerLayout />,
            children: [
                {
                    index: true,
                    element: <Navigate to="/seller/dashboard" replace />
                },
                {
                    path: "dashboard", 
                    element: <Sellerdashboard />
                },
                {
                    path: "product-list",
                    element: <ProductList />
                },
                {
                    path: "orders",
                    element: <SellerOrders/>
                }
            ]
        },
    ]);
    return <RouterProvider router={router} />;
};

export default Routes;