import axios from "axios";
import React, { useEffect, useRef, useState } from "react";
import TodoCard from "./components/TodoCard";
import Loader from "./components/Loader";
let firebaseURL =
  "https://frontend-cohort-fcaf2-default-rtdb.asia-southeast1.firebasedatabase.app/";

function App() {
  let taskInput = useRef(null);
  const [todos, setTodos] = useState([]);
  const [formStatus, setFormStatus] = useState(false);
  function handleSubmit() {
    setFormStatus(true);
    let task = taskInput.current.value;
    axios
      .post(`${firebaseURL}todo.json`, {
        title: task,
      })
      .then(() => {
        setFormStatus(false);
      });
  }

  function fetchTodos() {
    const tempTodo = [];
    axios.get(`${firebaseURL}todo.json`).then((todos) => {
      for (let key in todos.data) {
        let todo = {
          id: key,
          ...todos.data[key],
        };
        tempTodo.push(todo);
      }
      setTodos(tempTodo);
      fetchTodos();
    });
  }

  useEffect(() => {
    fetchTodos();
  }, []);

  function handleDelete(id) {
    axios.delete(`${firebaseURL}todo/${id}.json`).then(() => {
      // console.log("deleted...");
      fetchTodos();
    });
  }

  return (
    <>
      <div className="mt-16 mx-auto w-[400px]">
        <h1 className="text-xl font-bold">
          Manage your tasks{" "}
          <span className="text-[16px] text-neutral-500 font-medium">
            @prajakta
          </span>
        </h1>
        <p className="text-sm text-neutral-500">
          Lorem ipsum dolor sit amet, consectetur adipisicing elit. Molestiae
          animi debitis maxime!
        </p>
        <input
          type="text"
          ref={taskInput}
          placeholder="Add task i.e learn hooks etc."
          className="px-5 py-2 border border-neutral-200 text-[16px] placeholder:text-sm focus:outline-none w-full my-2 rounded-lg"
        />
        <button
          onClick={handleSubmit}
          className="bg-purple-100 border border-purple-400 text-sm font-medium px-5 py-2 rounded-lg cursor-pointer mt-2 flex items-center gap-2"
        >
          Create task {!formStatus ? "" : <Loader />}
        </button>

        <div className="mt-12">
          {todos.map((todo) => (
            <TodoCard
              title={todo.title}
              key={todo.id}
              handleDelete={handleDelete}
              id={todo.id}
            />
          ))}
        </div>
      </div>
    </>
  );
}

export default App;
