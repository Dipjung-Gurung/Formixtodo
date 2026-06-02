import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { deletecourse, completeCourse } from "../Slice/slice";
import { useNavigate } from "react-router-dom";
import {
  MdDelete,
  MdEdit,
  MdIncompleteCircle,
  MdRampRight,
  MdRateReview,
  MdSchool,
} from "react-icons/md";
import { FaCheckCircle, FaClock } from "react-icons/fa";

const Newcomponent = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const courses = useSelector((state) => state.course.item);

  return (
    <div className="p-5">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <MdSchool />
          Courses
        </h1>

        <button
          onClick={() => navigate("/courses")}
          className="bg-black text-white px-5 py-2 rounded-xl cursor-pointer flex items-center gap-2"
        >
          <MdSchool />
          Add Course
        </button>
      </div>

      <div className="mt-6 overflow-x-auto shadow-lg rounded-xl">
        <table className="w-full">
          <thead className="bg-black text-white">
            <tr>
              <th className="p-4 text-left">Course Name</th>
              <th className="p-4 text-left">Description</th>
              <th className="p-4 text-left">Rating</th>
              <th className="p-4 text-left">Price</th>
              <th className="p-4 text-left">Status</th>
              <th className="p-4 text-left">Action</th>
            </tr>
          </thead>

          <tbody>
            {courses.map((course) => (
              <tr key={course.id} className="hover:bg-gray-100 cursor-pointer">
                <td className="p-4">{course.name}</td>
                <td className="p-4">{course.description}</td>
                <td className="p-4 flex items-center gap-2">
                  <MdRateReview />
                  {course.rating}
                </td>
                <td className="p-4">${course.price}</td>

                <td className="p-4 cursor-pointer ">
                  {course.completed ? (
                    <span className="text-green-600 flex items-center gap-2">
                      <FaCheckCircle />
                      Completed
                    </span>
                  ) : (
                    <span className="text-gray-500 flex items-center gap-2">
                      <FaClock />
                      Pending
                    </span>
                  )}
                </td>

                <td className="p-4">
                  <div className="flex gap-2">
                    <button
                      disabled={course.completed}
                      onClick={() => dispatch(completeCourse(course.id))}
                      className={`px-3 py-1 rounded flex items-center gap-2 text-white ${
                        course.completed
                          ? "bg-gray-400 cursor-not-allowed"
                          : "bg-green-600 cursor-pointer"
                      }`}
                    >
                      <MdIncompleteCircle />
                      {course.completed ? "Completed" : "Complete"}
                    </button>

                    <button
                      onClick={() => navigate(`/courses/${course.id}`)}
                      className="bg-black text-white px-3 py-1 rounded cursor-pointer flex items-center gap-2"
                    >
                      <MdEdit />
                      Edit
                    </button>

                    <button
                      onClick={() => dispatch(deletecourse(course.id))}
                      className="bg-red-500 text-white px-3 py-1 rounded cursor-pointer flex items-center gap-2"
                    >
                      <MdDelete />
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Newcomponent;
