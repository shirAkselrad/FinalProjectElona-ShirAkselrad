//useHeader.js
//responsible for managing header navigation and user permissions.

import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext.jsx";

//check which navigation options should be displayed
function getHeaderOptions(user, pathname) {
  const isShopPage = pathname === "/";
  const isCustomerOrGuest = !user || user.role === "Client";

  const showBackToSystem =
    isShopPage && (user?.role === "Manager" || user?.role === "Employee");

  return { isCustomerOrGuest, showBackToSystem };
}

//manage the header navigation
function getHeaderNavigation(user, navigate) {
  function backToSystem() {
    if (user?.role === "Manager") navigate("/managerPage");
    else if (user?.role === "Employee") navigate("/employeePage");
  }

  function openMyAccount() {
    if (!user) {
      navigate("/loginPage");
      return;
    }

    navigate("/myAccount");
  }

  return { backToSystem, openMyAccount };
}

//manage the header data and actions
function useHeader() {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const options = getHeaderOptions(user, location.pathname);
  const navigation = getHeaderNavigation(user, navigate);

  return { user, logout, ...options, ...navigation };
}

export default useHeader;
