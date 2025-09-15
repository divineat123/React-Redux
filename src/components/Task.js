import { useDispatch } from "react-redux";
import { useState } from "react";

const Task = ({ task }) => {
  const dispatch = useDispatch();
  const [editMode, setEditMode] = useState(false);
  const [newText, setNewText] = useState(task.description);

  return (
    <div>
      {editMode ? (
        <>
          <input value={newText} onChange={(e) => setNewText(e.target.value)} />
          <button
            onClick={() => {
              dispatch({
                type: "EDIT_TASK",
                payload: { id: task.id, description: newText },
              });
              setEditMode(false);
            }}
          >
            Save
          </button>
        </>
      ) : (
        <>
          <span style={{ textDecoration: task.isDone ? "line-through" : "" }}>
            {task.description}
          </span>
          <button onClick={() => setEditMode(true)}>Edit</button>
          <input
            type="checkbox"
            checked={task.isDone}
            onChange={() => dispatch({ type: "TOGGLE_TASK", payload: task.id })}
          />
        </>
      )}
    </div>
  );
};

export default Task;
