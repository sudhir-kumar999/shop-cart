import Button from "@mui/material/Button";
import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import { useContext, useState } from "react";
import TextareaAutosize from "@mui/material/TextareaAutosize";
import { productContext } from "../context/ProductContext";
import { useNavigate } from "react-router-dom";
// import TroubleshootTwoToneIcon from '@mui/icons-material/TroubleshootTwoTone';
const CheckOut = () => {
  const { states } = useContext(productContext)!;
  const { cart } = states;
  console.log(cart);
  const navigate=useNavigate()
  const totalprice = states.cart
    .reduce((total, item) => {
      return total + item.price * item.qty;
    }, 0)
    .toFixed(2);
  function handleSubmit() {
    console.log(formdata);
  }
  alert("This page is under maintenance")
  const finalPrice = ((Number(totalprice) * 118) / 100).toFixed(2);
  const [formdata, setFormData] = useState({
    userName: "",
    address: "",
    price: finalPrice,
    mobile: "",
  });

  if(cart.length==0){
    navigate("/cart")
  }

  return (
    <div className="mt-29 flex justify-center items-center">
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          "& > :not(style)": { m: 1 },
        }}
      >
        <TextField
          helperText="Please enter your name"
          id="demo-helper-text-misaligned"
          label="Name"
          value={formdata.userName}
          onChange={(e) =>
            setFormData({ ...formdata, userName: e.target.value })
          }
        />
        <TextareaAutosize
          aria-label="empty textarea"
          placeholder="Enter full address"
          style={{ width: 200 }}
          value={formdata.address}
          onChange={(e) =>
            setFormData({ ...formdata, address: e.target.value })
          }
          className="border"
        />
        <TextField
          helperText="Please enter your name"
          id="demo-helper-text-misaligned"
          label="price"
          slotProps={{
            input:{
                readOnly:true
            }
          }}
          value={formdata.price +" $"}
          onChange={(e) => setFormData({ ...formdata, price: e.target.value })}
        />
        <TextField
          helperText="Please enter your name"
          id="demo-helper-text-misaligned"
          label="Mobile Number"
          onChange={(e) => setFormData({ ...formdata, mobile: e.target.value })}
        />
        <Button onClick={handleSubmit}>Submit</Button>
      </Box>
    </div>
  );
};

export default CheckOut;
