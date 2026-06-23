import './App.css';
import dishes from "./dishes.json";
import { ListDishes } from './Components/ListDishes/ListDishes';

function App() {

  return (
    <>
      <ListDishes dishes={dishes}/>
    </>
  )
}

export default App
