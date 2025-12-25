import { useEffect, useState } from "react";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import { MdOutlineDone, MdModeEditOutline } from "react-icons/md";
import { IoClose, IoClipboardOutline } from "react-icons/io5";
import { FaTrash } from "react-icons/fa6";

function App() {
  const [newTodo, setNewTodo] = useState("");
  const [todos, setTodos] = useState([]);
  const [editingTodo, setEditingTodo] = useState(null);
  const [editedText, setEditedText] = useState("");

  /* ================= API ================= */

  useEffect(() => {
    axios.get("/api/todos").then((res) => setTodos(res.data));
  }, []);

  const addTodo = async (e) => {
    e.preventDefault();
    if (!newTodo.trim()) return;
    const res = await axios.post("/api/todos", { text: newTodo });
    setTodos([...todos, res.data]);
    setNewTodo("");
  };

  const deleteTodo = async (id) => {
    await axios.delete(`/api/todos/${id}`);
    setTodos(todos.filter((t) => t._id !== id));
  };

  const toggleTodo = async (id) => {
    const todo = todos.find((t) => t._id === id);
    const res = await axios.patch(`/api/todos/${id}`, {
      completed: !todo.completed,
    });
    setTodos(todos.map((t) => (t._id === id ? res.data : t)));
  };

  const saveEdit = async (id) => {
    const res = await axios.patch(`/api/todos/${id}`, { text: editedText });
    setTodos(todos.map((t) => (t._id === id ? res.data : t)));
    setEditingTodo(null);
  };

  const activeTodos = todos.filter((t) => !t.completed);
  const completedTodos = todos.filter((t) => t.completed);

  /* ================= ANIMATIONS ================= */

  const itemVariants = {
    hidden: { opacity: 0, y: 20, scale: 0.95 },
    visible: { opacity: 1, y: 0, scale: 1 },
    exit: { opacity: 0, y: -20, scale: 0.9 },
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 via-blue-100 to-pink-100 flex items-center justify-center p-4">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl w-full max-w-lg p-8"
      >
        <motion.h1
          animate={{ rotate: [0, 2, -2, 0] }}
          transition={{ repeat: Infinity, duration: 6 }}
          className="text-4xl font-extrabold text-center bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-8"
        >
          ⚡ Crazy Task Manager
        </motion.h1>

        {/* ADD */}
        <motion.form
          whileHover={{ scale: 1.02 }}
          onSubmit={addTodo}
          className="flex gap-2 border rounded-xl p-2 mb-6 bg-white shadow-inner"
        >
          <input
            value={newTodo}
            onChange={(e) => setNewTodo(e.target.value)}
            placeholder="What chaos today?"
            className="flex-1 px-3 py-2 outline-none"
          />
          <motion.button
            whileTap={{ scale: 0.85 }}
            className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-4 rounded-lg"
          >
            Add
          </motion.button>
        </motion.form>

        {/* ACTIVE */}
        <h2 className="font-semibold mb-3 flex items-center gap-2">
          <IoClipboardOutline /> Active
        </h2>

        <AnimatePresence>
          {activeTodos.map((todo) => (
            <motion.div
              key={todo._id}
              variants={itemVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              layout
              whileHover={{ scale: 1.02, rotate: -0.3 }}
              className="flex justify-between items-center bg-white rounded-xl p-3 mb-3 shadow-md"
            >
              {editingTodo === todo._id ? (
                <div className="flex gap-2 w-full">
                  <input
                    value={editedText}
                    onChange={(e) => setEditedText(e.target.value)}
                    className="flex-1 border rounded-lg px-3"
                  />
                  <motion.button
                    whileTap={{ scale: 0.8 }}
                    onClick={() => saveEdit(todo._id)}
                    className="bg-green-500 text-white p-2 rounded-lg"
                  >
                    <MdOutlineDone />
                  </motion.button>
                  <button
                    onClick={() => setEditingTodo(null)}
                    className="bg-gray-200 p-2 rounded-lg"
                  >
                    <IoClose />
                  </button>
                </div>
              ) : (
                <>
                  <div className="flex items-center gap-3">
                    <motion.button
                      whileTap={{ scale: 0.6, rotate: 180 }}
                      onClick={() => toggleTodo(todo._id)}
                      className="h-6 w-6 border rounded-full"
                    />
                    <span className="font-medium">{todo.text}</span>
                  </div>
                  <div className="flex gap-2">
                    <motion.button
                      whileTap={{ scale: 0.7 }}
                      onClick={() => setEditingTodo(todo._id)}
                      className="text-blue-500"
                    >
                      <MdModeEditOutline />
                    </motion.button>
                    <motion.button
                      whileTap={{ scale: 0.7 }}
                      onClick={() => deleteTodo(todo._id)}
                      className="text-red-500"
                    >
                      <FaTrash />
                    </motion.button>
                  </div>
                </>
              )}
            </motion.div>
          ))}
        </AnimatePresence>

        {/* COMPLETED */}
        <h2 className="font-semibold mt-8 mb-3 flex items-center gap-2">
          <MdOutlineDone className="text-green-500" /> Completed
        </h2>

        <AnimatePresence>
          {completedTodos.map((todo) => (
            <motion.div
              key={todo._id}
              layout
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="flex justify-between items-center bg-green-50 rounded-xl p-3 mb-3"
            >
              <div className="flex items-center gap-3">
                <motion.button
                  whileTap={{ scale: 0.6 }}
                  onClick={() => toggleTodo(todo._id)}
                  className="h-6 w-6 bg-green-500 text-white rounded-full flex items-center justify-center"
                >
                  <MdOutlineDone size={14} />
                </motion.button>
                <span className="line-through text-gray-400">
                  {todo.text}
                </span>
              </div>
              <motion.button
                whileTap={{ scale: 0.7 }}
                onClick={() => deleteTodo(todo._id)}
                className="text-red-500"
              >
                <FaTrash />
              </motion.button>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}

export default App;
