import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { decrease, emptyCart, increase, removeProduct } from './features/basket.slice';

function Cart() {
  const dispatch = useDispatch()
  //qlobal state el catan
  const {list}=useSelector(state=>state.cartList);
  return (
    <>
    <button 
        className='bg-[#3979ab] p-[10px_20px] text-[#fff] cursor-pointer'
        onClick={()=>dispatch(emptyCart())}
    >Empty Cart</button>
    <div className='grid grid-cols-4 gap-[30px]'>
        {
            list.map((item,index)=>{
                return(
                    <div key={index} className='p-[10px]'>
                        <h2>{item.title}</h2>
                        <img src={item.thumbnail} className='w-[100px]'/>
                        <p>Price:{item.price}</p>
                        <div clasName='flex gap-[10px] mb-[10px]'>
                            <button className='p-[4px_10px] bg-[#365ed5] text-[#fff]'
                            onClick={()=>dispatch(decrease(item.id))}>-</button>
                            <p>Quantity:{item.quantity}</p>
                            <button className='p-[4px_10px] bg-[#365ed5] text-[#fff]'
                            onClick={()=>dispatch(increase(item.id))}>+</button>
                        </div>
                        <button className='bg-[#3979ab] p-[10px_20px] text-[#fff] cursor-pointer'
                        onClick={()=>dispatch(removeProduct(item.id))}
                        >removeFromCart</button>
                    </div>
                )
            })                 
        }
    </div>
    </>
  )
}

export default Cart