import { useState } from 'react';
import { v4 as uuidv4 } from 'uuid';

// Placeholder for Navbar component as it was not provided and should not be changed.
function Navbar() {
  return (
    <nav className="bg-violet-800 text-white p-4">
      <div className="container mx-auto flex justify-between items-center">
        <div className="text-2xl font-bold">My Todos</div>
        {/* You can add more navigation items here if needed */}
      </div>
    </nav>
  );
}

function App() {
  const [todos, setTodos] = useState([]); // stores all todos
  const [todo, setTodo] = useState('');   // current input
  const [editId, setEditId] = useState(null); // for edit mode

  // Handles changes to the input field
  const handleChange = (e) => {
    setTodo(e.target.value);
  };

  // Handles adding a new todo or updating an existing one
  const handleAddOrUpdate = () => {
    if (!todo.trim()) return; // prevent empty todo

    if (editId) {
      // Update only the todo with the matching editId
      const updatedTodos = todos.map((item) =>
        item.id === editId ? { ...item, todo } : item
      );
      setTodos(updatedTodos);
      setEditId(null); // exit edit mode
    } else {
      // Add a new todo
      setTodos([...todos, { id: uuidv4(), todo, isCompleted: false }]);
    }

    setTodo(''); // clear input
  };

  // Handles deleting a todo
  const handleDelete = (id) => {
    setTodos(todos.filter((item) => item.id !== id));
  };

  // Handles entering edit mode for a specific todo
  const handleEdit = (id) => {
    const selectedTodo = todos.find((item) => item.id === id);
    if (selectedTodo) {
      setTodo(selectedTodo.todo);
      setEditId(id); // enter edit mode
    }
  };

  // Handles toggling the completion status of a todo
  const handleCheck = (e) => {
    const id = e.target.name;
    const updatedTodos = todos.map((item) =>
      item.id === id ? { ...item, isCompleted: !item.isCompleted } : item
    );
    setTodos(updatedTodos);
  };

  return (
    <>
      {/* Navbar component - untouched as per instructions */}
      <Navbar />

      {/* Main container for the todo application */}
      <div className="container mx-auto my-8 p-8 bg-gradient-to-br from-purple-200 to-violet-300 rounded-3xl shadow-2xl min-h-[80vh] font-inter">
        {/* Section for adding/editing todos */}
        <div className="addtodo mb-10 p-6 bg-white rounded-2xl shadow-lg">
          <h2 className="text-3xl font-extrabold text-gray-800 mb-6 text-center">
            {editId ? 'Edit Your Task' : 'Add a New Task'}
          </h2>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <input
              onChange={handleChange}
              value={todo}
              type="text"
              placeholder="What needs to be done?"
              className="flex-grow w-full sm:w-auto h-12 px-5 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-500 text-lg text-gray-700 placeholder-gray-400 shadow-sm"
            />
            <button
              onClick={handleAddOrUpdate}
              className="w-full sm:w-auto px-8 py-3 bg-violet-700 text-white font-semibold text-lg rounded-xl shadow-md hover:bg-violet-800 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:ring-offset-2 transition-all duration-200 ease-in-out transform hover:scale-105"
            >
              {editId ? 'Update Task' : 'Add Task'}
            </button>
          </div>
        </div>

        {/* Section for displaying existing todos */}
        <h2 className="text-3xl font-extrabold text-gray-800 mb-6 text-center">Your Tasks</h2>
        <div className="todos grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {todos.length === 0 && (
            <div className="col-span-full text-center text-gray-600 text-xl py-10">
              No tasks yet! Add one above.
            </div>
          )}
          {todos.map((item) => (
            <div
              key={item.id}
              className="todo flex flex-col sm:flex-row items-center justify-between p-5 bg-white rounded-2xl shadow-lg border border-gray-100 transition-all duration-200 ease-in-out hover:shadow-xl"
            >
              <div className="flex items-center gap-3 mb-4 sm:mb-0 w-full sm:w-auto">
                <input
                  type="checkbox"
                  name={item.id}
                  checked={item.isCompleted}
                  onChange={handleCheck}
                  className="form-checkbox h-6 w-6 text-violet-600 rounded-md focus:ring-violet-500 cursor-pointer"
                />
                <span className={`text-lg font-medium text-gray-700 ${item.isCompleted ? 'line-through text-gray-500' : ''}`}>
                  {item.todo}
                </span>
              </div>
              <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto justify-end mt-4 sm:mt-0">
                <button
                  onClick={() => handleEdit(item.id)}
                  className="px-5 py-2 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all duration-200 ease-in-out transform hover:scale-105"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(item.id)}
                  className="px-5 py-2 bg-red-600 text-white font-semibold rounded-lg shadow-md hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 transition-all duration-200 ease-in-out transform hover:scale-105"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default App;
