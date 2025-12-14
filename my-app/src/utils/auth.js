export const getUser = () => {
  return localStorage.getItem("user");
};

export const loginUser = (email) => {
  localStorage.setItem("user", email);
};

export const logoutUser = () => {
  localStorage.removeItem("user");
};
