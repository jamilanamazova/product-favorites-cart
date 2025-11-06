import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { Provider } from 'react-redux'
import { globalStore } from './store/index.js'
import { BrowserRouter, Route, Routes } from 'react-router'
import Cart from './Cart.jsx'
import Navbar from './Navbar.jsx'
import Favorite from './Favorite.jsx'
import FavIcon from './Favicon.jsx'

createRoot(document.getElementById('root')).render(
    <BrowserRouter>
      <Provider store={globalStore}>
        <Navbar/>
        <Routes>
          <Route path='/' element={<App/>}/>
          <Route path='/cart' element={<Cart/>}/>
          <Route path='/favorite' element={<Favorite/>}/>
          
  
        </Routes>
      </Provider>
    </BrowserRouter>
   
)

