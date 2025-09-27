

import sql from "../configs/db.js";
import { clerkClient } from "@clerk/express";
import axios from "axios";
import {v2 as cloudinary } from "cloudinary";
import FormData from 'form-data';
import fs from 'fs';
import pdf from 'pdf-parse/lib/pdf-parse.js';

export const generateArticle = async (req, res) => {
  try {
    const userId = req.userId;
    const plan = req.plan;
    const free_usage = req.free_usage;
    const { prompt, length } = req.body;

    if (!prompt || prompt.trim() === "") {
      return res.json({ success: false, message: "Prompt cannot be empty" });
    }

    if (plan !== "premium" && free_usage >= 10) {
      return res.json({ success: false, message: "Limit reached. Upgrade to continue" });
    }

    console.log("Sending request to Gemini:", { prompt });

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }]
        })
      }
    );

    const data = await response.json();
    const content = data.candidates?.[0]?.content?.parts?.[0]?.text || "No content generated";

    console.log("Gemini response content:", content);

    // Save to DB
    await sql`
      INSERT INTO creations (user_id, prompt, content, type)
      VALUES (${userId}, ${prompt}, ${content}, 'article')
    `;

    // Update free usage
    if (plan !== "premium") {
      await clerkClient.users.updateUserMetadata(userId, {
        privateMetadata: { free_usage: free_usage + 1 },
      });
    }

    res.json({ success: true, content });

  } catch (error) {
    console.log("Gemini full error:", error);
    res.json({ success: false, message: error.message });
  }
};

export const generateBlogTitle = async (req, res) => {
  try {
    const userId = req.userId;
    const plan = req.plan;
    const free_usage = req.free_usage;
    const { prompt } = req.body;

    if (!prompt || prompt.trim() === "") {
      return res.json({ success: false, message: "Prompt cannot be empty" });
    }

    if (plan !== "premium" && free_usage >= 10) {
      return res.json({ success: false, message: "Limit reached. Upgrade to continue" });
    }

    console.log("Sending request to Gemini:", { prompt });

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }]
        })
      }
    );

    const data = await response.json();
    const content = data.candidates?.[0]?.content?.parts?.[0]?.text || "No content generated";

    console.log("Gemini response content:", content);

    
    await sql`
      INSERT INTO creations (user_id, prompt, content, type)
      VALUES (${userId}, ${prompt}, ${content}, 'blog-title')
    `;

    
    if (plan !== "premium") {
      await clerkClient.users.updateUserMetadata(userId, {
        privateMetadata: { free_usage: free_usage + 1 },
      });
    }

    res.json({ success: true, content });

  } catch (error) {
    console.log("Gemini full error:", error);
    res.json({ success: false, message: error.message });
  }
 };

export const generateImage = async (req, res) => {
  try {
     const userId = req.userId;
      const plan = req.plan;
      const { prompt , publish } = req.body;

    if (!prompt || prompt.trim() === "") {
       return res.json({ success: false, message: "Prompt cannot be empty" });
     }

    if (plan !== "premium" ) {
       return res.json({ success: false, message: "This feautre is only available for Premium Subscriptions." });
  }

     const formData = new FormData()
   formData.append('prompt', prompt )
  const {data} =await axios.post("https://clipdrop-api.co/text-to-image/v1" ,formData,{
    headers:{ 'x-api-key': process.env.CLIPDROP_API_KEY,} , 
        responseType:"arraybuffer",
   })
    
  const base64Image = `data:image/png;base64,${Buffer.from(data,'binary').toString('base64')}`;

  const {secure_url} = await cloudinary.uploader.upload(base64Image)

    
    await sql`
      INSERT INTO creations (user_id, prompt, content, type , publish)
      VALUES (${userId}, ${prompt}, ${secure_url}, 'image', ${publish ?? false})
    `;

    
   

    res.json({ success: true, content :secure_url});

  } catch (error) {
    console.log("Gemini full error:", error);
    res.json({ success: false, message: error.message });
  }
};


export const removeBackground = async (req, res) => {
  try {
     const userId = req.userId;
      const plan = req.plan;
      const { image } = req.file;

    if (!prompt || prompt.trim() === "") {
       return res.json({ success: false, message: "Prompt cannot be empty" });
     }

    if (plan !== "premium" ) {
       return res.json({ success: false, message: "This feautre is only available for Premium Subscriptions." });
  }

  
    

  const {secure_url} = await cloudinary.uploader.upload(image.path,{
  transformation : [{
    effect:'background_removal',
    background_removal:'remove_the_background'
  }]
  })

    
    await sql`
      INSERT INTO creations (user_id, prompt, content, type)
      VALUES (${userId}, 'Remove background from image', ${secure_url}, 'image') `;

    
   

    res.json({ success: true, content :secure_url});

  } catch (error) {
    console.log("Gemini full error:", error);
    res.json({ success: false, message: error.message });
  }
};


export const removeObject = async (req, res) => {
  try {
     const userId = req.userId;
      const plan = req.plan;
      const { image } = req.file;
      const {object} = req.body;

    if (!prompt || prompt.trim() === "") {
       return res.json({ success: false, message: "Prompt cannot be empty" });
     }

    if (plan !== "premium" ) {
       return res.json({ success: false, message: "This feautre is only available for Premium Subscriptions." });
  }

  
    

  const {public_id} = await cloudinary.uploader.upload(image.path)

   const imageUrl = cloudinary.url(public_id,{
    transformation:[{
      effect:`gen_remove : ${object}`
    }],
    resource_type: 'image'
  })
 
    
    await sql`
      INSERT INTO creations (user_id, prompt, content, type)
      VALUES (${userId}, ${`Removd ${object} from image`}, ${imageUrl}, 'image') `;

    
   

    res.json({ success: true, content :imageUrl});

  } catch (error) {
    console.log("Gemini full error:", error);
    res.json({ success: false, message: error.message });
  }
};

export const resumeReview = async (req, res) => {
  try {
     const userId = req.userId;
      const plan = req.plan;
      const resume   = req.file;

    if (!prompt || prompt.trim() === "") {
       return res.json({ success: false, message: "Prompt cannot be empty" });
     }

    if (plan !== "premium" ) {
       return res.json({ success: false, message: "This feautre is only available for Premium Subscriptions." });
  }

  if(resume.size > 5 *1024 *1024){
    return res.json ({success:false , message : "Resume file size exceeds allowed size (5MB)."})


  }
    
 const dataBuffer = fs.readFileSync(resume.path)
 const pdfData = await pdf(dataBuffer)

 const prompt = `Review the following resume and provide constructive feedback on its strengths, weakness and areas for improvement. Resume Content :\n\n${pdfData.text}`

//from here 
 const response = await AI.chat.completions.create({
  model:"gemini-2.0-flash",
  message: [{role: "user" , content:prompt ,}],
  temperature :0.7 ,
  max_tokens:1000,
});
const content = response.choices[0].message.content
    
    await sql`
      INSERT INTO creations (user_id, prompt, content, type)
      VALUES (${userId},'Review the uploaded resume' , ${content}, 'imresume-review') `;

    
   

    res.json({ success: true, content :content});

  } catch (error) {
    console.log("Gemini full error:", error);
    res.json({ success: false, message: error.message });
  }
};




