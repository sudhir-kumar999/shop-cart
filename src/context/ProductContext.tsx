import { createContext } from "react";

type stateAction =
  | { type: "ADD"; payload: item }
  | { type: "UPDATE_QTY"; payload:{id:number,qty:number} }
  | { type: "DELETE"; payload:number }
  | { type: "FETCH" }
  | { type: "FETCH_DATA"; payload: product[] }
  | { type: "FETCH_CAT"; payload: category[] }
  | { type: "FETCH_CAT_DATA"; payload: product[] }
  | { type: "SEARCH"; payload: product[] }
  | { type: "SEARCH_OFF" }
  | { type: "ID_PROD_NULL"; payload:null}


// type error = {
//   message: string |null;
// };
type state = {
  products?: product[]|null;
  curr_cat:string
  cart:item[]
  categories:category[]
  selectProduct:product|null
  search:product[]
  category_data:product[]
  loading: boolean;
  error: string | null;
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
type contextType = {
  states: state;
  fetchProducts: () =>Promise<void>;
  fetchCategoryProduct:(slug:string)=>Promise<void>
  addToCart:(item:product |null)=>void
  dispatch: (action: stateAction) => void;
  fetchSearch:(input:string)=>void
  fetchProductWithId:(id:number)=>void
  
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

export const productContext = createContext<contextType | null>(null);
