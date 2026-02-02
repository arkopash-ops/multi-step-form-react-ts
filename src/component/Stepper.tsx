import React from "react";

export interface Step {
    id: number;
    label: string;
    description?: string;
    component: React.ReactNode;
}

interface StepperProps {
    steps: Step[];
    currentStep: number;
    onPrev: () => void;
}

const Stepper: React.FC<StepperProps> = ({ steps, currentStep, onPrev }) => {
    return (
        <div className="container mt-5">
            {/* Steps */}
            <div className="d-flex justify-content-between align-items-center mb-4">
                {steps.map((step) => {
                    const isCompleted = step.id < currentStep;
                    const isActive = step.id === currentStep;

                    return (
                        <div key={step.id} className="text-center flex-fill">
                            <div
                                className={`rounded-circle mx-auto mb-2 d-flex align-items-center justify-content-center
                                        ${isCompleted
                                        ? "bg-success text-white"
                                        : isActive
                                            ? "bg-primary text-white"
                                            : "bg-light text-muted"
                                    }`}
                                style={{ width: 40, height: 40 }}
                            >
                                {isCompleted ? (
                                    <i className="bi bi-check-circle-fill" />
                                ) : (
                                    step.id
                                )}
                            </div>

                            <small
                                className={
                                    isActive || isCompleted
                                        ? "fw-bold text-primary"
                                        : "text-muted"
                                }
                            >
                                {step.label}
                            </small>
                        </div>
                    );
                })}
            </div>

            {/* Content */}
            <div className="card p-4">
                <h5>
                    Step {currentStep}: {steps[currentStep - 1]?.label}
                </h5>

                {steps[currentStep - 1]?.description && (
                    <p className="text-muted">
                        {steps[currentStep - 1].description}
                    </p>
                )}

                <div className="mt-3">
                    {steps[currentStep-1].component}
                </div>

                <div className="d-flex justify-content-between mt-4">
                    <button
                        className="btn btn-secondary"
                        onClick={onPrev}
                        disabled={currentStep === 1}
                    >
                        Back
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Stepper;
