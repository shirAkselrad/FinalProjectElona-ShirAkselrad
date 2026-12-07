//loginReqs.js
//responsible for sending the login request to the server.

async function loginUser(userData) {
  try {
    const response = await fetch("/api/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(userData),
    });

    return await response.json();
  } catch (error) {
    console.error("Error logging in user:", error);

    return {
      success: false,
      message: "Couldn't connect to the server. Please try again.",
    };
  }
}

export { loginUser };
