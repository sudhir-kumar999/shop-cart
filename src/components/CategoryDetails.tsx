import { useNavigate, useParams } from "react-router-dom";
import { useContext, useEffect } from "react";
import { productContext } from "../context/ProductContext";
import AspectRatio from "@mui/joy/AspectRatio";
import Button from "@mui/joy/Button";
import Card from "@mui/joy/Card";
import CardContent from "@mui/joy/CardContent";
import CardOverflow from "@mui/joy/CardOverflow";
import Chip from "@mui/joy/Chip";
import Typography from "@mui/joy/Typography";
import Grid from "@mui/material/Grid";
import { NavLink } from "react-router-dom";
import CardActionArea from "@mui/material/CardActionArea";
 import { toast } from 'react-toastify';

const CategoryDetails = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { states, fetchCategoryProduct, addToCart } =
    useContext(productContext)!;
  const { category_data, loading } = states;

  useEffect(() => {
    if (slug) {
      fetchCategoryProduct(slug);
    }
  }, [slug]);

  


  if (loading) {
    return <p className="mt-20">Loading...</p>;
  }
  if(category_data.length==0){
     return <p className=" flex justify-center items-center flex-col h-screen gap-4">No category found enter correct category name
        <Button onClick={()=>navigate("/category")} sx={{border:2}}>Go to Categories</Button>
        </p>;
  }
  return (
    <div className="mt-20 p-4 mb-20">
      <Grid
        container
        spacing={{ xs: 2, md: 4 }}
        columns={{ xs: 4, sm: 8, md: 12 }}
      >
        {!states.loading &&
          category_data?.map((ele) => (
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
                  {/* <Item> */}
                  <CardOverflow className="flex justify-center items-center mt-0.5">
                    <AspectRatio sx={{ minWidth: 200, width: "100%" }}>
                      <img src={ele?.thumbnail} alt="" />
                    </AspectRatio>
                  </CardOverflow>
                  {/* </Item> */}
                  <CardContent sx={{ minHeight: 120 }}>
                    <Typography level="body-xs">{ele.title}</Typography>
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
                    onClick={() => {
                      toast.success("added to cart")
                      addToCart(ele)}}
                    variant="solid"
                    color="danger"
                    size="lg"
                  >
                    Add to cart
                  </Button>
                </CardOverflow>
              </Card>
            </Grid>
          ))}
      </Grid>
    </div>
  );
};

export default CategoryDetails;
