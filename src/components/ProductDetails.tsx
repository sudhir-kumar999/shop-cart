import { useContext, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { productContext } from "../context/ProductContext";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
const controller = new AbortController();
// const signal = controller.signal;


const ProductDetails = () => {
  const { id } = useParams();
  const { states, addToCart, fetchProductWithId, dispatch} = useContext(productContext)!;
    const navigate=useNavigate()
    // console.log("selected product",states.selectProduct)
  useEffect(() => {
    if (id) {

      fetchProductWithId(Number(id));
    }
    return ()=>{
        controller.abort()
        
        // console.log("abort controller called")
    }

  }, [id]);
//   console.log(id);
// console.log(states.selectProduct)

  if(states.loading){
    // console.log(states.loading)
    return <p className="mt-20">loading...</p>
  }
  const product = states.selectProduct;
  console.log(product);
  if (states.error) {
    return <p className=" flex justify-center items-center flex-col h-screen gap-4">No product found Error : {states?.error?.message}
    <Button onClick={()=>navigate("/")} sx={{border:2}}>Go to Home</Button>
    </p>;
  }

  return (
    <Box sx={{ mb: 10 }}>
      <Box
        sx={{
          display: "flex",
          gap: "2",
          mt: "80px",
          justifyContent: "center",
          alignItems: "center",
          flexDirection: "column",
        }}
      >
        {!states.loading && product && (
          <Card sx={{ maxWidth: "345" }}>
            <CardMedia
              sx={{ height: "30vh", width: "90vw", p: "50px" }}
              image={product?.thumbnail}
            />
            <CardContent></CardContent>
            <CardActions
              sx={{ display: "flex", justifyContent: "space-between" }}
            >
              <Button size="medium" className="bg-gray-200 -mt-10 font-bold">
                {product?.rating}
                {"  "}
                {"⭐"}
              </Button>
            </CardActions>
          </Card>
        )}
      </Box>

      <Box
        sx={{
          display: "flex",
          justifyCenter: "center",
          alignItems: "center",
          m: 4,
        }}
      >
        <Typography variant="h4" component="h2">
          {product?.title}
        </Typography>
      </Box>

      <Box sx={{ display: "flex", justifyContent: "space-between", m: 2 }}>
        <Typography variant="h6" component="h2">
          {product?.price} $
        </Typography>
        <Button
          size="medium"
          onClick={() => addToCart(product)}
          className="bg-gray-200 font-bold ml-4"
        >
          Add to Cart
        </Button>
      </Box>

      <Box sx={{ sm: { display: "flex" } }}>
        <Typography variant="body1" component="h2" className="m-3">
          {product?.description}

          <Typography
            variant="body1"
            // component="body1"
            className="m-3 "
            sx={{ display: "flex", flexDirection: "column" }}
          >
            <Box
              component="span"
              sx={{ color: "primary.main", fontWeight: "bold" }}
            >
              Brand Name {" :-  "} {product?.brand}
            </Box>
            <Box
              component="span"
              sx={{ color: "primary.main", fontWeight: "bold" }}
            >
              Category {" :-  "} {product?.category}
            </Box>
          </Typography>
        </Typography>
        <Box>
          <Typography variant="body1" component="h2" className="m-3">
            Product Details :
          </Typography>
          <Typography variant="body1" component="h2" className="m-3">
            <Box
              component="span"
              sx={{ color: "primary.main", fontWeight: "bold" }}
            >
              Discount{" "}
            </Box>
            {product?.discountPercentage}
          </Typography>

          <Typography variant="body1" component="h2" className="m-3">
            <Box
              component="span"
              sx={{ color: "primary.main", fontWeight: "bold" }}
            >
              Return Policy{" "}
            </Box>
            {product?.returnPolicy}
          </Typography>
          <Typography variant="body1" component="h2" className="m-3">
            <Box
              component="span"
              sx={{ color: "primary.main", fontWeight: "bold" }}
            >
              Warranty{" "}
            </Box>
            {product?.warrantyInformation}
          </Typography>
          <Typography variant="body1" component="h2" className="m-3">
            <Box
              component="span"
              sx={{ color: "primary.main", fontWeight: "bold" }}
            >
              Shipping{" "}
            </Box>
            {product?.shippingInformation}
          </Typography>
        </Box>
      </Box>
      <Typography variant="h5" component="h5" className="m-3">
        User Review
      </Typography>
      <Box>
        {product?.reviews?.map((ele, index) => (
          <Card
            sx={{ minWidth: 275 }}
            className="flex border flex-col"
            key={index}
          >
            <CardContent>
              <Typography
                gutterBottom
                sx={{ color: "text.secondary", fontSize: 14 }}
              >
                {ele.reviewerEmail}
              </Typography>
              <Typography variant="h6" component="div">
                {ele.reviewerName}
              </Typography>
              <Typography variant="body2">
                {ele.date}
                <br />
              </Typography>
              <Typography variant="body2">
                {ele.comment}
                <br />
              </Typography>
              <Typography variant="body2">
                Rating {ele.rating}
                <br />
              </Typography>
            </CardContent>
            <CardActions></CardActions>
          </Card>
        ))}
        
      </Box>
      
    </Box>
  );
};

export default ProductDetails;
