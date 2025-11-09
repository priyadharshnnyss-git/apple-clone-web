import React from 'react'
import one from "../assets/images/iphone.jpg"
import two from "../assets/images/heropic2.jpg"
import three from "../assets/images/heropic3.jpg"

const Hero = () => {
  return (
    <div  >
      <div className="bg-black  relative ">.</div>
      <div className="bg-black  text-white text-center md:h-96px overflow-hidden">
        <h1 className="text-5xl font-semibold">iPhone 17 Pro</h1>
        <p className="text-2xl mt-2">All out Pro.</p>
        <div className="flex justify-center items-center gap-5 mt-3 mb-2">
          <button className=" bg-blue-600 text-white  hover:text-black  px-6 py-3 font-semibold rounded-full transition duration-300 ease-in-out">Learn more</button>
        <button className="border border-blue-600 text-white  hover:text-blue-500 px-6 py-3 font-semibold rounded-full transition duration-300 ease-in-out">Buy</button>
        </div>
        <img className="mx-auto w-[85%] sm:w-[75%] md:w-[65%] lg:w-[55%] xl:w-[50%] object-contain h-auto max-h-[70vh] md:max-h-[80vh] lg:max-h-[80vh] transition-all duration-500 " 
      src={one} 
      alt="iphone pro"></img>
      </div>
      <div className="text-center mt-2 bg-gray-50">
        <h1 className="text-5xl font-semibold pt-14">iPhone Air</h1>
        <p className="text-2xl mt-2">The thinnest iPhone ever.</p>
        <p className="text-2xl">With the power of pro inside</p>
        <div className="flex justify-center items-center gap-5 mt-3 mb-2">
          <button className=" bg-blue-600 text-white  hover:text-black  px-6 py-3 font-semibold rounded-full transition duration-300 ease-in-out">Learn more</button>
        <button className="border border-blue-600 text-blue-600  hover:text-blue-500 px-6 py-3 font-semibold rounded-full transition duration-300 ease-in-out">Buy</button>
        </div>
        <img src={two} alt="thinnest phone"></img>
      </div>

      <div className="text-center bg-black text-white">
        <h1 className="text-5xl  font-semibold pt-10 md:text-6xl">MacBook Pro 14"</h1>
        <p className="text-2xl mt-2 md:text-3xl">Superchanged by M5.</p>
        
        <div className="flex justify-center items-center gap-5 mt-3 mb-2">
          <button className=" bg-blue-600 text-white  hover:text-black  px-6 py-3 font-semibold rounded-full transition duration-300 ease-in-out">Learn more</button>
        <button className="border border-blue-600 text-blue-600  hover:text-blue-500 px-6 py-3 font-semibold rounded-full transition duration-300 ease-in-out">Buy</button>
        </div>
        <img className="w-96 mx-auto" 
        src={three} alt="Macbook"></img>

      </div>




      
      
    </div>
  )
}

export default Hero