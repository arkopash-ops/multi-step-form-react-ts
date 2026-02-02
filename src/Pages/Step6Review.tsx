import React from 'react';
import type { UserBasicData } from './Step1UserBasic';
import type { UserKYCData } from './Step2KYC';
import type { UserInvestmentProfileData } from './Step3InvestmentProfile';
import type { UserInvestmentDetailsData } from './Step4InvestmentDetails';
import type { UserWalletSecurityData } from './Step5WalletSecurity';

interface Step6ReviewProps {
    basicData: UserBasicData;
    kycData: UserKYCData;
    profileData: UserInvestmentProfileData;
    investmentData: UserInvestmentDetailsData;
    walletData: UserWalletSecurityData;
    onSubmit: () => void;
}

const Step6Review: React.FC<Step6ReviewProps> = ({ basicData, kycData, profileData, investmentData, walletData, onSubmit }) => {
    return (
        <div className="container-xl">
            <div className="row g-3">

                {/* Step 1: User Basic Summary */}
                <div className="col-12">
                    <h5>User Basic Details</h5>
                    <ul className="list-group">
                        <li className="list-group-item"><strong>Full Name:</strong> {basicData.fullName}</li>
                        <li className="list-group-item"><strong>Email:</strong> {basicData.email}</li>
                        <li className="list-group-item"><strong>Mobile:</strong> {basicData.mobile}</li>
                        <li className="list-group-item"><strong>Country:</strong> {basicData.country}</li>
                        <li className="list-group-item"><strong>Currency:</strong> {basicData.currency}</li>
                    </ul>
                </div>

                {/* Step 2: KYC Summary */}
                <div className="col-12">
                    <h5 className="mt-3">KYC Details</h5>
                    <ul className="list-group">
                        <li className="list-group-item"><strong>Date of Birth:</strong> {kycData.dob}</li>
                        <li className="list-group-item"><strong>ID Proof:</strong> {kycData.idProof}</li>
                        <li className="list-group-item"><strong>Address:</strong>
                            {`${kycData.address.street}, ${kycData.address.city}, ${kycData.address.state} - ${kycData.address.zip}`}
                        </li>
                        <li className="list-group-item"><strong>Document:</strong> {kycData.document?.name || "Not uploaded"}</li>
                    </ul>
                </div>

                {/* Step 3: Investment Profile Summary */}
                <div className="col-12">
                    <h5 className="mt-3">Investment Profile</h5>
                    <ul className="list-group">
                        <li className="list-group-item">
                            <strong>Current Status:</strong> {profileData.crrStatus}
                        </li>
                        <li className="list-group-item">
                            <strong>Annual Income:</strong> {profileData.annualIncomeRange.min} - {profileData.annualIncomeRange.max}
                        </li>
                        <li className="list-group-item">
                            <strong>Investment Experience:</strong> {profileData.investmentExperience}
                        </li>
                        <li className="list-group-item">
                            <strong>Risk Tolerance:</strong> {profileData.riskTolerance}
                        </li>
                    </ul>
                </div>

                {/* Step 4: Investment Details Summary */}
                <div className="col-12">
                    <h5 className="mt-3">Investment Details</h5>
                    <ul className="list-group">
                        <li className="list-group-item">
                            <strong>Investment Type:</strong> {investmentData.type}
                        </li>
                        <li className="list-group-item">
                            <strong>Amount:</strong> {investmentData.amount}
                        </li>
                        <li className="list-group-item">
                            <strong>Duration:</strong> {investmentData.duration} years
                        </li>
                        <li className="list-group-item">
                            <strong>Crypto Assets:</strong> {investmentData.cryptoAssets}
                        </li>
                    </ul>
                </div>

                {/* Step 5: Wallet & Security Summary */}
                <div className="col-12">
                    <h5 className="mt-3">Wallet & Security</h5>
                    <ul className="list-group">
                        <li className="list-group-item">
                            <strong>Wallet Type:</strong> {walletData.walletType}
                        </li>
                        {walletData.walletType === "External Wallet" && (
                            <li className="list-group-item">
                                <strong>Wallet Address:</strong> {walletData.walletAddress}
                            </li>
                        )}
                        <li className="list-group-item">
                            <strong>2FA Enabled:</strong> {walletData.enable2FA ? "Yes" : "No"}
                        </li>
                        <li className="list-group-item">
                            <strong>Backup Confirmed:</strong> {walletData.backupConfirmation ? "Yes" : "No"}
                        </li>
                    </ul>
                </div>

                {/* Submit Button */}
                <div className="col-12 d-flex justify-content-end mt-3">
                    <button
                        type="button"
                        className="btn btn-success"
                        onClick={onSubmit}
                    >
                        Confirm & Submit
                    </button>
                </div>
            </div>
        </div>
    )
}

export default Step6Review;
