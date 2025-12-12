import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";
import noodles from "./assets/noodles.jpg";

const TopDishes = () => {
  const topDishes = [
    {
      image: noodles,
      title: "Asian Noodles",
      description:
        " A comforting bowl of soft, flavorful noodles infused with aromatic spices and vibrant veggies.",
      price: "$12",
    },
    {
      image: noodles,
      title: "Asian Noodles",
      description:
        " A comforting bowl of soft, flavorful noodles infused with aromatic spices and vibrant veggies.",
      price: "$12",
    },
    {
      image: noodles,
      title: "Asian Noodles",
      description:
        " A comforting bowl of soft, flavorful noodles infused with aromatic spices and vibrant veggies.",
      price: "$12",
    },
    {
      image: noodles,
      title: "Asian Noodles",
      description:
        " A comforting bowl of soft, flavorful noodles infused with aromatic spices and vibrant veggies.",
      price: "$12",
    },
    {
      image: noodles,
      title: "Asian Noodles",
      description:
        " A comforting bowl of soft, flavorful noodles infused with aromatic spices and vibrant veggies.",
      price: "$12",
    },
  ];
  return (
    <div className="dish">
      <h1 className="dish-title">Top dishes near you</h1>

      <div className="dish-container">
        {topDishes.map((dish) => {
          return (
            <Card sx={{ maxWidth: 250 }}>
              <CardMedia
                sx={{ height: 140 }}
                image={dish.image}
                title={dish.title}
              />

              <CardContent>
                <Typography gutterBottom variant="h5" component="div">
                  {dish.title}
                </Typography>
                <Typography variant="body2" sx={{ color: "text.secondary" }}>
                  {dish.description}
                </Typography>
                <p>{dish.price}</p>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
};

export default TopDishes;
