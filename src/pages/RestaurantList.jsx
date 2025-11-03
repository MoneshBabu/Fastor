import React, { useEffect, useState } from "react";
import Header from "../components/Header.jsx";
import { fetchRestaurants } from "../api/apiService.js";
import RestaurantCard from "../components/RestaurantCard.jsx";
import SkeletonCard from "../components/SkeletonCard.jsx";

export default function RestaurantList() {
  const [data, setData] = useState([]);
  const [status, setStatus] = useState("idle");

  useEffect(() => {
    setStatus("loading");
    fetchRestaurants()
      .then((res) => {
        setData(res.data);
        setStatus("success");
      })
      .catch(() => setStatus("error"));
  }, []);

  return (
    <div className="min-h-dvh flex flex-col">
      <Header title="Nearby Restaurants" />
      <main className="flex-1">
        <div className="mx-auto max-w-5xl px-4 py-6">
          {status === "loading" && (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <SkeletonCard key={i} />
              ))}
            </div>
          )}
          {status === "error" && <p className="text-red-600">Failed to load.</p>}
          {status === "success" && (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {data.map((r) => (
                <RestaurantCard key={r.id} restaurant={r} />
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
