import EnglishDatePicker from "@/shared/components/EnglishDatePicker/EnglishDatePicker";
import NepaliDatePicker from "@/shared/components/NepaliDatePicker/NepaliDatePicker";
import CalendarPicker from "@/shared/components/CalendarPicker/CalendarPicker";
import NepaliCalendar from "../Calender";

const TextAnimation = () => {
  const handleEnglishDateChange = (adDate: string) => {
    console.log("Selected English Date (AD):", adDate);
  };

  const handleNepaliDateChange = (bsDate: string) => {
    console.log("Selected Nepali Date (BS):", bsDate);
  };

  const handleDateChange = (adDate: string, bsDate: string) => {
    console.log("Selected Date (AD):", adDate);
    console.log("Selected Date (BS):", bsDate);
  };

  return (
    <>
      <h1>Dynamic Calendar </h1>
      {/* single date picker matrai use garnu pare ma , yo calender use gara  */}
      <div className="flex flex-col ">
        <h1 className="text-2xl font-bold mb-6 text-gray-800">
          Single Calendar Picker
        </h1>
        <div className="flex flex-col rounded-lg">
          {/* <div className="flex flex-col items-center gap-4">
            <EnglishDatePicker
              label="Select Date (AD)"
              value=""
              onChange={handleEnglishDateChange}
              showEnglishPicker={true}
              className="w-80"
            />

          </div> */}
          <div className="flex flex-col items-center gap-4">
            <NepaliDatePicker
              label="Select Date (BS)"
              value=""
              onChange={handleNepaliDateChange}
              className="w-64"
            />
          </div>
        </div>
      </div>

      {/* tala converted logic wala calender  and mathi ko seprate calender  */}
      <div>
        <h1>Combined Calendar Picker</h1>
        <CalendarPicker
          showEnglishPicker={true}
          showNepaliPicker={true}
          onEnglishDateChange={handleEnglishDateChange}
          onNepaliDateChange={handleNepaliDateChange}
          styles={{ gap: "2.5rem", padding: "1rem" }}
        />
      </div>
      <div>
        <NepaliCalendar onDateChange={handleDateChange} />
      </div>
    </>
  );
};

export default TextAnimation;

// import { useState, useEffect } from 'react';

// type UserType = {
//   id: number;
//   name: string;
//   email: string;
//   address: {
//     street: string;
//     city: string;
//     zipcode: string;
//   };
// };

// const TextAnimation = () => {
//   const [users, setUsers] = useState<UserType[]>([]);
//   const [loading, setLoading] = useState(true)
//   useEffect(() => {
//     const fatchUsers = async () => {
//       try {
//         const response = await fetch('https://jsonplaceholder.typicode.com/users');
//         const data: UserType[] = await response.json();
//         setUsers(data);
//         setLoading(false);
//       } catch (error) {
//         console.error(" Error :", error)
//       }
//     }; fatchUsers()
//   }, [])

//   return (
//     <div className="p-4">
//       <h1 className="text-xl font-bold mb-4">User List</h1>
//       {loading ? (
//         <p>Loading...</p>
//       ) : (
//         <ul>
//           {users.map((user) => (
//             <li key={user.id} className="border-b p-2 flex gap-12 font-bold text-xl">
//               <span className="text-red-500">{user.id}</span>
//               <span className="text-blue-500">{user.name}</span>
//               <span className="text-green-500">{user.email}</span>
//               <span className=" text-blue-700">{user.address.city}</span>
//               <span className="text-red-700">{user.address.street}</span>
//               <span className="text-gray-500">{user.address.zipcode}</span>
//             </li>
//           ))}
//         </ul>
//       )}
//     </div>
//   );
// }

// export default TextAnimation;

// import { useState } from "react"

// const TextAnimation = () => {

//   const [ count , setCount] = useState(0)

//   const handleplusClick = () =>{
//     setCount(count+1)
//   }
//    const handleResetClick = () =>{
//      setCount(0)
//    }

//   return (
//     <div className="flex flex-col items-center justify-center gap-4 ">
//       <h1 className=" text-xl font-bold mb-2">
//         Counter : {count}
//       </h1>
//       <button onClick={handleplusClick}
//         className="bg-blue-500 hover:bg-green-500 text-white px-2 py-2 rounded-md"
//         >
//         Increment
//       </button>
//       <button onClick={handleResetClick}
//         className="bg-blue-500 hover:bg-green-500 text-white px-2 py-2 rounded-md"
//         >
//         reset
//       </button>
//     </div>
//   )
// }

// export default TextAnimation

// import React from "react";
// import styled from "styled-components";
// const CoolTextAnimation: React.FC = () => {
//   return (
//     <div className="flex items-center justify-center h-screen bg-gray-900">
//       <TextContainer>
//         <span className="text" data-text="Reveal">Reveal</span>
//         <span className="text" data-text="Animation">Animation</span>
//       </TextContainer>
//     </div>
//   );
// };

// export default CoolTextAnimation;

// // Styled-components for advanced animations
// const TextContainer = styled.div`
//   .text {
//     font-size: 4rem;
//     font-weight: bold;
//     position: relative;
//     overflow: hidden;
//     display: inline-block;
//     color: transparent;
//     -webkit-text-stroke: 1px rgba(255, 255, 255, 0.8);

//     /* Lighting effect */
//     text-shadow:
//       0 0 5px rgba(255, 255, 255, 0.5),
//       0 0 15px rgba(255, 255, 255, 0.4),
//       0 0 30px rgba(255, 255, 255, 0.3),
//       0 0 50px rgba(255, 128, 0, 0.2),
//       0 0 80px rgba(229, 46, 113, 0.2),
//       0 0 100px rgba(255, 128, 0, 0.1);

//     &::before {
//       content: attr(data-text);
//       position: absolute;
//       top: 0;
//       left: 0;
//       width: 100%;
//       height: 100%;
//       color: rgba(255, 255, 255, 0.1);
//       z-index: 1;
//       filter: blur(5px);
//     }

//     /* Gradient background animation */
//     &::after {
//       content: attr(data-text);
//       position: absolute;
//       top: 0;
//       left: 0;
//       width: 100%;
//       height: 100%;
//       background: linear-gradient(
//         120deg,
//         #ff8a00,
//         #e52e71,
//         #9b59b6,
//         #3498db
//       );
//       background-clip: text;
//       -webkit-background-clip: text;
//       color: transparent;
//       animation: gradientFlow 3s ease-in-out infinite,
//         textGlow 2s ease-in-out infinite alternate;
//     }
//   }

//   /* Animations */
//   @keyframes gradientFlow {
//     0% {
//       background-position: 0% 50%;
//     }
//     50% {
//       background-position: 100% 50%;
//     }
//     100% {
//       background-position: 0% 50%;
//     }
//   }

//   @keyframes textGlow {
//     0% {
//       text-shadow:
//         0 0 10px rgba(255, 128, 0, 0.5),
//         0 0 20px rgba(229, 46, 113, 0.5),
//         0 0 30px rgba(255, 128, 0, 0.4),
//         0 0 40px rgba(229, 46, 113, 0.4),
//         0 0 50px rgba(255, 128, 0, 0.3);
//     }
//     100% {
//       text-shadow:
//         0 0 20px rgba(255, 255, 255, 0.8),
//         0 0 40px rgba(255, 255, 255, 0.7),
//         0 0 60px rgba(255, 128, 0, 0.6),
//         0 0 80px rgba(229, 46, 113, 0.5),
//         0 0 100px rgba(255, 128, 0, 0.4);
//     }
//   }
// `;
