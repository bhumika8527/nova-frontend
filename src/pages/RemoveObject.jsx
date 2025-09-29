// import { Scissors, Sparkles } from 'lucide-react'








// import React, { useState } from 'react'
// import axios from 'axios';
// import { useAuth } from '@clerk/clerk-react';
// import toast from 'react-hot-toast';

// axios.defaults.baseURL =import.meta.env.VITE_BASE_URL;

// const RemoveObject = () => {

//     const [input , setInput] = useState(' ')
//     const [object ,setObject] = useState(' ')
//      const [loading ,setLoading] = useState(false)
//             const [content ,setContent] = useState('')

//             const {getToken} = useAuth();

//      const onSubmitHandler= async (e)=>{
//       e.preventDefault();
//       try{
//        setLoading(true);

//       if (object.trim().split(/\s+/).length > 1) {
//   return toast('Please enter only one object name');
// }


//      const formData = new FormData()
//      formData.append('image', input )
//     formData.append('object', object )


//      const {data} = await axios.post('/api/ai/remove-object' , formData,{headers:
//       {Authorization:`Bearer ${await getToken()}`
//     }}) 

//       if(data.success){
//         setContent(data.content)
//        }
//        else{
//         toast.error(data.message)
//        }

//     }catch(error){
//      toast.error(error.message)
//     }
//           setLoading(false)

//    }


//   return (
//     <div className="h-full overflow-y-scroll p-6 flex flex-col md:flex-row gap-4 text-black-700">

//       {/* left column */}

//      <form  onSubmit={onSubmitHandler}   className='w-full max-w-lg  p-4 bg-white rounded-lg border border-gray-200 min-h-100 max-h-100'>
//       <div className='flex item-center gap-3'>
//         <Sparkles className='w-6 text-[#4A7AFF]' />
//         <h1 className='text-xl font-semibold'>Object Removal</h1>
//       </div>

//       <p className='mt-6 text-sm font-medium'>Upload Image</p>

//       <input onChange={(e)=>setInput(e.target.files[0])} type='file' accept='image/*' className='w-full p-2 px-3 mt-2 outline-none text-sm rounded border border-gray-300 text-gray-600'required />

// <p className='mt-6 text-sm font-medium'>Describe object name to remove </p>

//       <textarea onChange={(e)=>setObject(e.target.value)} value={object}  rows={4} type='text' className='w-full p-2 px-3 mt-2 outline-none text-sm rounded border border-gray-300' placeholder='e.g., watch or spoon , Only Single object name'required />


//      <button  disabled = {loading}className='w-full flex justify-center items-center gap-2 bg-gradient-to-r from-[#417DF6] to-[#8E37EB] text-white px-4 py-2 mt-6 text-sm rounded-lg cursor-pointer '>
//       {
//         loading ? <span  className='w-4 h-4 my-1 rounded-full border-2 border-t-transparent animation-spin'></span> :       <Scissors className='w-5'  />

//       }
//   Remove Object
//      </button>
//      </form>

//   {/* RIGHT COLUMN  */}

// <div className='w-full max-w-lg p-4 bg-white rounded-lg flex flex-col border border-gray-200 min-h-100 max-h-100'>
//     <div className='flex items-center gap-3'>
//    <Scissors className='w-5 h-5 text-[#4A7AFF]'/>
//    <h1 className='text-xl font-semibold'>Processed Image</h1>
//     </div>

//    {
//     !content  ? (
//       <div className='flex-1 flex-justify-center items-center'>
//       <div className='text-sm flex flex-col items-center gap-5 text-gray-400'>
//    <Scissors className='w-9 h-9 mt-30 '/>
//    <p>Upload an Image and click "Remove Object" to get Started</p>

//       </div>
//     </div>

//     ) : (
//           <img src= {content} alt='image' className= ' mt-3 w-full h-full' />

//     )
//    }



// </div>


//     </div>
//   )
// }

// export default RemoveObject


//from here testing1
import { Scissors, Sparkles } from 'lucide-react';
import React, { useState } from 'react';
import axios from 'axios';
import { useAuth } from '@clerk/clerk-react';
import toast from 'react-hot-toast';

axios.defaults.baseURL = import.meta.env.VITE_BASE_URL;

const RemoveObject = () => {
  const [input, setInput] = useState(null);
  const [object, setObject] = useState('');
  const [loading, setLoading] = useState(false);
  const [content, setContent] = useState('');

  const { getToken } = useAuth();

  const onSubmitHandler = async (e) => {
    e.preventDefault();

    if (!object.trim()) {
      return toast.error("Please enter the object name");
    }

    if (object.trim().split(/\s+/).length > 1) {
      return toast.error("Please enter only one object name");
    }

    if (!input) {
      return toast.error("Please upload an image");
    }

    try {
      setLoading(true);
      const formData = new FormData();
      formData.append('image', input);
      formData.append('object', object);

      const token = await getToken();
      const { data } = await axios.post('/api/ai/remove-object', formData, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (data.success) {
        setContent(data.content);
        toast.success("Image uploaded successfully!");
      } else {
        toast.error(data.message);
      }
    } catch (err) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="h-full overflow-y-scroll p-6 flex flex-col md:flex-row gap-4 text-black-700">

      {/* Left column */}
      <form onSubmit={onSubmitHandler} className="w-full max-w-lg p-4 bg-white rounded-lg border border-gray-200">
        <div className="flex items-center gap-3">
          <Sparkles className="w-6 text-[#4A7AFF]" />
          <h1 className="text-xl font-semibold">Object Removal</h1>
        </div>

        <p className="mt-6 text-sm font-medium">Upload Image</p>
        <input
          onChange={(e) => setInput(e.target.files[0])}
          type="file"
          accept="image/*"
          className="w-full p-2 mt-2 rounded border border-gray-300"
          required
        />

        <p className="mt-6 text-sm font-medium">Describe object name to remove</p>
        <textarea
          onChange={(e) => setObject(e.target.value)}
          value={object}
          rows={2}
          className="w-full p-2 mt-2 rounded border border-gray-300"
          placeholder="e.g., watch or spoon"
          required
        />

        <button
          type="submit"
          disabled={loading}
          className="w-full flex justify-center items-center gap-2 mt-6 px-4 py-2 bg-gradient-to-r from-[#417DF6] to-[#8E37EB] text-white rounded-lg mt-38"
        >
          {loading ? <span className="w-4 h-4 border-2 border-t-transparent rounded-full animate-spin"></span> : <Scissors className="w-5" />}
          Remove Object
        </button>
      </form>

      {/* Right column */}
      <div className="w-full max-w-lg p-4 bg-white rounded-lg border border-gray-200">
        <div className="flex items-center gap-3">
          <Scissors className="w-5 h-5 text-[#4A7AFF]" />
          <h1 className="text-xl font-semibold">Processed Image</h1>
        </div>

        {!content ? (
          <div className="flex flex-col items-center gap-5 text-gray-400 mt-35">
            <Scissors className="w-9 h-9" />
            <p>Upload an image and click "Remove Object" to get started</p>
          </div>
        ) : (
          <img src={content} alt="Processed" className="mt-3 w-full h-full object-contain" />
        )}
      </div>
    </div>
  );
};

export default RemoveObject;
