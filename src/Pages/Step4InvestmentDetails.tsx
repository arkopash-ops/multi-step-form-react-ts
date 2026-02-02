import React, { useState } from 'react'

export interface UserInvestmentDetailsData {
    amount: string;
    type: "" | "One-Time" | "Monthly SIP";
    duration: "" | "3" | "5" | "7" | "10";
    cryptoAssets: "" | "Bitcoin" | "Ethereum" | "Solana" | "Custom";
}

interface Step4InvestmentDetailsProps {
    data: UserInvestmentDetailsData;
    onChange: (data: UserInvestmentDetailsData) => void;
    onNext: () => void;
}

type FormErrors = {
    amount?: string;
    type?: string;
    duration?: string;
    cryptoAssets?: string;
}

const Step4InvestmentDetails: React.FC<Step4InvestmentDetailsProps> = ({ data, onChange, onNext }) => {
    const [errors, setErrors] = useState<FormErrors>({});

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        onChange({ ...data, [e.target.name]: e.target.value });
        setErrors(prev => ({ ...prev, [e.target.name]: undefined }));
    };

    const validateForm = (): boolean => {
        let isValid = true;
        const newErrors: FormErrors = {};

        // Amount validation
        const amountNum = Number(data.amount);
        if (!data.amount) {
            newErrors.amount = "Investment Amount is required.";
            isValid = false;
        } else if (isNaN(amountNum) || amountNum <= 0) {
            newErrors.amount = "Amount must be a positive number.";
            isValid = false;
        }

        // Type validation
        if (!data.type) {
            newErrors.type = "Investment Type is required.";
            isValid = false;
        }

        // Duration validation
        if (!data.duration) {
            newErrors.duration = "Duration is required.";
            isValid = false;
        }

        // Crypto Assets validation
        if (!data.cryptoAssets) {
            newErrors.cryptoAssets = "Select a Crypto Asset.";
            isValid = false;
        }

        setErrors(newErrors);
        return isValid;
    }

    const handleSaveAndNext = () => {
        if (!validateForm()) return;
        onNext();
    }

    return (
        <div className="container-xl">
            <div className="row g-3">

                {/* Investment Amount */}
                <div className="col-12">
                    <label className="form-label">Investment Amount</label>
                    <input
                        type="number"
                        className={`form-control ${errors.amount ? "is-invalid" : ""}`}
                        name="amount"
                        value={data.amount}
                        onChange={handleChange}
                        placeholder="e.g. 50000"
                    />
                    <div className="invalid-feedback">{errors.amount}</div>
                </div>

                {/* Investment Type */}
                <div className="col-12">
                    <label className="form-label">Investment Type</label>
                    <select
                        className={`form-select ${errors.type ? "is-invalid" : ""}`}
                        name="type"
                        value={data.type}
                        onChange={handleChange}
                    >
                        <option value="">--- Select Type ---</option>
                        <option value="One-Time">One-Time</option>
                        <option value="Monthly SIP">Monthly SIP</option>
                    </select>
                    <div className="invalid-feedback">{errors.type}</div>
                </div>

                {/* Duration */}
                <div className="col-12">
                    <label className="form-label">Investment Duration (Years)</label>
                    <select
                        className={`form-select ${errors.duration ? "is-invalid" : ""}`}
                        name="duration"
                        value={data.duration}
                        onChange={handleChange}
                    >
                        <option value="">--- Select Duration ---</option>
                        <option value="3">3 Years</option>
                        <option value="5">5 Years</option>
                        <option value="7">7 Years</option>
                        <option value="10">10 Years</option>
                    </select>
                    <div className="invalid-feedback">{errors.duration}</div>
                </div>

                {/* Crypto Assets */}
                <div className="col-12">
                    <label className="form-label">Crypto Asset</label>
                    <select
                        className={`form-select ${errors.cryptoAssets ? "is-invalid" : ""}`}
                        name="cryptoAssets"
                        value={data.cryptoAssets}
                        onChange={handleChange}
                    >
                        <option value="">--- Select Asset ---</option>
                        <option value="Bitcoin">Bitcoin</option>
                        <option value="Ethereum">Ethereum</option>
                        <option value="Solana">Solana</option>
                        <option value="Custom">Custom</option>
                    </select>
                    <div className="invalid-feedback">{errors.cryptoAssets}</div>
                </div>

                {/* Button */}
                <div className="col-12 d-flex justify-content-end">
                    <button
                        type="button"
                        className="btn btn-success"
                        onClick={handleSaveAndNext}
                    >
                        Save & Next
                    </button>
                </div>
            </div>
        </div>
    )
}

export default Step4InvestmentDetails
