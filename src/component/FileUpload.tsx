import React, { useEffect, useMemo, useRef } from "react";

type Props = {
    label?: string;
    value: File | null;
    onChange: (file: File | null) => void;
    accept?: string;
    error?: string;
};

const FileUpload: React.FC<Props> = ({
    label = "Upload Document",
    value,
    onChange,
    accept = ".jpg,.jpeg,.png,.pdf",
    error,
}) => {
    const inputRef = useRef<HTMLInputElement | null>(null);

    const previewUrl = useMemo(() => {
        if (!value || !value.type.startsWith("image/")) return null;
        return URL.createObjectURL(value);
    }, [value]);

    useEffect(() => {
        if (!previewUrl) return;

        return () => {
            URL.revokeObjectURL(previewUrl);
        };
    }, [previewUrl]);

    return (
        <div>
            {label && <label className="form-label">{label}</label>}

            {!value && (
                <div
                    className={`border border-dashed rounded p-4 text-center cursor-pointer ${error ? "border-danger" : ""
                        }`}
                    onClick={() => inputRef.current?.click()}
                >
                    <div className="fs-1"><i className="bi bi-cloud-arrow-up-fill"></i></div>
                    <p className="mb-1">Browse file to upload</p>
                    <small className="text-muted">JPG, JPEG, PNG, PDF</small>
                </div>
            )}

            <input
                ref={inputRef}
                type="file"
                accept={accept}
                hidden
                onChange={(e) => onChange(e.target.files?.[0] || null)}
            />

            {value && (
                <div className="mt-3 d-flex align-items-center gap-3 border rounded p-2">
                    {previewUrl ? (
                        <img
                            src={previewUrl}
                            alt="Preview"
                            style={{ width: 60, height: 60, objectFit: "cover" }}
                            className="rounded"
                        />
                    ) : (
                        <div className="fs-2"><i className="bi bi-file-pdf-fill"></i></div>
                    )}

                    <div className="flex-grow-1">
                        <div className="fw-semibold">{value.name}</div>
                        <small className="text-muted">
                            {(value.size / 1024).toFixed(0)} KB
                        </small>
                    </div>

                    <button
                        type="button"
                        className="btn btn-sm btn-outline-danger"
                        onClick={() => onChange(null)}
                    >
                        <i className="bi bi-x-lg"></i>
                    </button>
                </div>
            )}

            {error && <div className="text-danger mt-1">{error}</div>}
        </div>
    );
};

export default FileUpload;
