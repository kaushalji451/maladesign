import React from 'react'

const PopupImage = ({popupImg,setPopupImg}) => {
  return (
     <div
          className="fixed inset-0 bg-black/80 flex justify-center items-center z-50 cursor-pointer"
          onClick={() => setPopupImg(null)}
        >
          <img
            src={popupImg}
            alt="Full view"
            className="max-w-full max-h-full object-contain rounded-lg shadow-xl"
          />
        </div>
  )
}

export default PopupImage
