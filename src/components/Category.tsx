import { useContext } from "react";
import { productContext } from "../context/ProductContext";
import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import { useNavigate } from "react-router-dom";
const Category = () => {
  const { states } = useContext(productContext)!;
  const navigate=useNavigate()
  const { categories, loading, curr_cat } = states;
  console.log(loading);
  console.log(categories);
  console.log(curr_cat);
  if(states.loading){
    return <p className="mt-20">Loading...</p>
  }
  return (
    <Box sx={{ p: 2, pt: 10 ,pb:8}}>
      <Grid
        container
        spacing={2}
        sx={{ display: "flex", justifyContent: "center" }}
      >
        {categories.map((ele) => (
          <Grid size={{xs:12,sm:6, md:5 ,lg:3}} key={ele.slug}>
          <Card sx={{ minWidth: 275 }}>
            <CardContent>
               <Typography variant="h5"  >{ele.name}</Typography>
              <Typography variant="body2" component="div">{ele.slug}</Typography>
              
            </CardContent>
            <CardActions>
              <Button size="small" variant="contained" onClick={()=>navigate(`/category/${ele.slug}`)}>View Products</Button>
            </CardActions>
          </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default Category;
