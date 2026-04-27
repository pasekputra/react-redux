import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { Provider } from "react-redux";
import { BrowserRouter, Route, Routes } from "react-router";
import { configureStore } from "@reduxjs/toolkit";
import { counterSlice } from "./counterSlice.jsx";
import Counter from "./Counter.jsx";
import { todoListSlice } from "./todoListSlice.jsx";
import ListTodo from "./ListTodo.jsx";
import UpdateTodo from "./UpdateTodo.jsx";
import AddTodo from "./addTodo.jsx";

const store = configureStore({
  reducer: {
    // took the reducer from counterSlice
    counter: counterSlice.reducer,

    // took the reducer from todoListSlice
    todoList: todoListSlice.reducer,
  },
});

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Provider store={store}>
      <BrowserRouter>
        <Routes>
          <Route path={"/todolist"} element={<ListTodo />} />
          <Route path={"/todolist/add"} element={<AddTodo />} />
          <Route path={"/todolist/:id/edit"} element={<UpdateTodo />} />

          <Route path="/" element={<App />} />
          <Route
            path="/counter"
            element={
              <>
                <Counter />
                <Counter />
              </>
            }
          />
        </Routes>
      </BrowserRouter>
    </Provider>
  </StrictMode>
);
