//registerFormReqs.js
//responsible for sending registration requests to the server.
//handles account creation and connection errors.

//The function sends all the inputs values to backend for creating a new user
export async function createUser(userData) {
  try {
    const response = await fetch("/api/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(userData),
    });
    return await response.json();
  } catch (error) {
    console.error("error creating new user: ", error);
    return {
      success: false,
      message: "Couldn't connect to the server",
    };
  }
}
