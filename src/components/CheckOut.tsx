import Button from "@mui/material/Button";
import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import TextareaAutosize from "@mui/material/TextareaAutosize";
import { useContext, useState } from "react";
import { productContext } from "../context/ProductContext";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const CheckOut = () => {
  const { states } = useContext(productContext)!;
  const { cart } = states;

  const navigate = useNavigate();

  if (cart.length === 0) {
    navigate("/cart");
  }

  const totalPrice = cart
    .reduce(function (total, item) {
      return total + item.price * item.qty;
    }, 0)
    .toFixed(2);

  const finalPrice = ((Number(totalPrice) * 118) / 100).toFixed(2);

  const [formData, setFormData] = useState({
    name: "",
    address: "",
    mobile: "",
  });

  function handleSubmit() {
    if (formData.name.trim() === "") {
      toast.error("Enter your name");
      return;
    }

    if (formData.address.trim() === "") {
      toast.error("Enter your address");
      return;
    }

    if (!/^[0-9]{10}$/.test(formData.mobile)) {
      toast.error("Enter valid mobile number");
      return;
    }

    toast.success("🎉 Order Placed Successfully");

    console.log({
      ...formData,
      price: finalPrice,
      cart,
    });

    setFormData({
      name: "",
      address: "",
      mobile: "",
    });

    // navigate("/");
  }

  return (
    <div className="mt-24 flex justify-center">
      <Box
        sx={{
          width: 300,
          display: "flex",
          flexDirection: "column",
          gap: 2,
        }}
      >
        <h2 style={{ textAlign: "center" }}>Checkout</h2>

        <TextField
          label="Name"
          value={formData.name}
          onChange={(e) =>
            setFormData({
              ...formData,
              name: e.target.value,
            })
          }
        />

        <TextareaAutosize
          placeholder="Enter Address"
          minRows={4}
          style={{
            width: "100%",
            padding: "10px",
            border:"1px solid gray"
          }}
          value={formData.address}
          onChange={(e) =>
            setFormData({
              ...formData,
              address: e.target.value,
            })
          }
        />

        <TextField
          label="Total Price"
          value={`$${finalPrice}`}
          slotProps={{
    input: {
      readOnly: true,
    },
  }}
        />

        <TextField
          label="Mobile Number"
          value={formData.mobile}
          onChange={(e) =>
            setFormData({
              ...formData,
              mobile: e.target.value,
            })
          }
        />

        <Button
          variant="contained"
          onClick={handleSubmit}
        >
          Place Order
        </Button>
      </Box>
    </div>
  );
};

export default CheckOut;