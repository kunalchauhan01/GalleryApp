import React, { useState, useEffect } from 'react'
import axios from 'axios'
const App = () => {
  const [userData, setUserData] = useState([]);
  const [page, setPage] = useState(1);
  const getData = async () => {
    const response = await axios.get(`https://picsum.photos/v2/list?page=${page}&limit=10`)
    setUserData(response.data);
  }
  useEffect(function () {
    getData();
  }, [page]);

  let printUserData = <h3 className='text-gray-500 text-xs absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2'>Loading...</h3>
  if (userData.length > 0) {
    printUserData = userData.map(function (elem, idx) {
      return <div key={idx} className='flex flex-col items-center'>
        <a href={elem.url} target='_blank'>
          <div className='h-40 w-44 rounded-xl overflow-hidden'>
            <img className='h-full w-full object-cover' src={elem.download_url}></img>
          </div>
          <h2 className='text-lg font-bold mt-2'>{elem.author}</h2>
        </a>
      </div>
    })
  }
  return (
    <div className='h-screen p-4 text-white bg-black overflow-auto'>
      <div className='flex flex-wrap gap-4'>
        {printUserData}
      </div>
      <div className='flex justify-center items-center mt-4 gap-6'>
        <button className='bg-blue-500 hover:bg-blue-600 active:scale-95 mb-3 px-5 py-2 rounded text-white'
          onClick={() => {
            if (page > 1) {
              setPage(page - 1);
              setUserData([]);
            }
          }}
        >Prev</button>
        <h4>page {page}</h4>
        <button className='bg-blue-500 hover:bg-blue-600 active:scale-95 mb-3 px-5 py-2 rounded text-white'
          onClick={() => {
            setUserData([]);
            setPage(page + 1);
          }}
        >Next</button>
      </div>
    </div>
  )
}
export default App
