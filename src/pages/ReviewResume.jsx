import { FileText, Sparkles } from 'lucide-react';
import React, { useState } from 'react'
import axios from 'axios';
import { useAuth } from '@clerk/clerk-react';
import toast from 'react-hot-toast';
import Markdown from 'react-markdown';






axios.defaults.baseURL = import.meta.env.VITE_BASE_URL;



const ReviewResume = () => {


  const [input, setInput] = useState(null)
  const [loading, setLoading] = useState(false)
  const [content, setContent] = useState('')

  const { getToken } = useAuth();
  const onSubmitHandler = async (e) => {
    e.preventDefault();
    if (!input) {
      toast.error("Please upload a PDF resume");
      return;
    }


    try {
      setLoading(true);

      const formData = new FormData()
      formData.append('resume', input)

      const { data } = await axios.post('/api/ai/resume-review', formData, {
        headers:
        {
          Authorization: `Bearer ${await getToken()}`,
          'Content-Type': 'multipart/form-data', // ✅ important for file uploads

        },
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
          <Sparkles className='w-6 text-[#4FB7B3]' />
          <h1 className='text-xl font-semibold'>Review Resume</h1>
        </div>

        <p className='mt-6 text-sm font-medium'>Upload Resume</p>

        <input onChange={(e) => setInput(e.target.files[0])} type='file' accept='application/pdf' className='w-full p-2 px-3 mt-2 outline-none text-sm rounded border border-gray-300 text-gray-600' required />

        <p className='text-xs text-gray-500 font-ligt mt-1'>Supports PDF Resume Only </p>

        <button disabled={loading} className='w-full flex justify-center items-center gap-2 bg-gradient-to-r from-[#4Fb7B3] to-[#4FB7B3] text-white px-4 py-2 mt-6 text-sm rounded-lg cursor-pointer mt-60'>

          {
            loading ? <span className="w-4 h-4 border-2 border-t-transparent rounded-full animate-spin"></span> : <FileText className='w-5' />

          }
          Review Resume
        </button>
      </form>

      {/* RIGHT COLUMN  */}

      <div className='w-full max-w-lg p-4 bg-white rounded-lg flex flex-col border border-gray-200 min-h-120 max-h-120'>
        <div className='flex items-center gap-3'>
          <FileText className='w-5 h-5 text-[#4FB7B3]' />
          <h1 className='text-xl font-semibold'>Analysis Result</h1>
        </div>

        {
          !content ? (<div className='flex-1 flex-justify-center items-center'>
            <div className='text-sm flex flex-col items-center gap-5 text-gray-400'>
              <FileText className='w-9 h-9 mt-35 ' />
              <p>Upload a Resume and click on "Review Resume" to get Started</p>

            </div>
          </div>) : (
            <div className="mt-3 h-full overflow-y-scroll text-sm text-slate-600">
              <div className="reset-tw">
                <Markdown>
                  {content || ""}
                </Markdown>
              </div>
            </div>

          )
        }


      </div>


    </div>
  )
}

export default ReviewResume