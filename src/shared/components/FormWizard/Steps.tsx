// import React from "react";
// interface StepProps {
//   label: string;
//   value: string;
//   name: string;
//   onChange: (value: string, name: string) => void;
// }

// const StepOne: React.FC<StepProps> = ({ label, value, name, onChange }) => {
//   return (
//     <div>
//       <h2>Step 1</h2>
//       <label>{label}</label>
//       <input
//         type="text"
//         value={value}
//         name={name}
//         onChange={(e) => onChange(e.target.value, e.target.name)}
//       />
//     </div>
//   );
// };

// const StepTwo: React.FC<StepProps> = ({ label, value, name, onChange }) => {
//   return (
//     <div>
//       <h2>Step 2</h2>
//       <label>{label}</label>
//       <input
//         style={{ marginLeft: "5px" }}
//         type="text"
//         value={value}
//         name={name}
//         onChange={(e) => onChange(e.target.value, e.target.name)}
//       />
//     </div>
//   );
// };

// const StepThree: React.FC<StepProps> = ({ label, value, name, onChange }) => {
//   return (
//     <div>
//       <h2>Step 3</h2>
//       <label>{label}</label>
//       <input
//         type="number"
//         value={value}
//         name={name}
//         onChange={(e) => onChange(e.target.value, e.target.name)}
//       />
//     </div>
//   );
// };

// export { StepOne, StepTwo, StepThree };
import React from "react";

interface StepProps {
  value: { [key: string]: string };
  onChange: (value: string, name: string) => void;
}

const StepOne: React.FC<StepProps> = ({ value, onChange }) => {
  return (
    <div>
      <h2>Step 1: Personal Information</h2>

      <label>Name</label>
      <input
        type="text"
        value={value.name || ""}
        name="name"
        onChange={(e) => onChange(e.target.value, e.target.name)}
        placeholder="Enter your name"
      />

      <label>Address</label>
      <input
        type="text"
        value={value.address || ""}
        name="address"
        onChange={(e) => onChange(e.target.value, e.target.name)}
        placeholder="Enter your address"
      />

      <label>Phone</label>
      <input
        type="tel"
        value={value.phone || ""}
        name="phone"
        onChange={(e) => onChange(e.target.value, e.target.name)}
        placeholder="Enter your phone number"
      />

      <label>Gender</label>
      <select
        value={value.gender || ""}
        name="gender"
        onChange={(e) => onChange(e.target.value, e.target.name)}
      >
        <option value="">Select your gender</option>
        <option value="male">Male</option>
        <option value="female">Female</option>
        <option value="other">Other</option>
      </select>
    </div>
  );
};

const StepTwo: React.FC<StepProps> = ({ value, onChange }) => {
  return (
    <div>
      <h2>Step 2: Additional Information</h2>

      <label>Email</label>
      <input
        type="email"
        value={value.email || ""}
        name="email"
        onChange={(e) => onChange(e.target.value, e.target.name)}
        placeholder="Enter your email"
      />

      <label>Country</label>
      <input
        type="text"
        value={value.country || ""}
        name="country"
        onChange={(e) => onChange(e.target.value, e.target.name)}
        placeholder="Enter your country"
      />

      <label>Occupation</label>
      <input
        type="text"
        value={value.occupation || ""}
        name="occupation"
        onChange={(e) => onChange(e.target.value, e.target.name)}
        placeholder="Enter your occupation"
      />
    </div>
  );
};

const StepThree: React.FC<StepProps> = ({ value, onChange }) => {
  return (
    <div>
      <h2>Step 3: Age Information</h2>

      <label>Age</label>
      <input
        type="number"
        value={value.age || ""}
        name="age"
        onChange={(e) => onChange(e.target.value, e.target.name)}
        placeholder="Enter your age"
      />
    </div>
  );
};

export { StepOne, StepTwo, StepThree };
