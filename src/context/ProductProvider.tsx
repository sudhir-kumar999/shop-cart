import { useEffect, useReducer } from "react";
import { productContext } from "./ProductContext";
import axios from "axios";
type child = {
  children: React.ReactNode;
};
type review = {
  rating?: number;
  comment?: string;
  date?: string;
  reviewerName?: string;
  reviewerEmail?: string;
};

type product = {
  id: number;
  title?: string;
  category?: string;
  price?: number;
  description: "string";
  discountPercentage?: number;
  rating?: number;
  stock?: number;
  tags?: string[];
  brand?: string;
  warrantyInformation?: string;
  shippingInformation?: string;
  availabilityStatus?: string;
  reviews?: review[];
  returnPolicy?: string;
  thumbnail?: string;
  images?: string;
};

type category = {
  name: string;
  slug: string;
  url: string;
};
type item = {
  id: number;
  qty: number;
  title: string;
  price: number;
  brand: string;
  images: string;
};
// type error={
//     message:string
// }
// type error = {
//   message: string |null;
// };



type stateAction =
  | { type: "ADD"; payload: item }
  | { type: "UPDATE_QTY"; payload: { id: number; qty: number } }
  | { type: "DELETE"; payload: number }
  | { type: "FETCH" }
  | { type: "FETCH_DATA"; payload: product[] }
  | { type: "FETCH_CAT"; payload: category[] }
  | { type: "FETCH_CAT_DATA"; payload: product[] }
  | { type: "SEARCH"; payload: product[] }
  | { type: "SEARCH_OFF" }
  | { type: "ID_PRODUCT"; payload: product }
  | { type: "ID_PROD_NULL"; payload:null}
  | { type: "ERROR"; payload: null };

type stateType = {
  products?: product[] | null;
  categories: category[];
  category_data: product[];
  cart: item[];
  curr_cat: string;
  selectProduct: product | null;
  loading: boolean;
  error: string | null;
  search: product[];
};

function reducer(states: stateType, action: stateAction) {
  switch (action.type) {
    case "FETCH_CAT":
      return { ...states, loading: false, categories: action.payload };
    case "FETCH":
      return { ...states, loading: true };

    case "FETCH_DATA":
      return { ...states, loading: false, products: action.payload };

    case "FETCH_CAT_DATA":
      return { ...states, loading: false, category_data: action.payload };

    case "ADD": {
      const check = states.cart.find(
        (ele: item) => ele.id == action.payload.id,
      );
      console.log("check", check);
      if (check) {
        return {
          ...states,
          cart: states.cart.map((ele) =>
            ele.id == action.payload.id ? { ...ele, qty: ele.qty + 1 } : ele,
          ),
        };
      }
      return {
        ...states,
        cart: [...states.cart, { ...action.payload, qty: 1 }],
      };
    }

    case "UPDATE_QTY":
      return {
        ...states,
        cart: states.cart.map((ele) =>
          ele.id == action.payload.id
            ? { ...ele, qty: action.payload.qty }
            : ele,
        ),
      };

    case "DELETE":
      return {
        ...states,
        cart: states.cart.filter((ele) => ele.id !== action.payload),
      };

    case "SEARCH":
      return { ...states, search: action.payload };

    case "SEARCH_OFF":
      return {
        ...states,
        search: [],
      };

    case "ID_PRODUCT":
      return {
        ...states,
        loading: false,
        selectProduct: action.payload,
      };

      case "ID_PROD_NULL":
      return {
         ...states,
        loading: false,
        selectProduct:null,
      }
    case "ERROR":
      return {
        ...states,
        loading: false,
        error: action.payload,
      };

    default:
      return states;
  }
}
const initialState: stateType = {
  products: [],
  categories: [],
  category_data: [],
  cart: [],
  selectProduct: null,
  curr_cat: "",
  loading: false,
  error: null,
  search: [],
};
const ProductProvider = ({ children }: child) => {
  const [states, dispatch] = useReducer(reducer, initialState);

  const fetchProducts = async () => {
    const controller = new AbortController();
const signal = controller.signal;
    dispatch({ type: "FETCH" });
    try {
      const url = "https://dummyjson.com/products";
      const res = await axios.get((url),{
        signal:signal,
      });
      dispatch({
        type: "FETCH_DATA",
        payload: res?.data?.products,
      });
    } catch (error) {
      dispatch({ type: "ERROR", payload: error as null });
    }
  };

  const fetchCategory = async () => {
    const controller = new AbortController();
const signal = controller.signal;
    dispatch({
      type: "FETCH",
    });
    try {
      const url = `https://dummyjson.com/products/categories`;
      const res = await axios.get(url,{
        signal:signal
      });
      dispatch({
        type: "FETCH_CAT",
        payload: res.data,
      });
    } catch (error) {
      dispatch({ type: "ERROR", payload: error as null });
    }
  };

  const fetchCategoryProduct = async (slug: string) => {
     const controller = new AbortController();
const signal = controller.signal;
    dispatch({ type: "FETCH" });
    try {
      const res = await axios.get(
        `https://dummyjson.com/products/category/${slug}`,{
            signal:signal
        }
      );
      console.log("res", res);
      dispatch({
        type: "FETCH_CAT_DATA",
        payload: res.data.products,
      });
    } catch (error) {
      dispatch({ type: "ERROR", payload: error as null });
    }
  };

  const fetchProductWithId = async (id: number) => {
    const controller = new AbortController();
const signal = controller.signal;
dispatch({type:"ID_PROD_NULL",payload:null})

    dispatch({
      type: "FETCH",
    });

    try {
      const url = `https://dummyjson.com/products/${id}`;
      const res = await axios.get((url),{
        signal:signal
      });
    //   console.log("id data", res.data);
      dispatch({
        type: "ID_PRODUCT",
        payload: res.data,
      });

    } catch (error: unknown) {
      console.log(error);

      dispatch({ type: "ERROR", payload: error as null });
    }
  };

  const fetchSearch = async (input: string) => {
    const controller = new AbortController();
const signal = controller.signal;
    console.log(input);
    if (!input.trim()) {
      dispatch({ type: "SEARCH_OFF" });
      return; 
    }
    try {
        const url = `https://dummyjson.com/products/search?q=${input}`;
    const res = await axios.get((url),{
        signal:signal
      });
    dispatch({
      type: "SEARCH",
      payload: res.data.products,
    });
    } catch (error) {
      dispatch({ type: "ERROR", payload: error as null });
    }
  };

  useEffect(() => {
    const controller = new AbortController();
// const signal = controller.signal;
    fetchProducts();
    fetchCategory();

    return ()=>{
        controller.abort()
        console.log("abort controller called")
    }
  }, []);

  const addToCart = (item: product | null) => {
    dispatch({
      type: "ADD",
      payload: {
        id: item?.id ?? 0,
        qty: 1,
        title: item?.title ?? " ",
        brand: item?.brand ?? " ",
        images: item?.images ?? " ",
        price: item?.price ?? 0,
      },
    });
    console.log(item);
    console.log(...states.cart);
  };

  return (
    <productContext.Provider
      value={{
        states,
        dispatch,
        fetchProducts,
        fetchCategoryProduct,
        addToCart,
        fetchProductWithId,
        fetchSearch,
      }}
    >
      {children}
    </productContext.Provider>
  );
};

export default ProductProvider;
