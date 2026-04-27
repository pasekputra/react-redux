import { useState } from "react";
import { useDispatch } from "react-redux";
import { addTodo } from "./todoListSlice";
import { useNavigate } from "react-router";

export default function AddTodo() {
  const [name, setName] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();

  function handleClick() {
    dispatch(addTodo({ name: name }));
    navigate("/todoList"); // pastikan path sesuai dengan route kamu
  }

  return (
    <div>
      <h1>Add Todo</h1>
      <input
        type="text"
        placeholder="enter todo name"
        onChange={(e) => setName(e.target.value)}
      />
      <button onClick={handleClick}>Add</button>
    </div>
  );
}
