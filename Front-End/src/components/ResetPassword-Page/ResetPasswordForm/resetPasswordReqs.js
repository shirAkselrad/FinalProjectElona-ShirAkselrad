//resetPasswordReqs.js
//responsible for sending password reset requests to the server.
//handles the server response and connection errors.

//sending the new password to the server
export async function resetPassword(password) {
  try {
    //adding a the new password
    const response = await fetch("/api/resetPassword", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ password }),
    });
    return await response.json();
  } catch (error) {
    return {
      success: false,
      message: "Couldn't connect to the server. Please try again.",
    };
  }
}
