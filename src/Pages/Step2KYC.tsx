import React, { useState } from 'react'

export interface UserKYCData {
    dob: string,
    idProof: "" | "PAN" | "Aadhaar" | "Driving License" | "Passport" | "National ID",
    document: File | null,
    address: {
        street: string,
        city: string,
        state: string,
        zip: string,
    }
}

interface Step2KYCProps {
    data: UserKYCData,
    onChange: (data: UserKYCData) => void;
    onNext: () => void;
}

type FormErrors = {
    dob?: string,
    idProof?: string,
    document?: string,
    address?: {
        street?: string,
        city?: string,
        state?: string,
        zip?: string,
    }
}

const Step2KYC: React.FC<Step2KYCProps> = ({ data, onChange, onNext }) => {
    const [errors, setErrors] = useState<FormErrors>({});

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        if (['street', 'city', 'state', 'zip'].includes(e.target.name)) {
            onChange({
                ...data,
                address: { ...data.address, [e.target.name]: e.target.value }
            });

            setErrors(prev => ({
                ...prev,
                address: { ...prev.address, [e.target.name]: undefined }
            }));
        } else {
            onChange({ ...data, [e.target.name]: e.target.value });
            setErrors(prev => ({ ...prev, [e.target.name]: undefined }));
        }
    };


    const validateForm = (): boolean => {
        const newErrors: FormErrors = {};

        if (!data.dob) {
            newErrors.dob = "Date of birth is required.";
        } else {
            const age = new Date().getFullYear() - new Date(data.dob).getFullYear();

            if (age < 18) {
                newErrors.dob = "You must be 18+.";
            }
        }

        if (!data.idProof) newErrors.idProof = "ID Proof is required.";

        if (!data.document) {
            newErrors.document = "Upload ID document for proof."
        } else {
            const mimeTypes = ["image/jpeg", "image/png", "application/pdf"];

            if (!mimeTypes.includes(data.document.type)) {
                newErrors.document = "File must be JPG, PNG or PDF";
            } else if (data.document.size > 2 * 1024 * 1024) {
                newErrors.document = "File must be under 2MB";
            }
        }

        newErrors.address = newErrors.address || {};
        if (!data.address.street) newErrors.address.street = "Street Address is required.";

        if (!data.address.city) newErrors.address.city = "City is required.";

        if (!data.address.state) newErrors.address.state = "State is required.";

        if (!data.address.zip) {
            newErrors.address.zip = "Zip is required.";
        } else if(!/^\d{6}$/.test(data.address.zip)) {
            newErrors.address.zip = "Zip must be 6 digits.";
        }


        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    }

    const handleSaveAndNext = () => {
        if (!validateForm()) return;
        onNext();
    };

    return (
        <div className="container-xl">
            <div className="row g-3">

                {/* DOB */}
                <div className="col-12">
                    <label className="form-label">DOB</label>
                    <input
                        type="date"
                        className={`form-control ${errors.dob ? "is-invalid" : ""}`}
                        name="dob"
                        value={data.dob}
                        onChange={handleChange}
                    />
                    <div className="invalid-feedback">{errors.dob}</div>
                </div>

                {/* ID Proof */}
                <div className="col-12">
                    <label className="form-label">ID Proof</label>
                    <select
                        className={`form-select ${errors.idProof ? "is-invalid" : ""}`}
                        name="idProof"
                        value={data.idProof}
                        onChange={handleChange}
                    >
                        <option value="">--- Select ID Proof ---</option>
                        <option value="PAN">PAN</option>
                        <option value="Aadhaar">Aadhaar</option>
                        <option value="Passport">Passport</option>
                        <option value="Driving License">Driving License</option>
                        <option value="National ID">National ID</option>
                    </select>
                    <div className="invalid-feedback">{errors.idProof}</div>
                </div>

                {/* Upload ID Document */}
                <div className="col-12">
                    <label className="form-label">Upload ID Document</label>
                    <input
                        type="file"
                        className={`form-control ${errors.document ? "is-invalid" : ""}`}
                        name="document"
                        accept=".jpg, .jpeg, .png, .pdf"
                        onChange={(e) => {
                            const file = e.target.files?.[0] || null;
                            onChange({ ...data, document: file });
                            setErrors(prev => ({ ...prev, document: undefined }));
                        }}
                    />
                    <div className="invalid-feedback">{errors.document}</div>
                </div>

                {/* Address */}
                <fieldset className="col-12">
                    <legend className="form-label fs-5">Residential Address</legend>
                    <div className="row g-2">

                        {/* Street */}
                        <div className="col-12">
                            <label className="form-label">Street</label>
                            <input
                                type="text"
                                placeholder="Street Address"
                                className={`form-control ${errors.address?.street ? "is-invalid" : ""}`}
                                name="street"
                                value={data.address.street}
                                onChange={handleChange}
                            />
                            <div className="invalid-feedback">{errors.address?.street}</div>
                        </div>

                        {/* City */}
                        <div className="col-md-6">
                            <label className="form-label">City</label>
                            <input
                                type="text"
                                placeholder="City"
                                className={`form-control ${errors.address?.city ? "is-invalid" : ""}`}
                                name="city"
                                value={data.address.city}
                                onChange={handleChange}
                            />
                            <div className="invalid-feedback">{errors.address?.city}</div>
                        </div>

                        {/* State */}
                        <div className="col-md-4">
                            <label className="form-label">State</label>
                            <input
                                type="text"
                                placeholder="State"
                                className={`form-control ${errors.address?.state ? "is-invalid" : ""}`}
                                name="state"
                                value={data.address.state}
                                onChange={handleChange}
                            />
                            <div className="invalid-feedback">{errors.address?.state}</div>
                        </div>

                        {/* Zip */}
                        <div className="col-md-2">
                            <label className="form-label">Zip</label>
                            <input
                                type="text"
                                placeholder="Zip"
                                className={`form-control ${errors.address?.zip ? "is-invalid" : ""}`}
                                name="zip"
                                value={data.address.zip}
                                onChange={handleChange}
                            />
                            <div className="invalid-feedback">{errors.address?.zip}</div>
                        </div>
                    </div>
                </fieldset>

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

export default Step2KYC