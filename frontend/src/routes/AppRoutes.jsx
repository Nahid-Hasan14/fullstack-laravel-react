import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import ProductList from '../Pages/ProductList'
import AddProduct from '../Pages/AddProduct'
import EditProduct from '../Pages/EditProduct'
import ProductView from '../Pages/ProductView'
import MultipleSelect from '../Pages/MultipleSelect'

export default function AppRoutes() {
  return (
      <Routes>
        <Route path="/" element={<ProductList />} />
        <Route path="/add-product" element={<AddProduct />} />
        <Route path="/product/:id" element={<ProductView />} />
        <Route path="/edit/:id" element={<EditProduct />} />
        <Route path="/multiple/select" element={<MultipleSelect />} />
      </Routes>
  )
}
