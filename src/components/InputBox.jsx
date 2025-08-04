import React from 'react'
import Button from './Button'

const InputBox = () => {
  return (
    <div className='genBold mt-[5rem] p-7 bg-[#F8F8F8]'>
       <h2 className='text-sm'>NEWSLETTER</h2>
       <h2 className='lg:text-2xl md:text-xl genSemi mt-3'>Design News to your inbox</h2>

       <form action="" className='py-5'>
          <input type="text" className='bg-white placeholder:text-sm focus:outline-none w-full placeholder:genReg px-2 py-3' placeholder='Email' />

          <div className='flex justify-end mt-3 '>
            <Button className='uppercase genReg text-sm p-2 hover:scale-[1.1] transition-all duration-300 cursor-pointer'>
            SIGN UP
          </Button>
          </div>
          
       </form>
    </div>
  )
}

export default InputBox