import axios from "axios";

export async function registerUser(formData) {
  try {
    const response = await axios.post(
      "http://localhost:3000/api/auth/register",
      formData,
      {
        withCredentials: true,
      },
    );
    return response.data;
  } catch (err) {
    console.log(err);
  }
}

export async function loginUser(formData) {
  try {
    const response = await axios.post(
      "http://localhost:3000/api/auth/login",
      formData,
      {
        withCredentials: true,
      },
    );
    return response.data;
  } catch (err) {
    console.log(err);
  }
}

export async function logoutUser() {
  try {
    const response = await axios.get(
      "http://localhost:3000/api/auth/logout",

      {
        withCredentials: true,
      },
    );
    return response.data;
  } catch (err) {
    console.log(err);
  }
}

export async function getMe() {
  try {
    const response = await axios.get("http://localhost:3000/api/auth/get-me", {
      withCredentials: true,
    });
    return response.data;
  } catch (err) {
    console.log(err);
    return null;
  }
}
