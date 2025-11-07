import LoginForm from "@/app/Login/page";
import Image from "next/image";
import Link from 'next/link';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {faEnvelope, faLock} from '@fortawesome/free-solid-svg-icons';
import SignUp from '@/app/SignUp/page';
export default function Home() {

  return (
    <>
 {/* <LoginForm /> */}
 <SignUp />  
</>)}


//   <div className="flex justify-center items-center min-h-screen">
//     <div className="bg-white shadow-md rounded px-8 pt-6 pb-8 mb-4 w-full max-w-md" >
//       <h2 className="text-3xl font-bold mb-6 text-center text-white">
//         <span className="bg-gradient-to-r text-transparent from-blue-500 to-purple-500 bg-clip-text">Login</span>
//       </h2>
//       <form action="">
//         <div className="mb-6">
// <label htmlFor="email" className="block text-gray-700 text-sm font-bold mb-2">
//   <FontAwesomeIcon icon={faEnvelope} className="mr-2 inline-block w-3.5"/>Email</label>
//   <div >
// <input type="email"  id="email" autoComplete="off" className="shadow appearance-none border rounded w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:shadow-outline " placeholder="Enter Your Email"/>
//   </div>
//         </div>
//           <div className="mb-6">
// <label htmlFor="email" className="block text-gray-700 text-sm font-bold mb-2">
//   <FontAwesomeIcon icon={faLock} className="mr-2 inline-block w-3.5"/>Password</label>
//   <div >
// <input type="email"  id="email" autoComplete="off" className="shadow appearance-none border rounded w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:shadow-outline " placeholder="Enter Your Password"/>
//   </div>
//         </div>
//         <div className="flex items-center justify-center">
// <button className="bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-700 hover:to-purple-700 text-white font-bold py-3 px-4 rounded focus:outline-none focus:shadow-outline w-full" type="submit">Login</button>
//         </div>
//         <div className="text-center mt-4">
// <Link href="/" className="text-gray-600 hover:underline">
// Forgot Password
// </Link>
//         </div>
//       </form>
//       <p className="text-center text-gray-600 mt-6">Don't have an account?
//         <Link href='/' className="text-blue-500 hover:underline" >Sign Up</Link>
//       </p>
//       {/* <div className="mt-4">
//       <p className="text-center text-gray-600">or log in with:</p>
//       <div className="flex justify-center mt-2">
//       <Link href="/">
//       </Link>
//       </div>
//       </div> */}
//     </div>
  
//   </div>

