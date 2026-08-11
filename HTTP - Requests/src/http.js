export async function fetchAvailablePlaces() {
  const response = await fetch("http://localhost:3000/places");
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to fetch places.");
  }
  return data.places;
}

export async function fetchUserPlaces() {
  const response = await fetch("http://localhost:3000/user-places");
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to fetch user places.");
  }
  return data.places;
}

export async function updateUserPlaces(userPlaces) {
  const response = await fetch("http://localhost:3000/user-places", {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ places: userPlaces }),
  });
  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.message || "Failed to update user places.");
  }
  return data.message;
}
