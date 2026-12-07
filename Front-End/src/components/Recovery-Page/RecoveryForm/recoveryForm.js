//recoveryForm.js
//responsible for handling recovery process operations.
//handles server responses, state updates and recovery messages.

import {
  getRecoveryStatusReq,
  resendRecoveryCodeReq,
} from "./recoveryFormReqs.js";

//handling the recovery status response
function applyStatus(data, setExpiresAt, setIsExpired, setDisplayMessagePopup) {
  if (data.success) {
    setExpiresAt(data.expiresAt);
    setIsExpired(Date.now() >= data.expiresAt);
  } else {
    setDisplayMessagePopup({
      show: true,
      message: data.message || "Recovery process not found",
      type: "error",
    });
  }
}

//getting the recovery process status
export async function getRecoveryStatus(
  setExpiresAt,
  setIsExpired,
  setDisplayMessagePopup,
  setIsLoading,
) {
  try {
    const data = await getRecoveryStatusReq();
    applyStatus(data, setExpiresAt, setIsExpired, setDisplayMessagePopup);
  } catch (error) {
    console.error("Error loading recovery timer:", error);
    setDisplayMessagePopup({
      show: true,
      message: "Couldn't load the recovery timer",
      type: "error",
    });
  } finally {
    setIsLoading(false);
  }
}

//handling an incorrect recovery code
export function handleInvalidRecoveryCode(
  data,
  setCode,
  setError,
  setDisplayMessagePopup,
) {
  setCode("");
  setError("");
  setDisplayMessagePopup({
    show: true,
    message: data.message || "Incorrect recovery code",
    type: "error",
  });
}

//handling the resend recovery code response
function applyResendResponse(data, setters) {
  if (data.success) {
    setters.setExpiresAt(data.expiresAt);
    setters.setIsExpired(false);
    setters.setCode("");
    setters.setError("");
  }

  setters.setDisplayMessagePopup({
    show: true,
    message: data.message || "Couldn't resend recovery code",
    type: data.success ? "success" : "error",
  });
}

//requesting a new code and handling the server response
export async function resendRecoveryCode(setters) {
  try {
    const data = await resendRecoveryCodeReq();
    applyResendResponse(data, setters);
  } catch (error) {
    setters.setDisplayMessagePopup({
      show: true,
      message: "Couldn't connect to the server",
      type: "error",
    });
  }
}
