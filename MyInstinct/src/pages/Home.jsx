import TaskList from "../components/TaskList";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white py-6 text-center shadow-md">
        <h1 className="text-3xl font-bold">📝 Task Manager</h1>
        <p className="text-lg opacity-90 mt-1">Stay organized and boost productivity</p>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto mt-6 p-4">
        <TaskList />
      </main>

      {/* Floating Add Task Button */}
      <Link
        to="/add"
        className="fixed bottom-6 right-6 bg-blue-600 text-white px-5 py-3 rounded-full shadow-lg text-lg font-semibold hover:bg-blue-700 transition-transform transform hover:scale-105"
      >
        ➕ Add Task
      </Link>
    </div>
  );
};

export default Home;
