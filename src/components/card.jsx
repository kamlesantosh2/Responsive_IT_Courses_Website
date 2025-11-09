import React from 'react'

export const Card = (props) => {
  return (
    <div>
      
    <div className="flex flex-col  bg-gray-200 border border-gray-900 shadow-2xs rounded-xl dark:border-nautral-700 dark:shadow-nautral-700/70 neu w-[270px] m-4">
  <img className="w-full h-auto rounded-t-xl" src={props.Card.imageUrl} alt="Card Image"/>
  <div className="p-4 md:p-5">
    <h3 class="text-lg font-bold text-gray-800">
      {props.Card.name}
    </h3>
    <p className="mt-1 text-gray-500 dark:text-nautral-400">
     {props.Card.description}
    </p>
    <a class="mt-2 py-2 px-3 inline-flex justify-center items-center gap-x-2 text-sm font-medium rounded-lg border border-transparent bg-gray-900 text-white hover:bg-blue-700 focus:outline-hidden focus:bg-blue-700 disabled:opacity-50 disabled:pointer-events-none" href="#">
      Enroll Now
    </a>
  </div>
</div>
    </div>
  )
}

export default Card