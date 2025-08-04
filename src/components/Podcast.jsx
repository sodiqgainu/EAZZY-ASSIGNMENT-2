import React from 'react'
import PodComp from './PodComp'
import Line from './Line'
import { FaArrowRight } from 'react-icons/fa'

const Podcast = () => {

const podcasts = [
    {
        id: 1,
        desc:'The Problem of today’s cultural development',
        episode :'EP 05',
        img:'/images/pod1.png',
        date:'16, March 2022',
        duration:'1h 20 Min'
    },
       {
        id: 2,
        desc:'The hidden messages of Jack Nielson',
        episode :'EP 04',
        img:'/images/pod2.png',
        date:'16, March 2022',
        duration:'60 Min'
    },
     {
        id: 3,
        desc:'Behind the scenes of the street art culture',
        episode :'EP 03',
        img:'/images/pod3.png',
        date:'16, March 2022',
        duration:'45 Min'
    }

]


return (
    <section className='mt-[4rem]'>
        <div className='genSemi flex  justify-between items-center'>
            <h1 className='md:text-7xl text-[2.5rem]'>PODCAST</h1>
            <small className='uppercase cursor-pointer genSemi hidden items-center  justify-center gap-2 md:flex'>All Episodes <FaArrowRight/></small>
        </div>

        <div className=' mt-[3rem] grid lg:grid-cols-3 lg:gap-0 gap-3 md:grid-cols-2 sm:grid-cols-2 grid-cols-1 ]'>
            {
                podcasts.map((pod) => (
                    <PodComp
                        key={pod.id}
                        desc={pod.desc}
                        img={pod.img}
                        episode={pod.episode}
                        date={pod.date}
                        duration={pod.duration}
                    />
                ))
            }
        </div>

        <Line className='md:mt-[10rem] md:mb-[3rem] my-[3rem]'/>
    </section>
)
}

export default Podcast