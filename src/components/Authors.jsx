import React from 'react'
import { FaArrowRight } from 'react-icons/fa'
import { authors } from '@/app/constants/data'
import AuthorInfo from './AuthorInfo'

const Authors = () => {
    

  return (
    <section className=' my-[4rem]' >
        <div className='flex justify-between w-full '>
            <h2 className='uppercase genSemi md:text-7xl text-[2.5rem]'>authors</h2>
            <small className='uppercase cursor-pointer genSemi md:flex items-center justify-center gap-2 hidden '>All authors <FaArrowRight/></small>
        </div>

        <div className='grid md:grid-cols-2 grid-cols-1 mt-[6rem] border-t-1 border-l-1 '>
            {
                authors.map(({name, img, job, city}, i) =>(
                    <AuthorInfo key={i} name={name} img={img} city={city} job={job} />
                ))
            }
        </div>
    </section>
  )
}

export default Authors