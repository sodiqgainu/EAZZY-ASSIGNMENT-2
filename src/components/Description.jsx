import React from 'react'
import Information from './Information'
import Line from './Line'
import Magazine from './Magazine'

const Description = () => {

    const descInfo = [
        {
            id:1,
            title:'Hope dies last',
            desc:'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Egestas dui id ornare arcu odio ut sem. Cras ornare arcu dui vivamus arcu felis bibendum ut. Porttitor leo a diam.',
            img:'images/art1.png',
            info:[
               'Text',
                '16, March 2022',
                '1Min'
            ],
            Label: 'ART'
        },
            {
            id:2,
            title:'The best art museums',
            desc:'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Egestas dui id ornare arcu odio ut sem. Cras ornare arcu dui vivamus arcu felis bibendum ut. Porttitor leo a diam.',
            img:'images/art2.png',
           info:[
               'Text',
                '16, March 2022',
                '1Min'
            ],
            Label: 'SCULPTURES'
        },
         {
            id:3,
            title:'The devil is the details',
            desc:'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Egestas dui id ornare arcu odio ut sem. Cras ornare arcu dui vivamus arcu felis bibendum ut. Porttitor leo a diam.',
            img:'images/art3.png',
            info:[
               'Text',
                '16, March 2022',
                '1Min'
            ],
            Label: 'ART'
        },
         {
            id:4,
            title:'An indestructible hope',
            desc:'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Egestas dui id ornare arcu odio ut sem. Cras ornare arcu dui vivamus arcu felis bibendum ut. Porttitor leo a diam.',
            img:'images/art4.png',
            info:[
               'Text',
                '16, March 2022',
                '1Min'
            ],
            Label: 'ART'
        },
         {
            id:5,
            title:'Street art festival',
            desc:'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Egestas dui id ornare arcu odio ut sem. Cras ornare arcu dui vivamus arcu felis bibendum ut. Porttitor leo a diam.',
            img:'images/art5.png',
            info:[
               'Text',
                '16, March 2022',
                '1Min'
            ],
            Label: 'STREET ART'
        },
         {
            id:6,
            title:'Through the eyes of the street artists',
            desc:'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Egestas dui id ornare arcu odio ut sem. Cras ornare arcu dui vivamus arcu felis bibendum ut. Porttitor leo a diam.',
            img:'images/art6.png',
            info:[
               'Text',
                '16, March 2022',
                '1Min'
            ],
            Label: 'STREET ART'
        }
    ]

  return (
    <>
    <div className='my-2 py-[3rem] grid md:grid-cols-[3fr_1fr] grid-cols-1 gap-[3.5rem]'>
        <div className=''>
           {
            descInfo.map((inform) => (
                <Information key={inform.id} title={inform.title} desc={inform.desc} img={inform.img} infoArr={inform.info} label={inform.Label} />
            ))
           }
        </div>
{/* 2nd grid */}
        <div>
            <Magazine/>
        </div>

    </div>

    <Line className='mt-[4rem]'/>

    </>
  )
}

export default Description