import { useEffect, useState } from "react";
import { useParams } from "react-router";
import ItemDetail from "./components/ItemDetail"
import ItemDetailLoading from "./components/ItemDetailLoading"

const ItemDetailContainer = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`https://dummyjson.com/products/${id}`)
      .then(res => res.json())
      .then(data => {
        setProduct(data);
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return <ItemDetailLoading />;
  }

  return (
    <ItemDetail product={product} />
  )
}

export default ItemDetailContainer;