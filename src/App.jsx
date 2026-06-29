import React, { useState } from 'react'

const App = () => {

  const [title,settitle]= useState('')
  const [details,setDetails]= useState('')

  const [task,setTask]=useState([])

   const submitHandler=(e)=>{
      e.preventDefault();
      
      const copyTask=[...task];
      copyTask.push({title,details})
      setTask(copyTask)
      settitle('')
      setDetails('')
   }

   const deleteNotes=(idx)=>{
    const copyTask=[...task]
    copyTask.splice(idx,1)
    setTask(copyTask)
   }

   

  return (
    <div className='h-screen bg-black text-white lg:flex '>
      <form className='flex lg:w-1/2 p-10  items-start gap-4 flex-col' onSubmit={(e)=>{
        submitHandler(e)
      }}>
      
          <input
           className='px-5 py-2 border-2 rounded w-full outline-none'
            type="text"
             value={title}
              placeholder='Enter Notes Heading' 
              onChange={(e)=>{
                settitle(e.target.value)
              }}
              />

        <input
         type="text"
          className='px-5 py-2 border-2 w-full outline-none rounded  h-20'
          placeholder='Enter Details'
          value={details}
          onChange={(e)=>{
            setDetails(e.target.value)
          }}
           />

        < button
         className='bg-white text-black px-5  py-2 outline-none rounded w-full'
         >Add Notes</button>
        
       
      </form>

      <div className='  p-10 borl-1/2 '>
        <h1 className='text-3xl font-bold'>Yours Notes</h1>
        <div className='flex flex-wrap gap-10 mt-5 h-full overflow-auto'>
         {task.map(function(elem,idx){
          return <div key={idx} className=" relative h-52 w-40 rounded-xl bg-[url('https://static.vecteezy.com/system/resources/thumbnails/010/862/248/small/a-lined-note-paper-covered-with-transparent-tape-on-a-yellow-background-with-a-white-checkered-pattern-vector.jpg')] p-4 bg-cover text-black">
            <h2 onClick={()=>{
              deleteNotes(idx)
            }} className='absolute top-1 right-1 bg-gray-500 cursor-pointer p-1 rounded text-xs '>X</h2>
            <h3 className='leading-tight text-xl font-bold mb-2'>{elem.title}</h3> 
            
            <p>{elem.details}</p>
            
            </div>
         })}
        </div>
      </div>
    </div>
  )
}

export default App
