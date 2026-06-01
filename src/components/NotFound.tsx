import Button from '@mui/material/Button';
import { useNavigate } from 'react-router-dom';
const NotFound = () => {
    console.log("test")
    const navigate=useNavigate()

  return (
    <div className="">
      <p className=" flex justify-center items-center flex-col h-screen gap-4">Path not found, Go to Home
    <Button onClick={()=>navigate("/")} sx={{border:2}}>Go to Products</Button>
    </p>;
    </div>
  )
}

export default NotFound
