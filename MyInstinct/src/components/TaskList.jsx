import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchTasks } from "../store/tasksSlice";
import { Link } from "react-router-dom";

const TaskList = () => {
  const dispatch = useDispatch();
  const { items, status } = useSelector((state) => state.tasks);

  useEffect(() => {
    dispatch(fetchTasks());
  }, [dispatch]);

  return (
    <div className="bg-white shadow-md rounded-lg p-6">
      <h2 className="text-2xl font-semibold text-gray-700 mb-4">Your Tasks</h2>

      {status === "loading" && <p className="text-gray-500">Loading tasks...</p>}

      <ul className="space-y-4">
        {items.map((task) => (
          <li
            key={task.id}
            className="bg-gray-50 border border-gray-200 p-4 rounded-lg flex justify-between items-center shadow-sm hover:shadow-md transition-shadow"
          >
            <div>
              <h3 className="text-lg font-medium">{task.title}</h3>
              <p className={`text-sm ${task.completed ? "text-green-600" : "text-red-500"}`}>
                {task.completed ? "✔ Completed" : "❌ Pending"}
              </p>
            </div>
            <Link to={`/edit/${task.id}`} className="text-blue-500 hover:underline">
              Edit
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TaskList;
