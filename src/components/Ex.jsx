import axios from 'axios'
import React, { useEffect, useState } from 'react'



const Ex = () => {
    const[data,setData]=useState([])

  const getData = async()=>{
    const response= await axios.get('https://picsum.photos/v2/list?page=2&limit=10')
    setData(response.data)
  
  }
  useEffect(()=>{
   getData()
  },[])
  return (
    <div>
        <button onClick={getData} className='bg-red-600 text-white font-bold text-4xl px-10 py-6 rounded-lg active:scale-95'>Get Data
  
</button>
<div className='p-5 mt-5 bg-gray-950'>
  {data.map(function(elem, idx){
    return <div key={idx} className='bg-black text-white flex items-center justify-between w-full px-7 py-6 rounded mb-3 '>
      <img src={elem.download_url} alt={elem.author} className='h-40' />
            <p className='ml-4'>{elem.author}</p>

      </div>
  })}
</div>
      
    </div>
  )
}

export default Ex
