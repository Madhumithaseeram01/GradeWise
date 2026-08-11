import { Routes, Route } from "react-router-dom";

import Home from "../pages/Home";
import Calculator from "../pages/Calculator";
import About from "../pages/About";
import NotFound from "../pages/NotFound";

import MainLayout from "../layouts/MainLayout";

const AppRoutes = () => {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <MainLayout>
            <Home />
          </MainLayout>
        }
      />

      <Route
        path="/calculator"
        element={
          <MainLayout>
            <Calculator />
          </MainLayout>
        }
      />

      <Route
        path="/about"
        element={
          <MainLayout>
            <About />
          </MainLayout>
        }
      />

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default AppRoutes;