import "./App.css";

import HeaderComponent from "./HeaderComponent";
import HeroComponent from "./HeroComponent";
import Menu from "./Menu";
import TopDishes from "./TopDishes";

function App() {
  return (
    <div className="App">
      <HeaderComponent />
      <HeroComponent/>
      <Menu />
      <TopDishes  />

    </div>
  );
}

export default App;
