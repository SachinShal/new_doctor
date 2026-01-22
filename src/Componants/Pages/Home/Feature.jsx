export default function Feature() {
    return (
        <>
            <section className="features">
                <div className="container-fluid mt-3">
                    <div className="row">
                        <div className="col-lg-12">
                            <div className="feature-block px-5 d-lg-flex">
                                <div className="feature-item mb-5 mb-lg-0 ">
                                    <div className="feature-icon mb-4">
                                        <div>
                                        </div>
                                    </div>
                                    <span>24 Hours Service</span>
                                    <h4 className="mb-3">Online Appoinment</h4>
                                    <p className="mb-4">Get ALl time support for emergency.We have introduced the principle of
                                        family medicine.</p>
                                    <a href="appoinment.html" className="btn btn-main-3 btn-icon btn-round-full mt-4">Make a
                                        appoinment</a>
                                </div>
                                <div className="feature-item mb-5 mb-lg-0">
                                    <div className="feature-icon mb-4">
                                        <i className="icofont-ui-clock" />
                                    </div>
                                    <img src="src/assets/download.png" className="rounded" alt="Blood Test" />
                                    <h4 className="mb-3">
                                        <div className="text_color_black font_weight_medium font_size_m">Diagnostics: Blood Tests
                                            and Scans</div>
                                    </h4>
                                    <h6 className="small-font">Save upto 50% on blood tests and scans</h6>
                                    <a href="./doctor.html" className="btn btn-main-2 btn-round-full mt-1">Click here</a>
                                </div>
                                <div className="feature-item mb-5 mb-lg-0">
                                    <div className="feature-icon mb-4">
                                        <i className="icofont-support" />
                                    </div>
                                    <img src="src/assets/download1.png" className="rounded" alt="Blood Test" />
                                    <h4 className="mb-3">Health Checks at Home</h4>
                                    <h6 className="small-font mb-1">Starting from ₹499 </h6>
                                    <a href="./OurService.html" className="btn btn-main-2 btn-round-full mt-5">CLick here</a>
                                </div>
                                <div className="feature-item mb-5 mb-lg-0">
                                    <div className="feature-icon mb-4">
                                        <i className="icofont-support" />
                                    </div>
                                    <img src="src/assets/download2.png" className="rounded" alt="Blood Test" />
                                    <h4 className="mb-3">Doctor Consultations</h4>
                                    <h6 className="small-font">From the comfort of your home</h6>
                                    <a href="./doctor.html" className="btn btn-main-2 btn-round-full mt-5">Doctors List</a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

        </>
    )
}