import React from 'react'
import { useSelector } from 'react-redux';
import { Link } from 'react-router'

function Navbar() {
  const {list}=useSelector(state=>state.cartList);
  return (
    <header className='bg-[yellow] p-4 text-black flex justify-between'>
        <h1>
          <Link to={'/'}>Products</Link>
        </h1>
        <div className='flex gap-[20px]'>
            <p className='relative'>
                <Link to={'/favorite'}>
                    Favorite
                </Link>
            </p>
            <p className='relative'>
                <Link to={'/cart'}>
                    Basket
                    {/* globalda olan deyere el catan olmalidir cunki kartdaki elementlerin sayi qlobaldadi */}
                    <span className='absolute text-[8px]'>{list.reduce((acc,item)=>acc+=item.quantity,0)}</span>
                </Link>
            </p>
        </div>
        
      </header>
  )
}

export default Navbar