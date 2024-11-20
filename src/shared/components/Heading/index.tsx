import React from 'react'

interface HeadingProps {
  title: string;
  children: React.ReactNode;
}
const Heading:React.FC<HeadingProps> = ({ title, children }) => {
  return (
    <div className="flex items-center justify-between p-4">
      <div className="text-lg font-semibold text-gray-700">
        {title}
      </div>

     
      <div className="flex items-center space-x-4">
        {children}
      </div>
    </div>
  )
}

export default Heading 
