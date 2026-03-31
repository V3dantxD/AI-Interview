import axios from "axios";

const API_BASE_URL = "/api/auth";

export async function registerUser(formData) {
  try {
    const response = await axios.post(`${API_BASE_URL}/register`, formData, {
      withCredentials: true,
    });
    return response.data;
  } catch (err) {
    console.error("Registration Error:", err.response?.data || err.message);
    throw err;
  }
}

export async function loginUser(formData) {
  try {
    const response = await axios.post(`${API_BASE_URL}/login`, formData, {
      withCredentials: true,
    });
    return response.data;
  } catch (err) {
    console.error("Login Error:", err.response?.data || err.message);
    throw err;
  }
}

export async function logoutUser() {
  try {
    const response = await axios.get(`${API_BASE_URL}/logout`, {
      withCredentials: true,
    });
    return response.data;
  } catch (err) {
    console.error("Logout Error:", err.message);
  }
}

export async function getMe() {
  try {
    const response = await axios.get(`${API_BASE_URL}/get-me`, {
      withCredentials: true,
    });
    return response.data;
  } catch (err) {
    console.error("GetMe Error:", err.message);
    return null;
  }
}

// import axios from "axios";

// export async function registerUser(formData) {
//   try {
//     const response = await axios.post(
//       "http://localhost:3000/api/auth/register",
//       formData,
//       {
//         withCredentials: true,
//       },
//     );
//     return response.data;
//   } catch (err) {
//     console.log(err);
//   }
// }

// export async function loginUser(formData) {
//   try {
//     const response = await axios.post(
//       "http://localhost:3000/api/auth/login",
//       formData,
//       {
//         withCredentials: true,
//       },
//     );
//     return response.data;
//   } catch (err) {
//     console.log(err);
//   }
// }

// export async function logoutUser() {
//   try {
//     const response = await axios.get(
//       "http://localhost:3000/api/auth/logout",

//       {
//         withCredentials: true,
//       },
//     );
//     return response.data;
//   } catch (err) {
//     console.log(err);
//   }
// }

// export async function getMe() {
//   try {
//     const response = await axios.get("http://localhost:3000/api/auth/get-me", {
//       withCredentials: true,
//     });
//     return response.data;
//   } catch (err) {
//     console.log(err);
//     return null;
//   }
// }
