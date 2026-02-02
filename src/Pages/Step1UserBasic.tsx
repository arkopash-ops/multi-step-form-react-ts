import React, { useState } from "react";

export interface UserBasicData {
    fullName: string;
    email: string;
    mobile: string;
    country: string;
    currency: "" | "INR" | "USD" | "EUR";
}

interface Step1UserBasicProps {
    data: UserBasicData;
    onChange: (data: UserBasicData) => void;
    onNext: () => void;
}

type FormErrors = {
    fullName?: string;
    email?: string;
    mobile?: string;
    country?: string;
    currency?: string;
};

const Step1UserBasic: React.FC<Step1UserBasicProps> = ({ data, onChange, onNext }) => {
    const [errors, setErrors] = useState<FormErrors>({});

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        onChange({ ...data, [name]: value });
        setErrors(prev => ({ ...prev, [name]: undefined }));
    };

    const validateForm = (): boolean => {
        const newErrors: FormErrors = {};

        if (!data.fullName.trim()) newErrors.fullName = "Full name is required.";

        if (!data.email) {
            newErrors.email = "Email is required.";
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
            newErrors.email = "Invalid email format.";
        }

        if (!data.mobile) {
            newErrors.mobile = "Mobile number is required.";
        } else if (!/^\d{10}$/.test(data.mobile)) {
            newErrors.mobile = "Mobile number must be 10 digits.";
        }

        if (!data.country.trim()) newErrors.country = "Country is required.";

        if (!data.currency) newErrors.currency = "Currency is required. ";

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSaveAndNext = () => {
        if (!validateForm()) return;
        onNext();
    };

    return (
        <div className="container-xl">
            <div className="row g-3">

                {/* Full Name */}
                <div className="col-12">
                    <label className="form-label">Full Name</label>
                    <input
                        type="text"
                        placeholder="Your Full Name"
                        className={`form-control ${errors.fullName ? "is-invalid" : ""}`}
                        name="fullName"
                        value={data.fullName}
                        onChange={handleChange}
                    />
                    <div className="invalid-feedback">{errors.fullName}</div>
                </div>

                {/* Email */}
                <div className="col-md-6">
                    <label className="form-label">Email Address</label>
                    <input
                        type="email"
                        placeholder="Your E-mail"
                        className={`form-control ${errors.email ? "is-invalid" : ""}`}
                        name="email"
                        value={data.email}
                        onChange={handleChange}
                    />
                    <div className="invalid-feedback">{errors.email}</div>
                </div>

                {/* Mobile */}
                <div className="col-md-6">
                    <label className="form-label">Mobile Number</label>
                    <input
                        type="tel"
                        placeholder="Your Mobile No."
                        className={`form-control ${errors.mobile ? "is-invalid" : ""}`}
                        name="mobile"
                        value={data.mobile}
                        onChange={handleChange}
                    />
                    <div className="invalid-feedback">{errors.mobile}</div>
                </div>

                {/* Country */}
                <div className="col-md-6">
                    <label className="form-label">Country / Region</label>
                    <input
                        type="text"
                        placeholder="YOur Country"
                        className={`form-control ${errors.country ? "is-invalid" : ""}`}
                        name="country"
                        value={data.country}
                        onChange={handleChange}
                    />
                    <div className="invalid-feedback">{errors.country}</div>
                </div>

                {/* Currency */}
                <div className="col-md-6">
                    <label className="form-label">Preferred Currency</label>
                    <select
                        className={`form-select ${errors.currency ? "is-invalid" : ""}`}
                        name="currency"
                        value={data.currency}
                        onChange={handleChange}
                    >
                        <option value="">--- Select Currency ---</option>
                        <option value="INR">INR (Rupee)</option>
                        <option value="USD">USD (Dollar)</option>
                        <option value="EUR">EUR (Euro)</option>
                    </select>
                    <div className="invalid-feedback">{errors.currency}</div>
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
    );
};

export default Step1UserBasic;
