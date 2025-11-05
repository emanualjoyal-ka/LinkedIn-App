const AlertMsg = ({ alert, onclick }) => {
  return (
    <>
      {alert && (
        <div className="absolute bottom-4 md:left-5">
          <div className="bg-[#FFFFFF] shadow-xl rounded-lg flex items-center gap-4 pr-10 pl-4 py-5 relative">
            <div className="w-7 text-red-600">
              <svg
                fill="currentcolor"
                className="h-full w-full"
                version="1.1"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 512 512"
                xmlns:xlink="http://www.w3.org/1999/xlink"
                enable-background="new 0 0 512 512"
              >
                <path d="M256,0C114.615,0,0,114.615,0,256s114.615,256,256,256s256-114.615,256-256S397.385,0,256,0z M384,272  c0,17.673-14.328,32-32,32H160c-17.672,0-32-14.327-32-32v-32c0-17.674,14.328-32,32-32h192c17.672,0,32,14.326,32,32V272z" />
              </svg>
            </div>
            <p className="text-red-600">Someone's already using that email</p>
            <div
              onClick={onclick}
              className="w-6 absolute top-1 right-1 cursor-pointer"
            >
              <svg
                className="w-full h-full"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  fill-rule="evenodd"
                  clip-rule="evenodd"
                  d="M10.9393 12L6.9696 15.9697L8.03026 17.0304L12 13.0607L15.9697 17.0304L17.0304 15.9697L13.0607 12L17.0303 8.03039L15.9696 6.96973L12 10.9393L8.03038 6.96973L6.96972 8.03039L10.9393 12Z"
                  fill="#080341"
                />
              </svg>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default AlertMsg;
