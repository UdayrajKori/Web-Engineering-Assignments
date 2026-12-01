const BASE_URL =
  import.meta.env.VITE_API_URL ?? "https://jsonplaceholder.typicode.com";

// Common API request function
async function request(path, options = {}) {
  const response = await fetch(`${BASE_URL}${path}`, {
    headers: {
      "Content-Type": "application/json",
    },
    ...options,
  });

  if (!response.ok) {
    throw new Error(`HTTP Error: ${response.status}`);
  }

  return response.json();
}

// Fetch all users
export const fetchUsers = () => request("/users");

// Fetch a single user
export const fetchUser = (id) => request(`/users/${id}`);

// Create a new user
export const createUser = (userData) =>
  request("/users", {
    method: "POST",
    body: JSON.stringify(userData),
  });
