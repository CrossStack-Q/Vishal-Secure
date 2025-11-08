import React from 'react'

const Card = ({ head, subhead, moreInfoURL }) => (
    <div className='bg-white p-6'>
        <p className='text-3xl'>
            {head}
        </p>
        <span className='text-zinc-700 text-xl'>
            {subhead}
        </span>
        <div>
            <button className='bg-blue-500 text-white px-4 py-2'>
                More Info
            </button>
            <button className='px-4 py-2 bg-zinc-700 text-gray-200'>
                Pricing
            </button>
            <button className='px-4 py-2 bg-zinc-700 text-gray-200'>
                FAQ
            </button>
        </div>
    </div>
)

const data = [
    {
        head: "Head1",
        subhead: "SUbhead1",
        moreInfoURL: [11, 22, 33]
    },
    {
        head: "Head 2",
        subhead: "SUbhead 2",
        moreInfoURL: [11, 22, 33]
    },
    {
        head: "Head 3",
        subhead: "SUbhead 3",
        moreInfoURL: [11, 22, 33]
    },
    {
        head: "Head 4",
        subhead: "SUbhead 4",
        moreInfoURL: [11, 22, 33]
    }
]

const Courses = () => {
    return (
        <div className='bg-orange-400'>
            <p>
                Vishal Academy Offering
            </p>
            <span>
                Courses & services we offer to cyber security professionals
            </span>

            <div className='grid grid-cols-2 p-4 gap-4'>
                {data.map((val)=>(
                    <Card head={val.head} subhead={val.subhead} moreInfoURL={val.moreInfoURL}/>
                    )
                )}
            </div>

        </div>
    )
}

export default Courses