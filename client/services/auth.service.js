import api from "./api.js";

const loginUser = async (userData) => {
  const response = await api.post("/users/login", userData);
  return response;
};

const registerUser = async (userData) => {
  const response = await api.post("/users/register", userData);
  return response;
};
const logoutUser = async (userData) => {
  const response = await api.post("/users/logout", userData);
  return response;
};
export { loginUser, registerUser, logoutUser };
