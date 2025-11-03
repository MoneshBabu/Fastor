import { mockRestaurants } from "./mockData";

export const fetchRestaurants = () => {
  return new Promise((resolve) => {
    setTimeout(() => resolve({ data: mockRestaurants }), 500);
  });
};

export const fetchRestaurantById = (id) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const item = mockRestaurants.find((r) => r.id === id);
      if (item) resolve({ data: item });
      else reject(new Error("Restaurant not found"));
    }, 300);
  });
};
