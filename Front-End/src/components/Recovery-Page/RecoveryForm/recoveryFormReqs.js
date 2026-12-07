//recoveryFormReqs.js
//responsible for sending password recovery requests to the server.
//handles recovery status, code verification and code resend requests.

//getting the recovery process status
export async function getRecoveryStatusReq() {
  const response = await fetch("/api/recoveryPage/status");
  const data = await response.json();
  return data;
}

//The function send to backend the recovery code which has been entered by the user
export async function recoveryCode(code) {
  try {
    const response = await fetch("/api/recoveryPage", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ code }),
    });
    return await response.json();
  } catch (error) {
    return {
      success: false,
      message: "Server error",
    };
  }
}

//requesting a new recovery code
export async function resendRecoveryCodeReq() {
  const response = await fetch("/api/forgotPassword/resend", {
    method: "POST",
  });

  const data = await response.json();
  return data;
}
