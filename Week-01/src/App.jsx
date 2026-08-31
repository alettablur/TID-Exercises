import ToDoList from "./ToDoList.jsx";

function App() {
  const gabrielesToDoList = ["Finish TID exercise", "Push to GitHub"];

  return <ToDoList firstName={"Gabriele"} todos={gabrielesToDoList} />;
}

export default App;
