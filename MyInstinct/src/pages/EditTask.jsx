import { useDispatch } from "react-redux";
import { useParams, useNavigate } from "react-router-dom";
import { updateTask } from "../store/tasksSlice";

const EditTask = () => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const navigate = useNavigate();

  const handleUpdate = () => {
    dispatch(updateTask({ id, completed: true }));
    navigate("/");
  };

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold">Update Task Status</h2>
      <button onClick={handleUpdate} className="bg-green-500 text-white p-2 mt-3">
        Mark as Completed
      </button>
    </div>
  );
};

export default EditTask;
