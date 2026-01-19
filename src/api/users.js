import { SheetAPI } from "../config/axios.config.js";

// export async function handleUserCreateAccount() {
//   const response = await axios.post();
// }

// Get to all users
export async function getAllUsers() {
  const response = await SheetAPI.get("/users");

  //Validation
  if (!response) {
    return console.log("failed to fetch users data!");
  }
  // return data
  return response.data.users;
}

// To create a new user
export const handleCreateUser = async (userData) => {
  const response = await SheetAPI.post("/users", { user: userData });
  return response.data.users[0];
};