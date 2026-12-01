
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import CustomerPage from "./pages/Customers";
import FormAddCustomer from "./pages/formRegister";
import Login from "./pages/login/login";

import ProtectedRoute from "./ProtectedRoute";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* صفحه ورود بدون محدودیت */}
        <Route path="/login" element={<Login />} />

        {/* صفحات محافظت‌شده */}
        <Route element={<ProtectedRoute />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/customers" element={<CustomerPage />} />
          <Route path="/addCustomer" element={<FormAddCustomer />} />
        </Route>

      </Routes>
    </BrowserRouter>
  );
}

export default App;
