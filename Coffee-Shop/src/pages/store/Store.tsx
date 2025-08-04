import ProductItem from '../../components/productItem/ProductItem'
import Container from '../../components/container/Container'
import { Link } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { getProducts } from '../../services/api'
import { IProduct } from '../../types/server'

function Store() {
  const [products, setproducts] = useState <IProduct[]>([])

  useEffect(() => {
    getProducts().then(result => {
      setproducts(result);
    })
  }, []);

  return (
    <div>
      <Container>
        <h1 className='mt-5 text-center text-pretty text-xl text-red-800 font-semibold'>Our Products</h1>
        <div className='grid grid-cols-4 gap-4 mt-4'>
          {
            products.map(item => ( 
          <Link key={item.id} to={`/product/${item.id}`}>
            <ProductItem {...item} />
          </Link> )) }
        </div>
      </Container>
    </div>
  )
}
export default Store