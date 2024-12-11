import React from 'react'

interface TitleWithButtonsProps {
  title: string;
  subTitle?: string;
  buttons: React.ReactNode[];
  children?: React.ReactNode;
}
const TitleWithButtons:React.FC<TitleWithButtonsProps> = ({ title, subTitle, buttons, children }) => {
  return (
    <div className="flex flex-col items-center ">
       <div className="flex flex-col item-start justify-start space-y-2 m-4"> 
      <h2 className='text-[20px] font-semibold'>
        {title}
      </h2>
      <p className='text-[18px]'>
      {subTitle}
      </p>
      <div className="flex flex-row space-x-8">
        {buttons}
      </div>
      {children}
      </div>
    </div>
  )
}

export default TitleWithButtons
