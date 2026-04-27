import { createSlice } from "@reduxjs/toolkit";

let id = 0;

export const todoListSlice = createSlice({
  name: "todoList",
  initialState: [],
  reducers: {
    addTodo: (state, action) => {
      // save value name from action.playload to state
      const { name } = action.payload;
      state.push({ name, id: id++ });
    },

    removeTodo: (state, action) => {
      // took the id from action.payload
      const { id } = action.payload;
      // find the index of the todo with the given id
      const index = state.findIndex((todo) => todo.id === id);

      //   if get the id
      if (index !== -1) {
        // for remove one data
        state.splice(index, 1);
      }
    },

    updateTodo: (state, action) => {
      // ttok the name and id from
      const { id, name } = action.payload;
      //   took the todo with the id
      const todo = state.find((todo) => todo.id === id);

      //   if there is a todo
      if (todo) {
        todo.name = name;
      }
    },
  },

  selectors: {
    // took the getTodo selector
    getTodo: (state, id) => {
      // return the todo with the given id

      return state.find((todo) => todo.id === id);
    },
  },
});

// took the add, remove, and apdate from todoListSlice.actions
export const { addTodo, removeTodo, updateTodo } = todoListSlice.actions;

// took the todoListSlice.selectors
export const { getTodo } = todoListSlice.selectors;
