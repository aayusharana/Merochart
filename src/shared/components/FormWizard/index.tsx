// import React, { useState } from 'react';
// import { Button, message, Steps, theme } from 'antd';


// const FormWizard: React.FC = ({steps}: any) => {
//   const { token } = theme.useToken();
//   const [current, setCurrent] = useState(0);

//   const next = () => {
//     setCurrent(current + 1);
//   };

//   const prev = () => {
//     setCurrent(current - 1);
//   };

//   const items = steps.map((item) => ({ key: item.title, title: item.title }));

//   console.log(items)

//   const contentStyle: React.CSSProperties = {
//     lineHeight: '260px',
//     textAlign: 'center',
//     color: token.colorTextTertiary,
//     backgroundColor: token.colorFillAlter,
//     borderRadius: token.borderRadiusLG,
//     border: `1px dashed ${token.colorBorder}`,
//     marginTop: 16,
//   };

//   return (
//     <>
//       <Steps current={current} items={items} />
//       <div style={contentStyle}>{steps[current].content}</div>
//       <div style={{ marginTop: 24 }}>
//         {current < steps.length - 1 && (
//           <Button type="primary" onClick={() => next()}>
//             Next
//           </Button>
//         )}
//         {current === steps.length - 1 && (
//           <Button type="primary" onClick={() => message.success('Processing complete!')}>
//             Done
//           </Button>
//         )}
//         {current > 0 && (
//           <Button style={{ margin: '0 8px' }} onClick={() => prev()}>
//             Previous
//           </Button>
//         )}
//       </div>
//     </>
//   );
// };

// export default FormWizard;


import React, { useState } from 'react';

interface FormWizardProps {
  children: React.ReactNode[];
}

const Wizardform: React.FC<FormWizardProps> = ({ children }) => {
  const [currentStep, setCurrentStep] = useState(0);

  const nextStep = () => {
    setCurrentStep((prev) => Math.min(prev + 1, children.length - 1));
  };

  const prevStep = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 0));
  };

  const isLastStep = currentStep === children.length - 1;

  return (
    <div>
      <div>{children[currentStep]}</div>
      <div style={{ marginTop: '20px' }}>
        <button onClick={prevStep} disabled={currentStep === 0}>
          Previous
        </button>
        <button onClick={nextStep} disabled={isLastStep} style={{marginLeft: '10px'}}>
          Next
        </button>
        {isLastStep && <button style={{marginLeft: '10px'}}>Submit</button>}
      </div>
    </div>
  );
};

export default Wizardform;
