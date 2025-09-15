import { createStore } from "redux";

const initialState = {
  tasks: [],
};

// Reducer
const reducer = (state = initialState, action) => {
  switch (action.type) {
    case "ADD_TASK":
      return { ...state, tasks: [...state.tasks, action.payload] };
    case "TOGGLE_TASK":
      return {
        ...state,
        tasks: state.tasks.map((t) =>
          t.id === action.payload ? { ...t, isDone: !t.isDone } : t
        ),
      };
    case "EDIT_TASK":
      return {
        ...state,
        tasks: state.tasks.map((t) =>
          t.id === action.payload.id
            ? { ...t, description: action.payload.description }
            : t
        ),
      };
    case "FILTER_TASKS":
      return { ...state, filter: action.payload };
    default:
      return state;
  }
};

const store = createStore(reducer);
export default store;
