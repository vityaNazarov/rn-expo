import { useState } from "react";
import { ITodo } from "types/todo";

const defaultTodos: ITodo[] = [
  { id: 1, title: "Learn Expo Router", isCompleted: false },
  { id: 2, title: "Build a Todo App", isCompleted: false },
  { id: 3, title: "Profit!", isCompleted: true },
];

const useTodo = () => {
  const [todos, setTodos] = useState<ITodo[]>(defaultTodos);

  const addTodo = (title: ITodo["title"]) => {
    setTodos([...todos, { id: Number(new Date()), title, isCompleted: false }]);
  };

  const onPressDelete = (id: ITodo["id"]) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const onCheckTodo = (id: ITodo["id"]) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, isCompleted: !todo.isCompleted } : todo
      )
    );
  };

  const onUpdateTitle = (id: ITodo["id"], title: ITodo["title"]) => {
    setTodos(todos.map((todo) => (todo.id === id ? { ...todo, title } : todo)));
  };

  const completedTodos = todos.filter((todo) => todo.isCompleted).length;

  return {
    todos,
    addTodo,
    onPressDelete,
    onCheckTodo,
    onUpdateTitle,
    completedTodos,
  };
};

export default useTodo;
