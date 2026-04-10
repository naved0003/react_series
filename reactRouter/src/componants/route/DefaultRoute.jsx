import React from 'react'
import { useParams } from 'react-router'
const DefaultRoute = () => {
    const { userId } = useParams()
    return (
        <>
            <div className='flex flex-col justify-center gap-10 h-96 items-center'>
                <p className='text-3xl text-red-500'>{userId}</p>
                <p className='text-4xl font-bold'>Invalid Page</p>
            </div>
        </>
    )
}

export default DefaultRoute