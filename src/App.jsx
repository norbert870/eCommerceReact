import React from "react";
import {Route,Routes,BrowserRouter} from "react-router-dom";
import Home from "./pages/Home";
import ProductList from "./pages/ProductList";
import Product from "./pages/Product";
import Register from "./pages/Register";
import Info from "./pages/Info";
import Thanks from "./pages/Thanks";
import Login from "./pages/Login";
import Cart from "./pages/Cart";
import "./App.css";
import ErrorPage from "./pages/ErrorPage";
import Scroll from "./components/Scroll";
import Liked from "./pages/Liked";
import WomenFashion from "./pages/WomenFashion";

const App = () => {

  return (
    <div className="app">
      <BrowserRouter>
        <Scroll>
          <Routes>
            <Route exact path="/" element={<Home/>} errorElement={<ErrorPage/>}/>
            <Route path="/product/:id" element={<Product/>} errorElement={<ErrorPage/>}/>
            <Route path="/products/:products" element={<ProductList/>} errorElement={<ErrorPage/>}/>
            <Route path="/login" element={<Login/>} errorElement={<ErrorPage/>}/>
            <Route path="/register" element={<Register/>} errorElement={<ErrorPage/>}/>
            <Route path="/cart" element={<Cart/>} errorElement={<ErrorPage/>}/>
            <Route path="/liked" element={<Liked/>} errorElement={<ErrorPage/>}/>
            <Route path="/info" element={<Info/>} errorElement={<ErrorPage/>}/>
            <Route path="/thanks" element={<Thanks/>} errorElement={<ErrorPage/>}/>
            <Route path="/womenFashion" element={<WomenFashion/>} errorElement={<ErrorPage/>}/>
            <Route path="/*" element={<ErrorPage/>}/>
          </Routes>
        </Scroll>
      </BrowserRouter>
    </div>  
  );
}

export default App;