import React, { useState } from "react";

const Revise = () => {
  const [open, setOpen] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
  });

  const [users, setUsers] = useState([]);
  const [totalCards, setTotalCards] = useState(0);
  const [removedCards, setRemovedCards] = useState(0);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // ADD USER
  const handleSubmit = (e) => {
    e.preventDefault();

    const newUser = {
      id: Date.now(),
      ...form,
    };

    setUsers([...users, newUser]);
    setTotalCards((prev) => prev + 1);

    setForm({ name: "", email: "" });
    setOpen(false);
  };

  // DELETE USER
  const handleDelete = (id) => {
    setUsers(users.filter((u) => u.id !== id));
    setRemovedCards((prev) => prev + 1);
    setTotalCards((prev) => prev - 1);
  };

  return (
    <div className="p-6">
      {/* TOP CARDS */}
      <div className="flex gap-4 mb-6">
        <div className="bg-blue-500 text-white p-4 rounded w-40">
          <h3>Total Cards</h3>
          <p className="text-2xl">{totalCards}</p>
        </div>

        <div className="bg-red-500 text-white p-4 rounded w-40">
          <h3>Removed Cards</h3>
          <p className="text-2xl">{removedCards}</p>
        </div>
      </div>

      {/* Add Button */}
      <button
        onClick={() => setOpen(true)}
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        Add
      </button>

      {/* LIST */}
      <div className="mt-6 space-y-3">
        {users.map((user) => (
          <div
            key={user.id}
            className="border p-3 rounded flex justify-between items-center"
          >
            <div>
              <p className="font-semibold">{user.name}</p>
              <p className="text-sm text-gray-600">{user.email}</p>
            </div>

            <button
              onClick={() => handleDelete(user.id)}
              className="bg-red-600 text-white px-3 py-1 rounded"
            >
              Delete
            </button>
          </div>
        ))}
      </div>

      {/* MODAL */}
      {open && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/50">
          <div className="bg-white w-80 p-6 rounded-lg shadow-lg">
            <h2 className="text-lg font-semibold mb-4">Add User</h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                name="name"
                placeholder="Name"
                value={form.name}
                onChange={handleChange}
                className="w-full border p-2 rounded"
              />

              <input
                type="email"
                name="email"
                placeholder="Email"
                value={form.email}
                onChange={handleChange}
                className="w-full border p-2 rounded"
              />

              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="px-3 py-1 border rounded"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="bg-green-600 text-white px-3 py-1 rounded"
                >
                  Submit
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Revise;
