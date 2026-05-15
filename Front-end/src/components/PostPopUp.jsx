import { useEffect, useRef, useState } from 'react'
import { useGetLoggedUser } from '../controller/authController';
import { useCreatePost } from '../controller/postController';

const PostPopUp = ({post,setPost}) => {

    const {mutate,isPending}=useCreatePost();

    const [des,setdes]=useState("");
    const [image, setImage] = useState(null);
    const [preview,setPreview]=useState(null);

     const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (file) {
        setImage(file);
      const imageUrl = URL.createObjectURL(file);
      setPreview(imageUrl);
    }
  };


    const popRef=useRef();

    useEffect(()=>{
        const handlePostPop=(e)=>{
            if(popRef.current && !popRef.current.contains(e.target)){
                setPost(false)
            }
        }
        document.addEventListener("mousedown",handlePostPop);
        return ()=>document.removeEventListener("mousedown",handlePostPop)

    },[])

    const {data,isLoading,isError}=useGetLoggedUser();

    const handleSubmit=(e)=>{
        e.preventDefault();


  const formData = new FormData();
  formData.append("description", des);
 if (image) {
  formData.append("image", image);
}

        mutate(formData,{
            onSuccess:()=>{
                setPost(false);
                setdes("");
                setPreview(null);
            }
        });
        
    }

  return (
    <>
    {post && data && (
        <div className="bg-black/50 absolute pt-13 inset-0 z-100 flex overflow-hidden justify-center">
            <form onSubmit={handleSubmit} ref={popRef} className="bg-white flex flex-col justify-between max-h-[73vh] w-200 rounded-lg p-5">
               <div>
                 <div className="flex justify-between w-full">
                    <div className='flex gap-3 items-center hover:bg-gray-200 cursor-pointer transition-hover duration-200 rounded-xl p-3' >
                        <img src={data.profileImage.imageUrl} className='rounded-full h-14 w-14' />
                        
                        <p className='font-semibold text-lg'>{data.userName}</p>
                        
                    </div>
                    <div onClick={()=>setPost(false)} className='w-9 self-start cursor-pointer'>
                        <svg className='w-full h-full' viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path fill-rule="evenodd" clip-rule="evenodd" d="M10.9393 12L6.9696 15.9697L8.03026 17.0304L12 13.0607L15.9697 17.0304L17.0304 15.9697L13.0607 12L17.0303 8.03039L15.9696 6.96973L12 10.9393L8.03038 6.96973L6.96972 8.03039L10.9393 12Z" fill="#080341"/>
</svg>
                    </div>
                </div>
                <div className='mt-3 mb-3'>
                <textarea placeholder='What do you want to talk about?' className='text-xl w-full outline-none' value={des} onChange={(e)=>setdes(e.target.value)}/>
              <div className='max-h-[400px] overflow-y-auto'>
  {preview && (
    <img
      src={preview}
      alt="Preview"
      className='w-full rounded-lg'
    />
  )}
</div>
                </div>
               </div>




               <div>
                 <div className='flex gap-5'>
                    <div className='w-7 text-gray-500 cursor-pointer'>
                        <svg className='w-full h-full' viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M8.5 11C9.32843 11 10 10.3284 10 9.5C10 8.67157 9.32843 8 8.5 8C7.67157 8 7 8.67157 7 9.5C7 10.3284 7.67157 11 8.5 11Z" fill="currentcolor"/>
<path d="M17 9.5C17 10.3284 16.3284 11 15.5 11C14.6716 11 14 10.3284 14 9.5C14 8.67157 14.6716 8 15.5 8C16.3284 8 17 8.67157 17 9.5Z" fill="currentcolor"/>
<path d="M8.88875 13.5414C8.63822 13.0559 8.0431 12.8607 7.55301 13.1058C7.05903 13.3528 6.8588 13.9535 7.10579 14.4474C7.18825 14.6118 7.29326 14.7659 7.40334 14.9127C7.58615 15.1565 7.8621 15.4704 8.25052 15.7811C9.04005 16.4127 10.2573 17.0002 12.0002 17.0002C13.7431 17.0002 14.9604 16.4127 15.7499 15.7811C16.1383 15.4704 16.4143 15.1565 16.5971 14.9127C16.7076 14.7654 16.8081 14.6113 16.8941 14.4485C17.1387 13.961 16.9352 13.3497 16.4474 13.1058C15.9573 12.8607 15.3622 13.0559 15.1117 13.5414C15.0979 13.5663 14.9097 13.892 14.5005 14.2194C14.0401 14.5877 13.2573 15.0002 12.0002 15.0002C10.7431 15.0002 9.96038 14.5877 9.49991 14.2194C9.09071 13.892 8.90255 13.5663 8.88875 13.5414Z" fill="currentcolor"/>
<path fill-rule="evenodd" clip-rule="evenodd" d="M12 23C18.0751 23 23 18.0751 23 12C23 5.92487 18.0751 1 12 1C5.92487 1 1 5.92487 1 12C1 18.0751 5.92487 23 12 23ZM12 20.9932C7.03321 20.9932 3.00683 16.9668 3.00683 12C3.00683 7.03321 7.03321 3.00683 12 3.00683C16.9668 3.00683 20.9932 7.03321 20.9932 12C20.9932 16.9668 16.9668 20.9932 12 20.9932Z" fill="currentcolor"/>
</svg>
                    </div>
                   <label htmlFor='post'>
                     <div className='w-7 text-gray-500 cursor-pointer'>
                        <svg className='w-full h-full' viewBox="0 -2 20 20" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    

    <desc>Created with Sketch.</desc>
    <defs>

</defs>
    <g id="Page-1" stroke="none" stroke-width="1" fill="none" fill-rule="evenodd">
        <g id="Dribbble-Light-Preview" transform="translate(-420.000000, -3881.000000)" fill="currentcolor">
            <g id="icons" transform="translate(56.000000, 160.000000)">
                <path d="M376.083,3725.667 C376.083,3724.562 376.978,3723.667 378.083,3723.667 C379.188,3723.667 380.083,3724.562 380.083,3725.667 C380.083,3726.772 379.188,3727.667 378.083,3727.667 C376.978,3727.667 376.083,3726.772 376.083,3725.667 L376.083,3725.667 Z M382,3733.086 L377.987,3729.074 L377.971,3729.089 L377.955,3729.074 L376.525,3730.504 L371.896,3725.876 L371.881,3725.892 L371.865,3725.876 L366,3731.741 L366,3723 L382,3723 L382,3733.086 Z M364,3737 L384,3737 L384,3721 L364,3721 L364,3737 Z" id="image_picture-[#971]">

</path>
            </g>
        </g>
    </g>
</svg>
                    </div>
                    <input type='file' accept='image/*,video/*' onChange={handleImageChange} className='hidden' id='post'/>
                   </label>
                </div>

                <hr className='my-4 text-gray-300'></hr>
                <div className='flex justify-end'>
                    <button type='submit' className='bg-blue-500 transition-hover duration-200 cursor-pointer hover:bg-blue-600 rounded-full px-4 py-1 font-semibold text-white'>{isPending? "Posting" : "Post"}</button>
                </div>
               </div>




            </form>
        </div>
    )}
    </>
  )
}

export default PostPopUp