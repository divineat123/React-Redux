import { useSelector, useDispatch } from "react-redux";
import Task from "./Task";

const ListTask = () => {
  const { tasks, filter } = useSelector((state) => state);
  const dispatch = useDispatch();

  const filteredTasks =
    filter === "done"
      ? tasks.filter((t) => t.isDone)
      : filter === "not"
      ? tasks.filter((t) => !t.isDone)
      : tasks;

  return (
    <div>
      <div>
        <button
          onClick={() => dispatch({ type: "FILTER_TASKS", payload: "all" })}
        >
          All
        </button>
        <button
          onClick={() => dispatch({ type: "FILTER_TASKS", payload: "done" })}
        >
          Done
        </button>
        <button
          onClick={() => dispatch({ type: "FILTER_TASKS", payload: "not" })}
        >
          Not Done
        </button>
      </div>
      {filteredTasks.map((task) => (
        <Task key={task.id} task={task} />
      ))}
    </div>
  );
};

export default ListTask;
