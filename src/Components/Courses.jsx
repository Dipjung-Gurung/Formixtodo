import { useFormik } from "formik";
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { addcourse, updatecourse } from "../Slice/slice";
import { useNavigate, useParams } from "react-router-dom";
import { MdSchool } from "react-icons/md";

const Courses = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams();
  const isEditMode = Boolean(id);
  const existingCourse = useSelector((state) => state.course.item.find((c) => c.id === id));

  const formik = useFormik({
    enableReinitialize: true,
    initialValues: existingCourse
      ? {
          name: existingCourse.name,
          description: existingCourse.description,
          rating: existingCourse.rating,
          price: existingCourse.price,
        }
      : {
          name: "",
          description: "",
          rating: "",
          price: "",
        },

    onSubmit: (values, { resetForm }) => {
      if (isEditMode) {
        dispatch(
          updatecourse({
            id,
            ...values,
          }),
        );
      } else {
        dispatch(
          addcourse({
            id: crypto.randomUUID(),
            ...values,
          }),
        );
        resetForm();
      }

      setTimeout(() => {
        navigate("/newcomponent");
      }, 2000);
    },
  });

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-lg bg-white rounded-2xl shadow-xl p-8">
        <h2 className="text-3xl font-bold text-center mb-6 flex items-center gap-2 justify-center">
          <MdSchool />
          {isEditMode ? "Edit Course" : "Add Course"}
        </h2>

        <form onSubmit={formik.handleSubmit} className="space-y-5">
          <input
            name="name"
            value={formik.values.name}
            onChange={formik.handleChange}
            placeholder="Course name"
            className="w-full p-3 border rounded-lg"
          />

          <textarea
            name="description"
            value={formik.values.description}
            onChange={formik.handleChange}
            placeholder="Description"
            className="w-full p-3 border rounded-lg"
          />

          <input
            name="rating"
            type="number"
            value={formik.values.rating}
            onChange={formik.handleChange}
            placeholder="Rating"
            className="w-full p-3 border rounded-lg"
          />

          <input
            name="price"
            value={formik.values.price}
            onChange={formik.handleChange}
            placeholder="Price"
            className="w-full p-3 border rounded-lg"
          />

          <button
            type="submit"
            className="w-full bg-black text-white py-3 rounded-lg cursor-pointer"
          >
            {isEditMode ? "Update Course" : "Create Course"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Courses;
