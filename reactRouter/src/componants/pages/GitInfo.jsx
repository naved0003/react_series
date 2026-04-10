import React from 'react'
import { useState, useEffect } from 'react';
import { useLoaderData } from 'react-router';

const GitInfo = () => {
    const data = useLoaderData();
    // const [data, setData] = useState([])
    // useEffect(()=>{
    //     fetch('http://api.github.com/users/naved574')
    //     .then(response => response.json())
    //     .then(data =>{
    //         console.log(data);
    //         setData(data)
    //     })
    // }, [])
  return (
    <>
        <div className='flex justify-center items-center gap-52 bg-purple-400'>
            <div>
                <img src={data.avatar_url} alt="gitHub_img" className='w-xs border rounded-full' />
            </div>
            <div className='flex flex-col gap-3 text-3xl'>
                <span>Name: {data.name}</span>
                <span>Followers: {data.followers}</span>
                <span>visit github Profile:- {data.html_url}</span>
            </div>
        </div>
    </>
  )
}

export default GitInfo;

export const githubInfo = async()=>{
    const response = await fetch(`http://api.github.com/users/naved574`);
    return response.json();
}