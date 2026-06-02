import { useContext } from "react";
import { productContext } from "../context/ProductContext";
import AspectRatio from "@mui/joy/AspectRatio";
import Button from "@mui/joy/Button";
import Card from "@mui/joy/Card";
import CardContent from "@mui/joy/CardContent";
import CardOverflow from "@mui/joy/CardOverflow";
import Chip from "@mui/joy/Chip";
import Typography from "@mui/joy/Typography";
import Grid from "@mui/material/Grid";
import { NavLink, useNavigate } from "react-router-dom";
import CardActionArea from "@mui/material/CardActionArea";
 import { toast } from 'react-toastify';

const Home = () => {
  const { states, addToCart } = useContext(productContext)!;
//   console.log(states);
  const navigate = useNavigate();
  if (states.loading) {
    return <p className="mt-20">Loading...</p>;
  }
  return (
    <div className="mt-20 p-4 mb-20">
      <h1 className="text-xl font-bold">Filter Based on Category</h1>
      <div className=" flex  gap-4 overflow-x-auto" mt-2>
        {!states.search && states?.categories?.map((ele) => (
          <button
            onClick={() => navigate(`/category/${ele.slug}`)}
            className=" gap-4 mt-2 border p-2 mb-4 rounded-lg"
           key={ele?.slug}>
            {ele.name}
          </button>
        ))}
      </div>

      <Grid
        container
        spacing={{ xs: 2, md: 4 }}
        columns={{ xs: 4, sm: 8, md: 12 }}
        sx={{ mt: 2 }}
      >
        {!states.loading &&
          states?.products?.map((ele) => (
            <Grid key={ele.id} size={{ xs: 4, sm: 4, md: 4, lg: 3 }}>
              <Card
                sx={{
                  width: "100%",
                  height: "100%",
                  maxWidth: "100%",
                  boxShadow: "lg",
                }}
                key={ele.id}
              >
                <CardActionArea onClick={() => navigate(`/${ele.id}`)}>
                  <CardOverflow className="flex justify-center items-center  mt-0.5">
                    <AspectRatio sx={{ minWidth: 200, width: "100%" }}>
                      <img src={ele?.thumbnail} alt="" />
                    </AspectRatio>
                  </CardOverflow>
                  <CardContent sx={{ minHeight: 120 }}>
                    <NavLink to={`/${ele.id}`}>
                      <Typography
                        sx={{
                          color: "text.primary",
                        }}
                      >
                        {ele.title}
                      </Typography>
                    </NavLink>

                    <Typography
                      level="title-lg"
                      sx={{ mt: 1, fontWeight: "xl" }}
                      endDecorator={
                        <Chip
                          component="span"
                          size="sm"
                          variant="soft"
                          color="success"
                        >
                          Lowest price
                        </Chip>
                      }
                    >
                      {ele.price} $
                    </Typography>
                    <Typography level="body-sm">
                      (Only {ele.stock} left in stock!)
                    </Typography>
                  </CardContent>
                </CardActionArea>
                <CardOverflow>
                  <Button
                    onClick={() =>{ 
                      toast.success("added to cart")
                      addToCart(ele)}}
                    variant="solid"
                    color="danger"
                    size="lg"
                  >
                    Add to Cart
                  </Button>
                </CardOverflow>
              </Card>
            </Grid>
          ))}
      </Grid>
    </div>
  );
};

export default Home;
