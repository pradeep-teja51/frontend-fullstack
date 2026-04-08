const BASE_URL = "http://localhost:8080/api";

// REGISTER
export const registerUser = async (user) => {
  const res = await fetch(`${BASE_URL}/users/register`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(user),
  });

  return res.json();
};

// LOGIN
export const loginUser = async (user) => {
  const res = await fetch(`${BASE_URL}/users/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(user),
  });

  return res.json();
};

// GET PROPERTIES
export const getProperties = async () => {
  const res = await fetch(`${BASE_URL}/properties`);
  return res.json();
};

// GET GUIDES
export const getGuides = async () => {
  const res = await fetch(`${BASE_URL}/guides`);
  return res.json();
};

// BOOK PROPERTY
export const bookProperty = async (booking) => {
  const res = await fetch(`${BASE_URL}/bookings`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(booking),
  });

  return res.json();
};