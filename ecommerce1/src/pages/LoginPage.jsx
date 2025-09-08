import '../index.css'
import { Navbar } from '../components/navbar/Navbar';
import { IoMdSearch } from "react-icons/io";


export function LoginPage() {
  return(
    <>

    <Navbar />

      <h1>login</h1>

    <div className="flex justify-center items-center bg-gray-100">
      <input
        type="text"
        placeholder="search"
        className="inline-flex bg-gray-100"
      />
      <IoMdSearch className='' />
    </div>

{/*

*/}
    

    </>
  )
}