// src/redux/reducer.js
import { ADD_TASK, TOGGLE_TASK, EDIT_TASK, SET_FILTER } from "./actions";
import { v4 as uuidv4 } from 'uuid';

const initialState = {
  tasks: [],
  filter: "ALL" // ALL | DONE | NOT_DONE
};

const taskReducer = (state = initialState, action) => {
  switch (action.type) {
    case ADD_TASK:
      const newTask = {
        id: uuidv4(),
        description: action.payload,
        isDone: false
      };
      return { ...state, tasks: [...state.tasks, newTask] };

    case TOGGLE_TASK:
      return {
        ...state,
        tasks: state.tasks.map(task =>
          task.id === action.payload ? { ...task, isDone: !task.isDone } : task
        )
      };

    case EDIT_TASK:
      return {
        ...state,
        tasks: state.tasks.map(task =>
          task.id === action.payload.id ? { ...task, description: action.payload.newDescription } : task
        )
      };

    case SET_FILTER:
      return { ...state, filter: action.payload };

    default:
      return state;
  }
};

export default taskReducer;
