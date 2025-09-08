import '../../index.css'
import { IoMdSearch } from "react-icons/io";
import { Link } from 'react-router';
import logo from '../../assets/images/logo.png';
import cart from '../../../public/images/icons/cart.png'


export function Navbar() {
  return (
    <>
    <div className='items-center justify-center py-4 pb-4 grid grid-cols-3 bg-lavander'>

    <div>
      <h1 className='ml-10 font-bold text-3xl'>
        MAGNUS COMMERCE
      </h1>
    </div>

    <div className='grid grid-cols-3'>
      <Link to='/'>
        <h1 className=' text-unicorn text-2xl'>Home page</h1>
      </Link>

      <Link to='/About'>
        <h1 className=' text-unicorn text-2xl'>About page</h1>
      </Link>

      <Link to='/'>
        <h1 className=' text-unicorn text-2xl'>Contact page</h1>
      </Link>
    </div>

    <div className='items-center flex justify-end mr-10 '>

      <img className='h-10 cursor-pointer mr-7' src={cart}/>
      
   <div className="flex justify-center items-center py-2 px-3 bg-gray-100 mr-7 rounded-3xl ">
      <input
        type="text"
        placeholder="search"
        className="inline-flex bg-gray-100 outline-none"
      />
      <IoMdSearch className='' />
    </div>
      
      <div>

        <Link to='Login'>
          <h1 className='text-unicorn'>Login</h1>
        </Link>
    
        <h1 className='text-unicorn'>Register</h1>
      </div>
      
      <div>
        <img className='h-17 cursor-pointer ml-7' src={logo}/>
      </div>
    </div>
   </div>
    </>
  )
}