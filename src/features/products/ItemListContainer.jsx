import { useState } from 'react';
import ItemList from './components/ItemList'
import { useParams } from 'react-router';
import { useEffect } from 'react';
import ItemListContainerLoading from './components/ItemListContainerLoading';

const ItemListContainer = () => {
  const { slug } = useParams();
  const [category, setCategory] = useState();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const executeFecth = async () => {
      if (slug) {
        fetch(`https://dummyjson.com/products/category/${slug}`)
          .then(res => res.json())
          .then(data => {
            setProducts(data.products);
          });

        fetch(`https://dummyjson.com/products/categories`)
          .then(res => res.json())
          .then(data => {
            const category = data.find(cat => cat.slug === slug);
            setCategory(category);
          });
      } else {
        fetch('https://dummyjson.com/products')
          .then(res => res.json())
          .then(data => setProducts(data.products));
      }
      setLoading(false);
    }
    executeFecth();

  }, [slug])

  if (loading) {
    return <ItemListContainerLoading />
  }

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Productos</h2>
        <p className="text-gray-500">{category?.name && `Productos de la categoria ${category?.name}`}</p>
      </div>

      <ItemList products={products} isLoading={loading} />
    </div>
  );
}

export default ItemListContainer;
