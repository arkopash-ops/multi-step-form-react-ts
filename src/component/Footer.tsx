const Footer = () => {
    return (
        <footer className="bg-dark text-white pt-4">
            <div className="container">
                <div className="row">   
                    <div className="col-md-4 mb-3">
                        <h5>Multi Step Form</h5>
                        <p>
                            Complete each step carefully to ensure your information is saved correctly.
                            You can navigate back to previous steps anytime.
                        </p>
                    </div>

                    <div className="col-md-4 mb-3 mt-4">
                        <h5>Need Help?</h5>
                        <p>
                            Contact our support team at <a href="mailto:support@example.com" className="text-white text-decoration-underline">support@example.com</a>.
                            We're here to assist you with any step of the form.
                        </p>
                    </div>
                </div>

                <hr className="bg-white" />

                <p className="text-center mb-0">
                    &copy; {new Date().getFullYear()} Multi Step Form. All rights reserved.
                </p>
            </div>
        </footer>
    );
};

export default Footer;
