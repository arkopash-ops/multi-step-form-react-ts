import React, { useState } from 'react'
import FileUpload from '../component/FileUpload';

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
        let isValid = true;
        const newErrors: FormErrors = {};
        const addressErrors: FormErrors["address"] = {};

        // DOB
        if (!data.dob) {
            newErrors.dob = "Date of birth is required.";
            isValid = false;
        } else {
            const dob = new Date(data.dob);
            const today = new Date();

            let age = today.getFullYear() - dob.getFullYear();
            const m = today.getMonth() - dob.getMonth();
            if (m < 0 || (m === 0 && today.getDate() < dob.getDate())) {
                age--;
            }

            if (age < 18) {
                newErrors.dob = "You must be 18+.";
                isValid = false;
            }
        }

        // ID Proof
        if (!data.idProof) {
            newErrors.idProof = "ID Proof is required.";
            isValid = false;
        }

        // Document
        if (!data.document) {
            newErrors.document = "Upload ID document for proof.";
            isValid = false;
        } else {
            const mimeTypes = ["image/jpeg", "image/png", "application/pdf"];
            if (!mimeTypes.includes(data.document.type)) {
                newErrors.document = "File must be JPG, PNG or PDF";
                isValid = false;
            } else if (data.document.size > 1024 * 1024) {
                newErrors.document = "File must be under 1MB";
                isValid = false;
            }
        }

        // Address
        if (!data.address.street) {
            addressErrors.street = "Street Address is required.";
            isValid = false;
        }
        if (!data.address.city) {
            addressErrors.city = "City is required.";
            isValid = false;
        }
        if (!data.address.state) {
            addressErrors.state = "State is required.";
            isValid = false;
        }
        if (!data.address.zip) {
            addressErrors.zip = "Zip is required.";
            isValid = false;
        } else if (!/^\d{6}$/.test(data.address.zip)) {
            addressErrors.zip = "Zip must be 6 digits.";
            isValid = false;
        }

        if (Object.keys(addressErrors).length > 0) {
            newErrors.address = addressErrors;
        }

        setErrors(newErrors);
        return isValid;
    };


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
                    <FileUpload
                        label="Upload ID Document"
                        value={data.document}
                        accept=".jpg, .jpeg, .png, .pdf"
                        error={errors.document}
                        onChange={(file) => {
                            onChange({ ...data, document: file });
                            setErrors(prev => ({ ...prev, document: undefined }));
                        }}
                    />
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