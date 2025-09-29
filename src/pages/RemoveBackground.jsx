import { Eraser, Sparkles } from 'lucide-react';
import React, { useState } from 'react'
import axios from 'axios';
import { useAuth } from '@clerk/clerk-react';
import toast from 'react-hot-toast';

axios.defaults.baseURL = import.meta.env.VITE_BASE_URL;

const RemoveBackground = () => {



  const [input, setInput] = useState(null)
  const [loading, setLoading] = useState(false)
  const [content, setContent] = useState('')

  const { getToken } = useAuth();




  const onSubmitHandler = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);

      const formData = new FormData()
      formData.append('image', input)

      const { data } = await axios.post('/api/ai/remove-background', formData, {
        headers:
        {
          Authorization: `Bearer ${await getToken()}`
        }
      })

      if (data.success) {
        setContent(data.content)
      }
      else {
        toast.error(data.message)
      }

    } catch (error) {
      toast.error(error.message)
    }
    setLoading(false)

  }

  return (
    <div className="h-full overflow-y-scroll p-6 flex flex-col md:flex-row gap-4 text-black-700">

      {/* left column */}

      <form onSubmit={onSubmitHandler} className='w-full max-w-lg  p-4 bg-white rounded-lg border border-gray-200 min-h-120 max-h-120'>
        <div className='flex item-center gap-3'>
          <Sparkles className='w-6 text-[#FF4938]' />
          <h1 className='text-xl font-semibold'>Background Removal</h1>
        </div>

        <p className='mt-6 text-sm font-medium'>Upload Image</p>

        <input onChange={(e) => setInput(e.target.files[0])} type='file' accept='image/*' className='w-full p-2 px-3 mt-2 outline-none text-sm rounded border border-gray-300 text-gray-600' required />
        <p className='text-xs text-gray-500 font-ligt mt-1'>Supports JPG, PNG, and other image formats</p>

        <button disabled={loading} className='w-full flex justify-center items-center gap-2 bg-gradient-to-r from-[#F6AB41] to-[#FF4938] text-white px-4 py-2 mt-6 text-sm rounded-lg cursor-pointer mt-65'>

          {
            loading ? <span className="w-4 h-4 border-2 border-t-transparent rounded-full animate-spin"></span> : <Eraser className='w-5' />
          }
          Remove Background
        </button>
      </form>

      {/* RIGHT COLUMN  */}

      <div className='w-full max-w-lg p-4 bg-white rounded-lg flex flex-col border border-gray-200 min-h-120 max-h-120'>
        <div className='flex items-center gap-3'>
          <Eraser className='w-5 h-5 text-[#FF4938]' />
          <h1 className='text-xl font-semibold'>Processed Image</h1>
        </div>
        {
          !content ? (
            <div className='flex-1 flex-justify-center items-center'>
              <div className='text-sm flex flex-col items-center gap-5 text-gray-400'>
                <Eraser className='w-9 h-9 mt-40 ' />
                <p>Upload an Image and click "Remove abckground" to get Started</p>

              </div>
            </div>
          ) : (
            <img src={content} alt='image' className=' mt-3 w-full h-full' />
          )
        }




      </div>


    </div>
  )
}

export default RemoveBackground