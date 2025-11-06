import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addProduct } from './features/basket.slice';
import { addToFavAction, removeFromFavAction } from './features/favorite.slice';
import FavIcon from './Favicon';

function App() {
  const[products,setProducts]=useState([])
  const dispatch=useDispatch();
  const {list:favList}=useSelector(state=>state.favList)
  useEffect(()=>{
    fetch("https://dummyjson.com/products")
    .then(res=>res.json())
    .then(data=>setProducts(data.products))
  },[])

  return (
    <div >
       <div className='grid grid-cols-3 gap-[30px]'>
        {
          products.map((product,index)=>(
            <div key={index} className='bg-white p-[20px] rounded-[10px]'>
              <h2 className='text-[20px] font-bold'>{product.title}</h2>
              <p className='text-[15px]'>{product.description}</p>
              <p className='text-[15px]'>{product.price}</p>
              <div className='flex gap-[30px]'>
                {/* button clikinde dispatch edecem */}
                <button className='bg-[#3979ab] p-[10px_20px] text-[#fff] cursor-pointer'
                onClick={()=>dispatch(addProduct(product))}
                >addToCart</button>
                {
                  !favList.find(item=>item.id===product.id)? 
                    <button className="cursor-pointer"
                    onClick={()=>dispatch(addToFavAction(product))}>
                      <FavIcon red={"none"}/>
                    </button>:
                    <button className="cursor-pointer"
                    //payloadi yoxlayir olub olmadigini ona gore id gonderirem
                    onClick={()=>dispatch(removeFromFavAction(product.id))}>
                      <FavIcon red={"red"}/>
                    </button>
                }
                
              </div>
            </div>
          ))
        }
       </div>
    </div>
  )
}

export default App