import React, { useState } from "react";
import Stepper, { type Step } from "../component/Stepper";
import Step1UserBasic, { type UserBasicData } from "./Step1UserBasic";
import Step2KYC, { type UserKYCData } from "./Step2KYC";
import Step3InvestmentProfile, { type UserInvestmentProfileData } from "./Step3InvestmentProfile";
import Step4InvestmentDetails, { type UserInvestmentDetailsData } from "./Step4InvestmentDetails";
import Step5WalletSecurity, { type UserWalletSecurityData } from "./Step5WalletSecurity";
import Step6Review from "./Step6Review";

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
    },
  });

  const [data3, setData3] = useState<UserInvestmentProfileData>({
    crrStatus: "",
    annualIncomeRange: {
      min: "",
      max: "",
    },
    investmentExperience: "",
    riskTolerance: "",
  });

  const [data4, setData4] = useState<UserInvestmentDetailsData>({
    amount: "",
    type: "",
    duration: "",
    cryptoAssets: "",
  });

  const [data5, setData5] = useState<UserWalletSecurityData>({
    walletType: "",
    walletAddress: "",
    enable2FA: false,
    backupConfirmation: false,
  });

  const handlePrev = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 1));
  };

  const handleSubmit = () => {
    console.log("Submitting all data:", { data1, data2, data3, data4, data5 });
    alert("Form submitted successfully!");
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
          onNext={() => setCurrentStep(2)} />
      ),
    },
    {
      id: 2,
      label: "KYC",
      description: "Regulatory Requirement",
      component: (
        <Step2KYC
          data={data2}
          onChange={setData2}
          onNext={() => setCurrentStep(3)} />
      ),
    },
    {
      id: 3,
      label: "Investment Profile",
      description: "Understand risk appetite",
      component: (
        <Step3InvestmentProfile
          data={data3}
          onChange={setData3}
          onNext={() => setCurrentStep(4)} />
      ),
    },
    {
      id: 4,
      label: "Investment Details",
      description: "Actual crypto investment info",
      component: (
        <Step4InvestmentDetails
          data={data4}
          onChange={setData4}
          onNext={() =>
            setCurrentStep(5)} />
      ),
    },
    {
      id: 5,
      label: "Wallet & Security",
      description: "Where the crypto will go",
      component: (
        <Step5WalletSecurity data={data5} onChange={setData5} onNext={() => setCurrentStep(6)} />
      ),
    },
    {
      id: 6,
      label: "Review & Confirmation",
      description: "Final check before submission",
      component: (
        <Step6Review
          basicData={data1}
          kycData={data2}
          profileData={data3}
          investmentData={data4}
          walletData={data5}
          onSubmit={handleSubmit}
        />
      ),
    },
  ];

  return (
    <div className="container mt-5">
      <Stepper steps={steps} currentStep={currentStep} onPrev={handlePrev} />
    </div>
  );
};

export default FormPreview;
