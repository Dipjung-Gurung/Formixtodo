import React from "react";
import { useSelector } from "react-redux";

const CoursesCards = () => {
  const courses = useSelector((state) => state.course.item);

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <h2 className="text-3xl font-extrabold text-center text-gray-800 mb-10">
        Courses
      </h2>

      <div className="grid gap-6 grid-cols-3 max-w-6xl mx-auto">
        {courses.map((item) => (
          <div
            key={item.id}
            className="group bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden cursor-pointer"
          >
        
            <div className="p-5">
              <h2 className="text-lg font-bold text-gray-800">
                {item.name}
              </h2>

              <p className="text-gray-500 text-sm mt-2 line-clamp-3">
                {item.description}
              </p>

              <div className="flex items-center justify-between mt-5">
                <div className="flex items-center gap-1 text-yellow-500 font-medium">
                <span className="text-gray-700">{item.rating}</span>
                </div>

                <div className="text-lg font-bold text-gray-900">
                  ${item.price}
                </div>
              </div>

              <div className="mt-5">
                <button className="w-full py-2 rounded-lg bg-black text-white cursor-pointer">
                  View Course
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CoursesCards;