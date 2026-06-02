import { Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './components/Home'
import Category from './components/Category'
import CartPage from './components/CartPage'
import ProductDetails from './components/ProductDetails'
import CategoryDetails from './components/CategoryDetails'
import SearchPage from './components/SearchPage'
import NotFound from './components/NotFound'
import CheckOut from './components/CheckOut'
 import { ToastContainer } from 'react-toastify';


const App = () => {
  return (
    <div>
      <Navbar/>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/:id" element={<ProductDetails/>} />
        <Route path="/category" element={<Category/>} />
        <Route path="/category/:slug" element={<CategoryDetails/>} />
        <Route path="/cart" element={<CartPage/>} />
        <Route path="/search" element={<SearchPage/>} />
        <Route path="/checkout" element={<CheckOut/>}/>
        <Route path="*" element={<NotFound/>}/>
      </Routes>
      <ToastContainer/>
    </div>
  )
}

export default App
