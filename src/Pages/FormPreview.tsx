import React, { useState } from "react";
import Step1UserBasic, { type UserBasicData } from "./Step1UserBasic";
import Stepper, { type Step } from "../component/Stepper";
import type { UserKYCData } from "./Step2KYC";
import Step2KYC from "./Step2KYC";

const FormPreview: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(1);

  const [data1, setData1] = useState<UserBasicData>({
    fullName: "",
    email: "",
    mobile: "",
    country: "",
    currency: "",
  });

  const [data2, setData2] = useState<UserKYCData>({
    dob: "",
    idProof: "",
    document: null,
    address: {
      street: "",
      city: "",
      state: "",
      zip: "",
    }
  });

  const handlePrev = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
  };

  const steps: Step[] = [
    {
      id: 1,
      label: "User Basic",
      description: "Identify the investor",
      component: (
        <Step1UserBasic
          data={data1}
          onChange={setData1}
          onNext={() => setCurrentStep(2)}
        />
      )
    },
    {
      id: 2,
      label: "KYC",
      description: "Regulatory Requirement",
      component: (
        <Step2KYC
          data={data2}
          onChange={setData2}
          onNext={() => setCurrentStep(3)}
        />
      )
    }
  ];

  return (
    <div className="container mt-5">
      <Stepper
        steps={steps}
        currentStep={currentStep}
        onPrev={handlePrev}
      />
    </div>
  );
};

export default FormPreview;
