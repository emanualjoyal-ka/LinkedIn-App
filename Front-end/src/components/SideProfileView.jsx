import { useNavigate } from "react-router-dom";
import { useGetLoggedUser } from "../controller/authController";

const SideProfileView = () => {
  const navigate = useNavigate();


  const {data,isLoading,isError}=useGetLoggedUser();

  return (
    <div className="fixed left-80 hidden xl:block">
     {data && (
       <div className="bg-[#FFFFFF] border border-[silver] flex flex-col justify-center gap-1  px-3 rounded-lg h-52 w-55  ">
        <img
          onClick={() => navigate("/profile")}
          src={data.profileImage.imageUrl}
          className="w-16 h-16 rounded-full cursor-pointer"
        />

        <div
          onClick={() => navigate("/profile")}
          className="text-[13px] flex flex-col gap-1 hover:cursor-pointer"
        >
          <p className="font-bold text-[20px]">{data.userName}</p>
          <p>{data.status}</p>
          <p>{data.about}</p>
        </div>
      </div>
     )}

      <div className="bg-[#FFFFFF] border border-[silver] mt-2 flex flex-col justify-center gap-1  px-3 rounded-lg py-4 w-55 fixed left-80 ">
        <div
          onClick={() => navigate("/network")}
          className="text-[13px] flex hover:underline flex-col gap-1 hover:cursor-pointer"
        >
          <p className=" font-bold">Connections</p>
          <p>Grow your network</p>
        </div>
      </div>
    </div>
  );
};

export default SideProfileView;
