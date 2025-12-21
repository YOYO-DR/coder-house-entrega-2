import { useEffect } from "react"
import { useState } from "react"
import NavBar from "./components/NavBar"

const NavbarContainer = () => {
  const [categories, setCategories] = useState()

  useEffect(() => {
    fetch('https://dummyjson.com/products/categories')
      .then(res => res.json())
      .then(data => setCategories(data));
  }, [])

  return (
    <NavBar categories={categories} />
  )
}

export default NavbarContainer