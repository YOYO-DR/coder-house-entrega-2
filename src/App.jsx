import NavbarContainer from './features/layout/components/NavBar/NavbarContainer'
import ItemListContainer from './features/products/ItemListContainer'
import ItemDetailContainer from './features/detail_product/ItemDetailContainer'
import { BrowserRouter, Routes, Route } from 'react-router'
import NotFoundContainer from './components/NotFoundContainer'
import CartContainer from './features/cart/CartContainer'

function App() {
  return (
    <BrowserRouter>
      <NavbarContainer />
      <Routes>
        <Route path='/' element={<ItemListContainer />} />
        <Route path='/categories/:slug' element={<ItemListContainer />} />
        <Route path='/cart' element={<CartContainer />} />
        <Route path='/product/:id' element={<ItemDetailContainer />} />
        <Route path='*' element={<NotFoundContainer />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App

