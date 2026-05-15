import Button from "../components/Button"
import ReadMoreText from "../components/Extra/ReadMoreText"
import { useGetLoggedUser } from "../controller/authController"

const Profile = () => {

const {data,isLoading,isError}=useGetLoggedUser();
  

  return (
     <div className="md:ml-7 flex justify-center pt-16 md:pt-20 px-2 pb-2 ">
     
 <div className="flex flex-col gap-2">

    
       <div className="bg-[#FFFFFF]  overflow-hidden border border-[silver] rounded-lg relative">
        <div className='h-[200px] min-w-200 cursor-pointer overflow-hidden'>
        <img src={data.coverImage.imageUrl} className=" h-full w-full object-cover object-center"/>
        
        
        <div className="absolute top-[110px] left-8 bg-white  cursor-pointer w-35 h-35 rounded-full  flex items-center justify-center">
        <img src={data.profileImage.imageUrl} className="w-32 h-32 rounded-full "/>
        </div>
        </div>




          <div className="mt-5 px-8 flex justify-end">
            <button className="cursor-pointer transistion-hover duration-300 hover:bg-gray-100 rounded-full h-10 w-10 flex items-center justify-center">
              <div className='w-6'>
                <svg className="w-full h-full" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path fill-rule="evenodd" clip-rule="evenodd" d="M20.8477 1.87868C19.6761 0.707109 17.7766 0.707105 16.605 1.87868L2.44744 16.0363C2.02864 16.4551 1.74317 16.9885 1.62702 17.5692L1.03995 20.5046C0.760062 21.904 1.9939 23.1379 3.39334 22.858L6.32868 22.2709C6.90945 22.1548 7.44285 21.8693 7.86165 21.4505L22.0192 7.29289C23.1908 6.12132 23.1908 4.22183 22.0192 3.05025L20.8477 1.87868ZM18.0192 3.29289C18.4098 2.90237 19.0429 2.90237 19.4335 3.29289L20.605 4.46447C20.9956 4.85499 20.9956 5.48815 20.605 5.87868L17.9334 8.55027L15.3477 5.96448L18.0192 3.29289ZM13.9334 7.3787L3.86165 17.4505C3.72205 17.5901 3.6269 17.7679 3.58818 17.9615L3.00111 20.8968L5.93645 20.3097C6.13004 20.271 6.30784 20.1759 6.44744 20.0363L16.5192 9.96448L13.9334 7.3787Z" fill="#0F0F0F"/>
</svg>
              </div>
            </button>
          </div>
        <div className='px-8 pt- pb-5'>
          <div className="flex justify-between mb-4">
            <div className="w-[70%] ">
              <p className="font-semibold text-[24px]">{data.userName}</p>
              <p className="text-[18px]">{data.status}</p>
              <p className="text-[14px] pt-1">{data.userPlace} • <span className="font-bold text-[#0A66C2] cursor-pointer hover:underline">Contact info</span> </p>
              <span className="text-[#0A66C2] font-semibold cursor-pointer hover:underline">30 connections</span>
            </div>


            <div className="w-[30%]">
              {/* adding company/college worked */}
            </div>
          </div>
          <Button title="Add profile section" py="2"/>
        </div>
      </div>
    



    <div className="bg-[#FFFFFF] w-200  border border-[silver] rounded-lg p-8">
      <div className="flex justify-between pb-3 items-center">
        <p className="font-semibold text-[24px]">About</p>
        <button className="cursor-pointer transistion-hover duration-300 hover:bg-gray-100 rounded-full h-10 w-10 flex items-center justify-center">
              <div className='w-6'>
                <svg className="w-full h-full" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path fill-rule="evenodd" clip-rule="evenodd" d="M20.8477 1.87868C19.6761 0.707109 17.7766 0.707105 16.605 1.87868L2.44744 16.0363C2.02864 16.4551 1.74317 16.9885 1.62702 17.5692L1.03995 20.5046C0.760062 21.904 1.9939 23.1379 3.39334 22.858L6.32868 22.2709C6.90945 22.1548 7.44285 21.8693 7.86165 21.4505L22.0192 7.29289C23.1908 6.12132 23.1908 4.22183 22.0192 3.05025L20.8477 1.87868ZM18.0192 3.29289C18.4098 2.90237 19.0429 2.90237 19.4335 3.29289L20.605 4.46447C20.9956 4.85499 20.9956 5.48815 20.605 5.87868L17.9334 8.55027L15.3477 5.96448L18.0192 3.29289ZM13.9334 7.3787L3.86165 17.4505C3.72205 17.5901 3.6269 17.7679 3.58818 17.9615L3.00111 20.8968L5.93645 20.3097C6.13004 20.271 6.30784 20.1759 6.44744 20.0363L16.5192 9.96448L13.9334 7.3787Z" fill="#0F0F0F"/>
</svg>
              </div>
            </button>
      </div>
     <ReadMoreText text={data.about} maxlength={250}/>
    </div>


    <div className="bg-[#FFFFFF] border border-[silver] rounded-lg p-8">
      <div className="flex justify-between items-center">
        <div>
          <p className="font-semibold text-[18px]">Activity</p>
          <p className="text-[#0A66C2] font-semibold cursor-pointer hover:underline">30 followers</p>
        </div>
        <div className="flex gap-3 items-center">
          <div>
            <Button title="Create a post"/>
          </div>
          <button className="cursor-pointer transistion-hover duration-300 hover:bg-gray-100 rounded-full h-10 w-10 flex items-center justify-center">
              <div className='w-6'>
                <svg className="w-full h-full" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path fill-rule="evenodd" clip-rule="evenodd" d="M20.8477 1.87868C19.6761 0.707109 17.7766 0.707105 16.605 1.87868L2.44744 16.0363C2.02864 16.4551 1.74317 16.9885 1.62702 17.5692L1.03995 20.5046C0.760062 21.904 1.9939 23.1379 3.39334 22.858L6.32868 22.2709C6.90945 22.1548 7.44285 21.8693 7.86165 21.4505L22.0192 7.29289C23.1908 6.12132 23.1908 4.22183 22.0192 3.05025L20.8477 1.87868ZM18.0192 3.29289C18.4098 2.90237 19.0429 2.90237 19.4335 3.29289L20.605 4.46447C20.9956 4.85499 20.9956 5.48815 20.605 5.87868L17.9334 8.55027L15.3477 5.96448L18.0192 3.29289ZM13.9334 7.3787L3.86165 17.4505C3.72205 17.5901 3.6269 17.7679 3.58818 17.9615L3.00111 20.8968L5.93645 20.3097C6.13004 20.271 6.30784 20.1759 6.44744 20.0363L16.5192 9.96448L13.9334 7.3787Z" fill="#0F0F0F"/>
</svg>
              </div>
            </button>
        </div>
      </div>



    </div>


    <div className="bg-[#FFFFFF] border border-[silver] rounded-lg p-8">
      <div className="flex justify-between items-center">
        <p className="font-semibold text-[18px]">Experience</p>
        <div className="flex gap-3">
          <button className="cursor-pointer transistion-hover duration-300 hover:bg-gray-100 rounded-full h-10 w-10 flex items-center justify-center">
              <div className='w-6'>
                <svg className="w-full h-full" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
<title/>
<g id="Complete">
<g data-name="add" id="add-2">
<g>
<line fill="none" stroke="#000000" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" x1="12" x2="12" y1="19" y2="5"/>
<line fill="none" stroke="#000000" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" x1="5" x2="19" y1="12" y2="12"/>
</g>
</g>
</g>
</svg>
              </div>
            </button>

          <button className="cursor-pointer transistion-hover duration-300 hover:bg-gray-100 rounded-full h-10 w-10 flex items-center justify-center">
              <div className='w-6'>
                <svg className="w-full h-full" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path fill-rule="evenodd" clip-rule="evenodd" d="M20.8477 1.87868C19.6761 0.707109 17.7766 0.707105 16.605 1.87868L2.44744 16.0363C2.02864 16.4551 1.74317 16.9885 1.62702 17.5692L1.03995 20.5046C0.760062 21.904 1.9939 23.1379 3.39334 22.858L6.32868 22.2709C6.90945 22.1548 7.44285 21.8693 7.86165 21.4505L22.0192 7.29289C23.1908 6.12132 23.1908 4.22183 22.0192 3.05025L20.8477 1.87868ZM18.0192 3.29289C18.4098 2.90237 19.0429 2.90237 19.4335 3.29289L20.605 4.46447C20.9956 4.85499 20.9956 5.48815 20.605 5.87868L17.9334 8.55027L15.3477 5.96448L18.0192 3.29289ZM13.9334 7.3787L3.86165 17.4505C3.72205 17.5901 3.6269 17.7679 3.58818 17.9615L3.00111 20.8968L5.93645 20.3097C6.13004 20.271 6.30784 20.1759 6.44744 20.0363L16.5192 9.96448L13.9334 7.3787Z" fill="#0F0F0F"/>
</svg>
              </div>
            </button>
        </div>
      </div>
    </div>


    {data && (
      <div className="bg-[#FFFFFF] border border-[silver] rounded-lg p-8">
      <div className="flex justify-between items-center">
        <p className="font-semibold text-[18px]">Education</p>
        <div className="flex gap-3">
          <button className="cursor-pointer transistion-hover duration-300 hover:bg-gray-100 rounded-full h-10 w-10 flex items-center justify-center">
              <div className='w-6'>
                <svg className="w-full h-full" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
<title/>
<g id="Complete">
<g data-name="add" id="add-2">
<g>
<line fill="none" stroke="#000000" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" x1="12" x2="12" y1="19" y2="5"/>
<line fill="none" stroke="#000000" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" x1="5" x2="19" y1="12" y2="12"/>
</g>
</g>
</g>
</svg>
              </div>
            </button>

          <button className="cursor-pointer transistion-hover duration-300 hover:bg-gray-100 rounded-full h-10 w-10 flex items-center justify-center">
              <div className='w-6'>
                <svg className="w-full h-full" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path fill-rule="evenodd" clip-rule="evenodd" d="M20.8477 1.87868C19.6761 0.707109 17.7766 0.707105 16.605 1.87868L2.44744 16.0363C2.02864 16.4551 1.74317 16.9885 1.62702 17.5692L1.03995 20.5046C0.760062 21.904 1.9939 23.1379 3.39334 22.858L6.32868 22.2709C6.90945 22.1548 7.44285 21.8693 7.86165 21.4505L22.0192 7.29289C23.1908 6.12132 23.1908 4.22183 22.0192 3.05025L20.8477 1.87868ZM18.0192 3.29289C18.4098 2.90237 19.0429 2.90237 19.4335 3.29289L20.605 4.46447C20.9956 4.85499 20.9956 5.48815 20.605 5.87868L17.9334 8.55027L15.3477 5.96448L18.0192 3.29289ZM13.9334 7.3787L3.86165 17.4505C3.72205 17.5901 3.6269 17.7679 3.58818 17.9615L3.00111 20.8968L5.93645 20.3097C6.13004 20.271 6.30784 20.1759 6.44744 20.0363L16.5192 9.96448L13.9334 7.3787Z" fill="#0F0F0F"/>
</svg>
              </div>
            </button>
        </div>
      </div>

      {data.education.map((e)=>(
        <div>
          <p className="font-semibold text-[18px]">{e.collegeName}</p>
          <p>{e.course}</p>
          <p className="text-gray-500 text-[14px]">2022 - {e.endYear}</p>
        </div>
      ))}




    </div>
    )}


    <div className="bg-[#FFFFFF]  border border-[silver] rounded-lg p-8">
      <div className="flex justify-between items-center">
        <p className="font-semibold text-[18px]">Licenses & certifications</p>
        <div className="flex gap-3">
          <button className="cursor-pointer transistion-hover duration-300 hover:bg-gray-100 rounded-full h-10 w-10 flex items-center justify-center">
              <div className='w-6'>
                <svg className="w-full h-full" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
<title/>
<g id="Complete">
<g data-name="add" id="add-2">
<g>
<line fill="none" stroke="#000000" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" x1="12" x2="12" y1="19" y2="5"/>
<line fill="none" stroke="#000000" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" x1="5" x2="19" y1="12" y2="12"/>
</g>
</g>
</g>
</svg>
              </div>
            </button>

          <button className="cursor-pointer transistion-hover duration-300 hover:bg-gray-100 rounded-full h-10 w-10 flex items-center justify-center">
              <div className='w-6'>
                <svg className="w-full h-full" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path fill-rule="evenodd" clip-rule="evenodd" d="M20.8477 1.87868C19.6761 0.707109 17.7766 0.707105 16.605 1.87868L2.44744 16.0363C2.02864 16.4551 1.74317 16.9885 1.62702 17.5692L1.03995 20.5046C0.760062 21.904 1.9939 23.1379 3.39334 22.858L6.32868 22.2709C6.90945 22.1548 7.44285 21.8693 7.86165 21.4505L22.0192 7.29289C23.1908 6.12132 23.1908 4.22183 22.0192 3.05025L20.8477 1.87868ZM18.0192 3.29289C18.4098 2.90237 19.0429 2.90237 19.4335 3.29289L20.605 4.46447C20.9956 4.85499 20.9956 5.48815 20.605 5.87868L17.9334 8.55027L15.3477 5.96448L18.0192 3.29289ZM13.9334 7.3787L3.86165 17.4505C3.72205 17.5901 3.6269 17.7679 3.58818 17.9615L3.00111 20.8968L5.93645 20.3097C6.13004 20.271 6.30784 20.1759 6.44744 20.0363L16.5192 9.96448L13.9334 7.3787Z" fill="#0F0F0F"/>
</svg>
              </div>
            </button>
        </div>
      </div>
    </div>


    <div className="bg-[#FFFFFF] overflow-hidden border border-[silver] rounded-lg">
      <div className="flex justify-between items-center px-8 pt-8">
        <p className="font-semibold text-[18px]">Skills</p>
        <div className="flex gap-3">
          <button className="cursor-pointer transistion-hover duration-300 hover:bg-gray-100 rounded-full h-10 w-10 flex items-center justify-center">
              <div className='w-6'>
                <svg className="w-full h-full" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
<title/>
<g id="Complete">
<g data-name="add" id="add-2">
<g>
<line fill="none" stroke="#000000" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" x1="12" x2="12" y1="19" y2="5"/>
<line fill="none" stroke="#000000" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" x1="5" x2="19" y1="12" y2="12"/>
</g>
</g>
</g>
</svg>
              </div>
            </button>

          <button className="cursor-pointer transistion-hover duration-300 hover:bg-gray-100 rounded-full h-10 w-10 flex items-center justify-center">
              <div className='w-6'>
                <svg className="w-full h-full" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path fill-rule="evenodd" clip-rule="evenodd" d="M20.8477 1.87868C19.6761 0.707109 17.7766 0.707105 16.605 1.87868L2.44744 16.0363C2.02864 16.4551 1.74317 16.9885 1.62702 17.5692L1.03995 20.5046C0.760062 21.904 1.9939 23.1379 3.39334 22.858L6.32868 22.2709C6.90945 22.1548 7.44285 21.8693 7.86165 21.4505L22.0192 7.29289C23.1908 6.12132 23.1908 4.22183 22.0192 3.05025L20.8477 1.87868ZM18.0192 3.29289C18.4098 2.90237 19.0429 2.90237 19.4335 3.29289L20.605 4.46447C20.9956 4.85499 20.9956 5.48815 20.605 5.87868L17.9334 8.55027L15.3477 5.96448L18.0192 3.29289ZM13.9334 7.3787L3.86165 17.4505C3.72205 17.5901 3.6269 17.7679 3.58818 17.9615L3.00111 20.8968L5.93645 20.3097C6.13004 20.271 6.30784 20.1759 6.44744 20.0363L16.5192 9.96448L13.9334 7.3787Z" fill="#0F0F0F"/>
</svg>
              </div>
            </button>
        </div>
      </div>
      {data.skills.map((s)=>(
        <div className="px-8 font-semibold">
          <p className="my-3">{s}</p>
          <hr className="text-[silver]"></hr>
        </div>
      ))}
      <hr className="text-[silver]"></hr>
      <div className="flex items-center gap-2 justify-center p-2 font-semibold cursor-pointer hover:bg-gray-200 transition-hover duration-200">
        <p>{`Show all ${data.skills.length} skills`}</p>
        <div className="w-4">
          <svg className="w-full h-full" viewBox="0 -6.5 38 38" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    
    <title>right-arrow</title>
    <desc>Created with Sketch.</desc>
    <g id="icons" stroke="none" stroke-width="1" fill="none" fill-rule="evenodd">
        <g id="ui-gambling-website-lined-icnos-casinoshunter" transform="translate(-1511.000000, -158.000000)" fill="#1C1C1F" fill-rule="nonzero">
            <g id="1" transform="translate(1350.000000, 120.000000)">
                <path d="M187.812138,38.5802109 L198.325224,49.0042713 L198.41312,49.0858421 C198.764883,49.4346574 198.96954,49.8946897 199,50.4382227 L198.998248,50.6209428 C198.97273,51.0514917 198.80819,51.4628128 198.48394,51.8313977 L198.36126,51.9580208 L187.812138,62.4197891 C187.031988,63.1934036 185.770571,63.1934036 184.990421,62.4197891 C184.205605,61.6415481 184.205605,60.3762573 184.990358,59.5980789 L192.274264,52.3739093 L162.99947,52.3746291 C161.897068,52.3746291 161,51.4850764 161,50.3835318 C161,49.2819872 161.897068,48.3924345 162.999445,48.3924345 L192.039203,48.3917152 L184.990421,41.4019837 C184.205605,40.6237427 184.205605,39.3584519 184.990421,38.5802109 C185.770571,37.8065964 187.031988,37.8065964 187.812138,38.5802109 Z" id="right-arrow">

</path>
            </g>
        </g>
    </g>
</svg>
        </div>
      </div>
    </div>






     </div>
     

      

    </div>
  )
}

export default Profile