import NavbarContainer from './components/NavBarContainer/NavbarContainer'
import ItemListContainer from './components/ItemListContainer/ItemListContainer'
// import ItemDetailContainer from './components/ItemDetailContainer/ItemDetailContainer'
import { BrowserRouter, Routes, Route } from 'react-router'

function App() {
  return (
    <BrowserRouter>
      <NavbarContainer />
      <Routes>
        <Route path='/' element={<ItemListContainer />} />
        <Route path='/categories/:slug' element={<ItemListContainer />} />
        <Route path='/cart' element={<ItemListContainer />} />
        {/* <Route path='/product/:id' element={<ItemDetailContainer />} /> */}
      </Routes>
    </BrowserRouter>
  )
}

export default App

