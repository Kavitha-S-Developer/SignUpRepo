"use client";
import React from "react";
import Link from "next/link";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faEnvelope,
  faLock,
 
} from "@fortawesome/free-solid-svg-icons";

import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";

const SignUp = () => {
  function OnSignupClick(event){
    event.preventDefault();

      var name = document.getElementById("name").value;
      var email = document.getElementById("email").value;
      var password = document.getElementById("password").value;
      const user = {
        name: name,
        email: email,
        password: password,
      };
      localStorage.setItem(name, JSON.stringify(user));
      console.log(user);
      alert("You have Signed Up Successfully.");
      window.location.href = "/Login"
  }
  

  return (
    <div className="flex justify-center items-center min-h-screen">
      <div className="bg-white shadow-md rounded px-8 pt-6 pb-8 mb-4 w-full max-w-md">
        <h2 className="text-3xl font-bold mb-6 text-center text-white">
          <span className="bg-gradient-to-r text-transparent from-blue-500 to-purple-500 bg-clip-text">
            Sign Up
          </span>
        </h2>
        <form action="" id="registerForm">
          <div className="mb-6">
            <label
              htmlFor="name"
              className="block text-gray-700 text-sm font-bold mb-2"
            >
              User Name
            </label>

            <div>
              <input
                type="text"
                id="name"
                autoComplete="off"
                className="shadow appearance-none border rounded w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:shadow-outline "
                placeholder="Enter Your Name"
              />
            </div>
            <label
              htmlFor="email"
              className="block text-gray-700 text-sm font-bold mb-2 mt-2"
            >
              <FontAwesomeIcon
                icon={faEnvelope}
                className="mr-2 inline-block w-3.5"
              />
              Email
            </label>
            <div>
              <input
                type="email"
                id="email"
                autoComplete="off"
                className="shadow appearance-none border rounded w-full py-3  px-4 text-gray-700 leading-tight focus:outline-none focus:shadow-outline "
                placeholder="Enter Your Email"
              />
            </div>
          </div>
          <div className="mb-6">
            <label
              htmlFor="password"
              className="block text-gray-700 text-sm font-bold mb-2"
            >
              <FontAwesomeIcon
                icon={faLock}
                className="mr-2 inline-block w-3.5"
              />
              Password
            </label>
            <div>
              <input
                type="password"
                id="password"
                autoComplete="off"
                className="shadow appearance-none border rounded w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:shadow-outline "
                placeholder="Enter Your Password"
              />
            </div>
          </div>
          <div className="flex items-center justify-center">
            <Link href="/LoginForm/page.js" className="text-blue-500 hover:underline ml-2">
          <button
              onClick={OnSignupClick}
              className="bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-700 hover:to-purple-700 hover:cursor-pointer text-white font-bold py-3 px-4 rounded focus:outline-none focus:shadow-outline w-full"
              type="submit"
            >
             Sign Up
        
            </button>
              </Link> 
          </div>
          <div className="text-center mt-4"></div>
        </form>
        <p className="text-center text-gray-600 mt-6">
          Already have an account?
          <Link href="/Login" className="text-blue-500 hover:underline ml-2">
            Log In
          </Link>
        </p>
        <p className="text-center mt-2 mb-2">Or</p>
        <button
          className="border-2 border-solid font-bold py-3 px-4 hover:cursor-pointer hover:bg-indigo-500  rounded focus:outline-none focus:shadow-outline w-full"
          type="submit"
        >
         
        
          Sign Up with Google
        </button>
        <button
          className="border-2 border-solid font-bold py-3 px-4 mt-2 hover:cursor-pointer hover:bg-indigo-500  rounded focus:outline-none focus:shadow-outline w-full"
          type="submit"
        >
        
          Sign Up with Git Hub
        </button>
      </div>
    </div>
  );
};
export default SignUp;
