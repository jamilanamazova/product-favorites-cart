import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import FavIcon from './Favicon'
import { addProduct } from './features/basket.slice'
import { removeFromFavAction } from './features/favorite.slice'

function Favorite() {
    //state al icerisindeki favlisti ver
  const{list}=useSelector(state=>state.favList)
  const dispatch=useDispatch()
  return (
     <div className='grid grid-cols-4 gap-[30px]'>
            {
                list.map((item,index)=>{
                    return(
                        <div key={index} className='p-[10px]'>
                            <h2>{item.title}</h2>
                            <img src={item.thumbnail} className='w-[100px]'/>
                            <p>Price:{item.price}</p>
                            <button className="cursor-pointer"
                            onClick={()=>dispatch(removeFromFavAction(item.id))}>
                            <FavIcon red={"red"}/>
                            </button>
                            <button className='bg-[#3979ab] p-[10px_20px] text-[#fff] cursor-pointer'
                            onClick={()=>dispatch(addProduct(item))}>AddToCart</button>
                        </div>
                    )
                })                 
            }
        </div>
  )
}

export default Favorite