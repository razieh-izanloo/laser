import { BrowserRouter, Routes, Route } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import CustomerPage from "./pages/Customers";
import FormAddCustomer from "./pages/formRegister";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={<Dashboard />}
        />

        <Route
          path="/customers"
          element={<CustomerPage />}
        />
        <Route
          path="/addCustomer"
          element={<FormAddCustomer />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;