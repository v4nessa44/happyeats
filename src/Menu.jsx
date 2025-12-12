import rolls from "./assets/rolls.jpg";
import salad from "./assets/salad.jpg";
import desert from "./assets/desert.jpg";
import cake from "./assets/cake.jpg";
import sandwhich from "./assets/sandwhich.jpg";
import vegetables from "./assets/veggies.jpg";
import pasta from "./assets/pasta.jpg";
import noodles from "./assets/noodles.jpg";

const Menu = () => {
  const menu = [
    {
      name: "Rolls",
      image: rolls,
    },
    {
      name: "Salad",
      image: salad,
    },
    {
      name: "Desert",
      image: desert,
    },
    {
      name: "Cake",
      image: cake,
    },
    {
      name: "Sandwhich",
      image: sandwhich,
    },
    {
      name: "Vegetables",
      image: vegetables,
    },
    {
      name: "Pasta",
      image: pasta,
    },
    {
      name: "Noodles",
      image: noodles,
    },
  ];
  return (
    <div className="menu">
      <div className="menu-container">
        <h1>Explore our Menu</h1>
        <p>
          Choose from a diverse menu featuring a delectable array of dishes. Our
          mission is to satisfy your cravings and elevate your dining
          experience, one delicious meal at a time.
        </p>

        <ul className="menu-items">
          {menu.map((item) => {
            return (
              <li className="menu-item">
                <img src={item.image} alt="rolls" className="menu-item-one" />
                {item.name}
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
};

export default Menu;
