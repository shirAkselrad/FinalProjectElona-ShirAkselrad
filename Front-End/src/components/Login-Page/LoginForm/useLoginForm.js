//useLoginForm.js
//responsible for managing the login form and login process.
//handles validation, temporary lock and navigation.

import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../../../context/AuthContext.jsx";
import { validateLoginField, checkLoginValidation } from "./loginValidation.js";
import { loginUser } from "./loginReqs.js";

const emptyPopup = {
  show: false,
  message: "",
  type: "",
};

//manage the login fields and validation
function useLoginFields() {
  const [user, setUser] = useState({ userName: "", password: "" });
  const [errors, setErrors] = useState({ userName: "", password: "" });
  const isFormValid = checkLoginValidation(user);

  function handleChange(field, value) {
    setUser((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: "" }));
  }

  function handleBlur(field, value) {
    setErrors((prev) => ({
      ...prev,
      [field]: validateLoginField(field, value),
    }));
  }

  return { user, errors, isFormValid, handleChange, handleBlur };
}

//manage the temporary login lock
function useLoginLock() {
  const [lockUntil, setLockUntil] = useState(null);
  const isLocked = lockUntil !== null && Date.now() < lockUntil;

  useEffect(() => {
    if (!lockUntil) return;

    const interval = setInterval(() => {
      if (Date.now() >= lockUntil) setLockUntil(null);
    }, 1000);

    return () => clearInterval(interval);
  }, [lockUntil]);

  return { isLocked, setLockUntil };
}

//navigate according to the authenticated user's role
function navigateAfterLogin(authenticatedUser, location, navigate) {
  const previousPage = location.state?.from;

  if (authenticatedUser.role === "Manager")
    navigate("/managerPage", { replace: true });
  else if (authenticatedUser.role === "Employee")
    navigate("/employeePage", { replace: true });
  else if (authenticatedUser.role === "Client" && previousPage)
    navigate(previousPage.pathname + (previousPage.search || ""), {
      replace: true,
    });
  else navigate("/", { replace: true });
}

//manage the message popup and navigation
function useLoginPopup() {
  const navigate = useNavigate();
  const location = useLocation();
  const [authenticatedUser, setAuthenticatedUser] = useState(null);
  const [displayMessagePopup, setDisplayMessagePopup] = useState(emptyPopup);

  function handlePopupClose() {
    if (displayMessagePopup.type === "success" && authenticatedUser) {
      navigateAfterLogin(authenticatedUser, location, navigate);
    }
    setDisplayMessagePopup(emptyPopup);
  }

  return {
    displayMessagePopup,
    setDisplayMessagePopup,
    setAuthenticatedUser,
    handlePopupClose,
  };
}

//handle the login response
function handleLoginResult(data, login, setLockUntil, popup) {
  if (data.lockUntil) setLockUntil(data.lockUntil);

  if (data.success) {
    login(data.user);
    popup.setAuthenticatedUser(data.user);
  }

  popup.setDisplayMessagePopup({
    show: true,
    message: data.message || "Invalid username or password",
    type: data.success ? "success" : "error",
  });
}

//manage the login form submission
function useLoginSubmit(fields, lock, popup, login) {
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();

    if (!fields.isFormValid || lock.isLocked || isSubmitting) return;

    setIsSubmitting(true);
    const data = await loginUser(fields.user);
    setIsSubmitting(false);

    handleLoginResult(data, login, lock.setLockUntil, popup);
  }

  return { isSubmitting, handleSubmit };
}

//manage the login form
function useLoginForm() {
  const { login } = useAuth();
  const fields = useLoginFields();
  const lock = useLoginLock();
  const popup = useLoginPopup();
  const submission = useLoginSubmit(fields, lock, popup, login);

  return { ...fields, ...lock, ...popup, ...submission };
}

export default useLoginForm;
