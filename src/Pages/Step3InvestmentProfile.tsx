import React, { useState } from 'react'

export interface UserInvestmentProfileData {
    crrStatus: "" | "Student" | "Employed" | "Individual" | "Company";
    annualIncomeRange: {
        min: string;
        max: string;
    };
    investmentExperience: "" | "Beginner" | "Intermediate" | "Advanced";
    riskTolerance: "" | "Low" | "Medium" | "High";
}

interface Step3InvestmentProfileProps {
    data: UserInvestmentProfileData,
    onChange: (data: UserInvestmentProfileData) => void;
    onNext: () => void;
}

type FormErrors = {
    crrStatus?: string,
    annualIncomeRange?: {
        min?: string,
        max?: string,
    },
    investmentExperience?: string,
    riskTolerance?: string,
}

const Step3InvestmentProfile: React.FC<Step3InvestmentProfileProps> = ({ data, onChange, onNext }) => {
    const [errors, setErrors] = useState<FormErrors>({});

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        if (['min', 'max'].includes(e.target.name)) {
            onChange({
                ...data,
                annualIncomeRange: { ...data.annualIncomeRange, [e.target.name]: e.target.value }
            });

            setErrors(prev => ({
                ...prev,
                annualIncomeRange: { ...prev.annualIncomeRange, [e.target.name]: undefined }
            }));
        } else {
            onChange({ ...data, [e.target.name]: e.target.value });
            setErrors(prev => ({ ...prev, [e.target.name]: undefined }));
        }
    };

    const validateForm = (): boolean => {
        let isValid = true;
        const newErrors: FormErrors = {};

        if (!data.crrStatus) {
            newErrors.crrStatus = "Current Status is required.";
            isValid = false;
        }

        if (!data.investmentExperience) {
            newErrors.investmentExperience = "Investment Experience is required.";
            isValid = false;
        }

        if (!data.riskTolerance) {
            newErrors.riskTolerance = "Risk Tolerance is required.";
            isValid = false;
        }

        if (!data.annualIncomeRange.min) {
            newErrors.annualIncomeRange = {
                ...(newErrors.annualIncomeRange || {}),
                min: "Min Annual Income is required",
            };
            isValid = false;
        } else if (Number(data.annualIncomeRange.min) <= 5000) {
            newErrors.annualIncomeRange = {
                ...(newErrors.annualIncomeRange || {}),
                min: "Min income must be greater than 5000",
            };
            isValid = false;
        }

        if (!data.annualIncomeRange.max) {
            newErrors.annualIncomeRange = {
                ...(newErrors.annualIncomeRange || {}),
                max: "Max Annual Income is required",
            };
            isValid = false;
        } else if (Number(data.annualIncomeRange.max) <= Number(data.annualIncomeRange.min)) {
            newErrors.annualIncomeRange = {
                ...(newErrors.annualIncomeRange || {}),
                max: "Max income must be greater than Min income",
            };
            isValid = false;
        }

        setErrors(newErrors);
        return isValid;
    }

    const handleSaveAndNext = () => {
        if (!validateForm()) return;
        onNext();
    };

    return (
        <div className="container-xl">
            <div className="row g-3">

                {/* Current Status */}
                <div className="col-12">
                    <label className="form-label">Current Status</label>
                    <select
                        className={`form-select ${errors.crrStatus ? "is-invalid" : ""}`}
                        name="crrStatus"
                        value={data.crrStatus}
                        onChange={handleChange}
                    >
                        <option value="">--- Select Status ---</option>
                        <option value="Student">Student</option>
                        <option value="Employee">Employee</option>
                        <option value="Individual">Individual</option>
                        <option value="Company">Company</option>
                    </select>
                    <div className="invalid-feedback">{errors.crrStatus}</div>
                </div>

                {/* Annual Income Range */}
                <div className="col-12">
                    <label className="form-label">Annual Income Range</label>

                    {/* Min */}
                    <div className="row g-2">
                        <div className="col-md-6">
                            <div className="input-group">
                                <span className="input-group-text">Min</span>
                                <input
                                    type="number"
                                    className={`form-control ${errors.annualIncomeRange?.min ? "is-invalid" : ""}`}
                                    name="min"
                                    value={data.annualIncomeRange.min}
                                    onChange={handleChange}
                                    placeholder="e.g. 20000"
                                />
                                <div className="invalid-feedback">
                                    {errors.annualIncomeRange?.min}
                                </div>
                            </div>
                        </div>

                        {/* Max */}
                        <div className="col-md-6">
                            <div className="input-group">
                                <span className="input-group-text">Max</span>
                                <input
                                    type="number"
                                    className={`form-control ${errors.annualIncomeRange?.max ? "is-invalid" : ""}`}
                                    name="max"
                                    value={data.annualIncomeRange.max}
                                    onChange={handleChange}
                                    placeholder="e.g. 100000"
                                />
                                <div className="invalid-feedback">
                                    {errors.annualIncomeRange?.max}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>


                {/* Investment Experience */}
                <div className="col-12">
                    <label className="form-label">Investment Experience</label>
                    <select
                        className={`form-select ${errors.investmentExperience ? "is-invalid" : ""}`}
                        name="investmentExperience"
                        value={data.investmentExperience}
                        onChange={handleChange}
                    >
                        <option value="">--- Select Experience ---</option>
                        <option value="Beginner">Beginner</option>
                        <option value="Intermediate">Intermediate</option>
                        <option value="Advanced">Advanced</option>
                    </select>
                    <div className="invalid-feedback">{errors.investmentExperience}</div>
                </div>

                {/* Risk Tolerance */}
                <div className="col-12">
                    <label className="form-label">Risk Tolerance</label>
                    <select
                        className={`form-select ${errors.riskTolerance ? "is-invalid" : ""}`}
                        name="riskTolerance"
                        value={data.riskTolerance}
                        onChange={handleChange}
                    >
                        <option value="">--- Select Risk Tolerance ---</option>
                        <option value="Low">Low</option>
                        <option value="Medium">Medium</option>
                        <option value="High">High</option>
                    </select>
                    <div className="invalid-feedback">{errors.riskTolerance}</div>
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

export default Step3InvestmentProfile