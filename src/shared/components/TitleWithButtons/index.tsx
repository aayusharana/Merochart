import React from 'react'

interface TitleWithButtonsProps {
  title: string;
  subTitle?: string;
  buttons: React.ReactNode[];
  children?: React.ReactNode;
}
const TitleWithButtons:React.FC<TitleWithButtonsProps> = ({ title, subTitle, buttons, children }) => {
  return (
    <div className="flex flex-col justify-center items-center space-y-2 m-4">
      <h2 className='text-[20px] font-semibold'>
        {title}
      </h2>
      <p className='text-[18px] font-semibold'>
      {subTitle}
      </p>
      <div className="flex flex-row space-x-4 justify-center">
        {buttons}
      </div>
      {children}
    </div>
  )
}

export default TitleWithButtons
