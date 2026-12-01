import { Routes, Route } from "react-router-dom";
import Layout from "./components/layout/Layout";
import Home from "./pages/Home";import About from "./pages/About";import Products from "./pages/Products";import CardioGuard from "./pages/CardioGuard";import Ascend from "./pages/Ascend";
import Innovation from "./pages/Innovation";import Ventures from "./pages/Ventures";import Careers from "./pages/Careers";import Contact from "./pages/Contact";import NotFound from "./pages/NotFound";
export default function App(){return(<Routes><Route element={<Layout/>}>
<Route index element={<Home/>}/><Route path="about" element={<About/>}/><Route path="products" element={<Products/>}/><Route path="products/cardioguard" element={<CardioGuard/>}/><Route path="products/ascend" element={<Ascend/>}/>
<Route path="innovation" element={<Innovation/>}/><Route path="ventures" element={<Ventures/>}/><Route path="careers" element={<Careers/>}/><Route path="contact" element={<Contact/>}/><Route path="*" element={<NotFound/>}/></Route></Routes>);}
