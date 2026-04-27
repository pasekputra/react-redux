import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getTodo, updateTodo } from "./todoListSlice";
import { useNavigate, useParams } from "react-router";

export default function UpdateTodo() {
  const params = useParams();

  //mengambil todo berdasarkan id dari params
  const todo = useSelector((state) => getTodo(state, Number(params.id)));

  const [name, setName] = useState(todo.name);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  function handleClick() {
    // mengambil name dari name
    dispatch(updateTodo({ id: todo.id, name: name }));

    // if done the page to todolist
    navigate("/todolist");
  }

  return (
    <div>
      <h1>Add Todo</h1>
      <input
        type="{text}"
        value={name}
        placeholder={"enter todo name"}
        onChange={(e) => setName(e.target.value)}
      />

      <button onClick={handleClick}>Update</button>
    </div>
  );
}
