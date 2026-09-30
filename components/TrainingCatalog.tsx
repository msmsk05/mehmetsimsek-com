"use client";

import { useState } from "react";
import {
  featuredTraining,
  trainingCategoryFilters,
  type TrainingCategoryFilter,
} from "@/lib/training";

export default function TrainingCatalog() {
  const [activeFilter, setActiveFilter] =
    useState<TrainingCategoryFilter>("All");

  const visibleTraining =
    activeFilter === "All"
      ? featuredTraining
      : featuredTraining.filter((course) =>
          course.categories.includes(activeFilter),
        );

  return (
    <>
      <div
        aria-label="Filter featured training by category"
        className="mb-8 flex flex-wrap gap-2"
        role="group"
      >
        {trainingCategoryFilters.map((category) => {
          const isActive = activeFilter === category;

          return (
            <button
              key={category}
              type="button"
              aria-pressed={isActive}
              onClick={() => setActiveFilter(category)}
              className={
                isActive
                  ? "min-h-11 rounded-full border border-blue-600 bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
                  : "min-h-11 rounded-full border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-600 transition hover:border-blue-200 hover:text-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
              }
            >
              {category}
            </button>
          );
        })}
      </div>

      <div aria-live="polite" className="sr-only">
        Showing {visibleTraining.length} training offerings
        {activeFilter === "All" ? "" : ` in ${activeFilter}`}.
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
        {visibleTraining.map((course, index) => (
          <article
            key={course.id}
            className="rounded-2xl border border-gray-200 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg md:p-7"
          >
            <div className="flex items-start justify-between gap-4">
              <span className="text-sm font-semibold text-blue-600">
                {String(index + 1).padStart(2, "0")}
              </span>
              {course.level && (
                <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-600">
                  {course.level}
                </span>
              )}
            </div>

            <h3 className="mt-4 text-xl font-semibold tracking-tight text-gray-900">
              {course.title}
            </h3>
            <p className="mt-3 leading-relaxed text-gray-500">
              {course.description}
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {course.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-gray-200 bg-gray-50 px-3 py-1 text-xs font-medium text-gray-600"
                >
                  {tag}
                </span>
              ))}
            </div>

            <p className="mt-5 border-t border-gray-100 pt-4 text-sm leading-relaxed text-gray-500">
              <span className="font-semibold text-gray-700">Key topics: </span>
              {course.topics.join(" · ")}
            </p>
          </article>
        ))}
      </div>
    </>
  );
}
