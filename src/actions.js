// Action Types
export const ADD_TODO = 'ADD_TODO';
export const DELETE_TODO = 'DELETE_TODO';

// Action Creators
export const addToDo = (text) => {
  return {
    type: ADD_TODO,
    payload: {
      id: Date.now(), // Simple unique ID generation
      text,
    },
  };
};

export const deleteToDo = (id) => {
  return {
    type: DELETE_TODO,
    payload: id,
  };
};
