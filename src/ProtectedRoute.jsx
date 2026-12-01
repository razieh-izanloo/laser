
import { Navigate, Outlet } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";

async function getCurrentUser() {
  const response = await fetch("http://localhost:8000/api/me", {
    credentials: "include",
    headers: {
      Accept: "application/json",
    },
  });

  if (response.status === 401) {
    return null;
  }

  if (!response.ok) {
    throw new Error("خطا در بررسی احراز هویت");
  }

  return response.json();
}

function ProtectedRoute() {
  const { data: user, isLoading, isError } = useQuery({
    queryKey: ["auth-user"],
    queryFn: getCurrentUser,
    retry: false,
  });

  if (isLoading) {
    return <div>در حال بررسی ورود...</div>;
  }

  if (isError || !user) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}

export default ProtectedRoute;
