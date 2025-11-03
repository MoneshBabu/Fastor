import React from "react";
import { Link } from "react-router-dom";

export default function RestaurantCard({ restaurant }) {
  return (
    <Link
      to={`/detail/${restaurant.id}`}
      className="group overflow-hidden rounded-xl border border-gray-200/70 dark:border-gray-800/70 bg-white/60 dark:bg-gray-900/40 backdrop-blur shadow-sm hover:shadow-md transition transform hover:-translate-y-0.5"
    >
      <div className="aspect-[16/10] overflow-hidden bg-gray-100 dark:bg-gray-800">
        <img
          src={restaurant.imageURL}
          alt={restaurant.name}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          crossOrigin="anonymous"
        />
      </div>
      <div className="p-3">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold">{restaurant.name}</h3>
          <span className="text-xs px-2 py-1 rounded-full bg-gradient-to-r from-emerald-500/15 to-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-200/50 dark:border-emerald-800/50">
            ★ {restaurant.rating}
          </span>
        </div>
        <p className="mt-1 text-sm text-gray-600 dark:text-gray-400 overflow-hidden text-ellipsis">{restaurant.address}</p>
      </div>
    </Link>
  );
}
