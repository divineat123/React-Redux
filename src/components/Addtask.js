import { useState } from "react";
import { useDispatch } from "react-redux";

const AddTask = () => {
  const [text, setText] = useState("");
  const dispatch = useDispatch();

  const addTask = () => {
    if (text.trim() === "") return;
    dispatch({
      type: "ADD_TASK",
      payload: { id: Date.now(), description: text, isDone: false },
    });
    setText("");
  };

  return (
    <div>
      <input value={text} onChange={(e) => setText(e.target.value)} />
      <button onClick={addTask}>Add</button>
    </div>
  );
};

export default AddTask;
