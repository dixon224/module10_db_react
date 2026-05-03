import Navbar from "./components/Navbar";
import CardList from "./components/CardList";
import Counter from "./components/Counter";

function App() {
  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <Counter />
      <CardList />
    </div>
  );
}

export default App;
