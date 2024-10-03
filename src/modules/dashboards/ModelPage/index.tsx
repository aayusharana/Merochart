import React, { useState } from "react";
import { FirstModel, SecondModel, ThirdModel, FourthModel } from "../../../shared/components/Modal/ModelSize";

const ModelPage: React.FC = () => {
  const [isFirstModelOpen, setIsFirstModelOpen] = useState(false);
  const [isSecondModelOpen, setIsSecondModelOpen] = useState(false);
  const [isThirdModelOpen, setIsThirdModelOpen] = useState(false)
  const [isFourthModelOpen, setFourthModelOpen] = useState(false)

  return (
    <div style={{ display: "flex", gap: "10px"}}>
      <button onClick={() => setIsFirstModelOpen(true)} style={{ backgroundColor: "red", color: "white" }}>Modal</button>
      <button onClick={() => setIsSecondModelOpen(true)} style={{ backgroundColor: "blue" , color: "white"  }}>Golu</button>
      <button onClick={() => setIsThirdModelOpen(true)} style={{ backgroundColor: "green" , color: "white"  }}>Click Me</button>
      <button onClick={() => setFourthModelOpen(true)} style={{ backgroundColor: "blue" , color: "white"  }}> Click Me</button>

      <FirstModel isOpen={isFirstModelOpen} onClose={() => setIsFirstModelOpen(false)}>
        <h1>Modal Heading here</h1>
        <p>Modelss content .</p>
      </FirstModel>

      <SecondModel isOpen={isSecondModelOpen} onClose={() => setIsSecondModelOpen(false)}>
        <h1>Medium </h1>
        <p>This is the content of the second modal........</p>
      </SecondModel>
      <ThirdModel isOpen={isThirdModelOpen} onClose={() => setIsThirdModelOpen(false)}>
        <h1>Medium </h1>
        <p>This is the content of the second modal........</p>
      </ThirdModel>
      <FourthModel isOpen={isFourthModelOpen} onClose={() => setFourthModelOpen(false)}>
        <h1>Medium </h1>
        <p>This is the content of the second modal........</p>
      </FourthModel>
    </div>
  );
};

export default ModelPage;
