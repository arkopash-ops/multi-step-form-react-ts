import React, { useState } from 'react'

export interface UserWalletSecurityData {
    walletType: "Platform Wallet" | "External Wallet" | "";
    walletAddress: string;
    enable2FA: boolean;
    backupConfirmation: boolean;
}

interface Step5WalletSecurityProps {
    data: UserWalletSecurityData;
    onChange: (data: UserWalletSecurityData) => void;
    onNext: () => void;
}

type FormErrors = {
    walletType?: string;
    walletAddress?: string;
    enable2FA?: string;
    backupConfirmation?: string;
}

const Step5WalletSecurity: React.FC<Step5WalletSecurityProps> = ({ data, onChange, onNext }) => {
    const [errors, setErrors] = useState<FormErrors>({});

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const target = e.target as HTMLInputElement; // cast to HTMLInputElement
        const { name, type, value, checked } = target;

        if (type === 'checkbox') {
            onChange({ ...data, [name]: checked });
        } else {
            onChange({ ...data, [name]: value });
        }

        setErrors(prev => ({ ...prev, [name]: undefined }));
    }


    const validateForm = (): boolean => {
        let isValid = true;
        const newErrors: FormErrors = {};

        if (!data.walletType) {
            newErrors.walletType = "Wallet Type is required.";
            isValid = false;
        }

        if (data.walletType === "External Wallet" && !data.walletAddress) {
            newErrors.walletAddress = "Wallet Address is required for external wallet.";
            isValid = false;
        }

        if (!data.enable2FA) {
            newErrors.enable2FA = "2FA must be enabled.";
            isValid = false;
        }

        if (!data.backupConfirmation) {
            newErrors.backupConfirmation = "Backup phrase must be confirmed.";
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

                {/* Wallet Type */}
                <div className="col-12">
                    <label className="form-label">Wallet Type</label>
                    <select
                        className={`form-select ${errors.walletType ? "is-invalid" : ""}`}
                        name="walletType"
                        value={data.walletType}
                        onChange={handleChange}
                    >
                        <option value="">--- Select Wallet Type ---</option>
                        <option value="Platform Wallet">Platform Wallet</option>
                        <option value="External Wallet">External Wallet</option>
                    </select>
                    <div className="invalid-feedback">{errors.walletType}</div>
                </div>

                {/* Wallet Address (if external wallet) */}
                {data.walletType === "External Wallet" && (
                    <div className="col-12">
                        <label className="form-label">Wallet Address</label>
                        <input
                            type="text"
                            className={`form-control ${errors.walletAddress ? "is-invalid" : ""}`}
                            name="walletAddress"
                            value={data.walletAddress}
                            onChange={handleChange}
                            placeholder="Enter your wallet address"
                        />
                        <div className="invalid-feedback">{errors.walletAddress}</div>
                    </div>
                )}

                {/* Enable 2FA */}
                <div className="col-12 form-check">
                    <input
                        type="checkbox"
                        className={`form-check-input ${errors.enable2FA ? "is-invalid" : ""}`}
                        name="enable2FA"
                        checked={data.enable2FA}
                        onChange={handleChange}
                        id="enable2FA"
                    />
                    <label className="form-check-label" htmlFor="enable2FA">
                        Enable 2FA
                    </label>
                    <div className="invalid-feedback">{errors.enable2FA}</div>
                </div>

                {/* Backup Phrase Confirmation */}
                <div className="col-12 form-check">
                    <input
                        type="checkbox"
                        className={`form-check-input ${errors.backupConfirmation ? "is-invalid" : ""}`}
                        name="backupConfirmation"
                        checked={data.backupConfirmation}
                        onChange={handleChange}
                        id="backupConfirmation"
                    />
                    <label className="form-check-label" htmlFor="backupConfirmation">
                        I have securely backed up my recovery phrase
                    </label>
                    <div className="invalid-feedback">{errors.backupConfirmation}</div>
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

export default Step5WalletSecurity
