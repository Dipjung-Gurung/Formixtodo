import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { deletecourse, completeCourse } from "../Slice/slice";
import { useNavigate } from "react-router-dom";

const CoursesCards = () => {
  const courses = useSelector((state) => state.course.item);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold text-center mb-8">
        Added Courses
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {courses.map((item) => (
          <div
            key={item.id}
            className="p-5 shadow rounded-xl border"
          >
            <h2 className="font-bold">{item.name}</h2>

            <p className="text-gray-500 text-sm">
              {item.description}
            </p>

            <div className="flex justify-between mt-3">
              <span>{item.rating}</span>
              <span>${item.price}</span>
            </div>

            <button
              onClick={() => dispatch(completeCourse(item.id))}
              className="w-full mt-3 bg-green-600 text-white py-2 rounded"
            >
              {item.completed ? "Completed" : "Complete"}
            </button>

            <button
              onClick={() =>
                navigate(`/courses/${item.id}`)
              }
              className="w-full mt-2 bg-blue-600 text-white py-2 rounded"
            >
              Edit
            </button>

            <button
              onClick={() => dispatch(deletecourse(item.id))}
              className="w-full mt-2 bg-red-500 text-white py-2 rounded"
            >
              
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CoursesCards;