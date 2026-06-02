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
import IconButton from "@mui/material/IconButton";
import Box from "@mui/material/Box";
import { toast } from 'react-toastify';
type item = {
  id: number;
  qty: number;
  title: string;
  price: number;
  brand: string;
  images: string;
};
const CartPage = () => {
  const { states, dispatch } = useContext(productContext)!;
  const navigate=useNavigate()

  const { cart } = states;
  console.log(cart);
  console.log(cart);
  if (states.cart.length == 0) {
   return <p className=" flex justify-center items-center flex-col h-screen gap-4">No items in cart, Add items to cart first
    <Button onClick={()=>navigate("/")} sx={{border:2}}>Go to Products</Button>
    </p>;
  }

  const totalprice = states.cart
    .reduce((total, item) => {
      return total + item.price * item.qty;
    }, 0)
    .toFixed(2);
  const finalPrice = ((Number(totalprice) * 118) / 100).toFixed(2);

  return (
    <div className="mt-20 m-4">
      <Grid
        container
        spacing={{ xs: 2, md: 4 }}
        columns={{ xs: 4, sm: 8, md: 12 }}
      >
        {cart.map((ele: item) => (
          <Grid key={ele.id} size={{ xs: 4, sm: 4, md: 4, lg: 3 }}>
            <Card
              sx={{
                width: "100%",
                height: "100%",
                maxWidth: "100%",
                boxShadow: "lg",
                pb: "10%",
              }}
              key={ele.id}
            >
              <CardActionArea className="flex h-[100%] gap-5">
                <CardOverflow className="flex justify-center items-center mt-0.5">
                  <AspectRatio
                    sx={{ minWidth: 90, width: "30%", height: "100%", p: 2 }}
                  >
                    <img src={ele?.images || ele.images[0]} alt="" />
                  </AspectRatio>
                </CardOverflow>
                <CardContent>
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
                    {(ele.price * ele.qty).toFixed(2)} $
                  </Typography>
                  <Typography>Quantity: {ele.qty}</Typography>
                </CardContent>
              </CardActionArea>
              <CardOverflow>
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    gap: "10%",
                  }}
                >
                  <IconButton
                    size="small"
                    disabled={ele.qty <= 1}
                    onClick={() =>{
                      toast.success("decreased by 1")

                      dispatch({
                        type: "UPDATE_QTY",
                        payload: { id: ele.id, qty: ele.qty - 1 },
                      })}
                    }
                  >
                    -
                  </IconButton>
                  <Typography>Quantity: {ele.qty}</Typography>
                  <IconButton
                    size="small"
                    disabled={ele.qty >= 10}
                    onClick={() =>{
                      toast.success("increased by 1")
                      dispatch({
                        type: "UPDATE_QTY",
                        payload: { id: ele.id, qty: ele.qty + 1 },
                      })}
                    }
                  >
                    +
                  </IconButton>
                </Box>
                <Button
                  variant="solid"
                  color="danger"
                  size="lg"
                  onClick={() => {
                    toast.error("Removed from cart")
                    dispatch({ type: "DELETE", payload: ele.id })}}
                >
                  Remove From cart
                </Button>
              </CardOverflow>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Box sx={{ mt: 4, display: "flex", flexDirection: "column" }}>
        <Box
          sx={{
            display: "flex",
            flexDirection: "row",
            justifyContent: "space-around",
          }}
        >
          <Typography>Total Price</Typography>
          <Typography>{totalprice} $</Typography>
        </Box>

        <Box
          sx={{
            display: "flex",
            flexDirection: "row",
            justifyContent: "space-around",
          }}
        >
          <Typography>Tax</Typography>
          <Typography>18%</Typography>
        </Box>
      </Box>
      <Box sx={{ my: 2, display: "flex", flexDirection: "column", gap: 5 }}>
        <Card
          sx={{
            display: "flex",
            flexDirection: "row",
            justifyContent: "space-around",
          }}
        >
          <Typography>Total</Typography>
          <Typography>{finalPrice} $</Typography>
        </Card>
        <Box sx={{ pb: 8, display: "flex", justifyContent: "center" }}>
          <Button sx={{ p: 2 }} onClick={()=>navigate("/checkout")}>Proceed To Checkout</Button>
        </Box>
      </Box>
    </div>
  );
};

export default CartPage;
