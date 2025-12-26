import React,{useState,useEffect} from 'react'
import { getAllProducts } from '../../features/products/productAction'
import { useDispatch } from 'react-redux'
import ProductCard from '../../components/Product/ProductCard'

const Dashboard = () => {
  const [productsList,setProductsList] = useState([])

  const dispatch = useDispatch()


  // const fetchProduct = async() => {
  //   try{
  //    const productData = await getAllProducts();
  //    console.log(productData ,'productData')
  //   }catch(error){
  //      console.log(error)
  //   }
  // }

useEffect(() => {
  const fetchProducts = async () => {
    try {
      const products = await dispatch(getAllProducts()).unwrap();
      console.log(products, "✅ Products loaded");
      setProductsList(products)
    } catch (err) {
      console.error("❌ Failed to load products:", err);
    }
  };

  fetchProducts();
}, [dispatch]);



  return (
    <div>
        <h1 className='text-white bg-black min-h-screen'>
          <ProductCard
          products = {productsList}
          />
        </h1>
    </div>
  )
}

export default Dashboard