import { Link } from "react-router-dom";

export default function DoctorList() {
    return (
        <>
            <div>
                
                <div className="container">
                    <div className="row justify-content-center">
                        <div className="col-lg-6 text-center">
                            <div className="section-title">
                                <h2>Doctors</h2>
                                <div className="divider mx-auto my-4" />
                                <p>We provide a wide range of creative services adipisicing elit. Autem maxime rem modi eaque, voluptate. Beatae officiis neque </p>
                            </div>
                        </div>
                    </div>
                    <div className="col-12 text-center  mb-5">
                        <div className="btn-group btn-group-toggle " data-toggle="buttons">
                            <label className="btn active ">
                                <input type="radio" name="shuffle-filter" defaultValue="all" defaultChecked="checked" />All Department
                            </label>
                            <label className="btn ">
                                <input type="radio" name="shuffle-filter" defaultValue="cat1" />Cardiology
                            </label>
                            <label className="btn">
                                <input type="radio" name="shuffle-filter" defaultValue="cat2" />Dental
                            </label>
                            <label className="btn">
                                <input type="radio" name="shuffle-filter" defaultValue="cat3" />Neurology
                            </label>
                            <label className="btn">
                                <input type="radio" name="shuffle-filter" defaultValue="cat4" />Medicine
                            </label>
                            <label className="btn">
                                <input type="radio" name="shuffle-filter" defaultValue="cat5" />Pediatric
                            </label>
                            <label className="btn">
                                <input type="radio" name="shuffle-filter" defaultValue="cat6" />Traumatology
                            </label>
                        </div>
                    </div>
                    <div className="row shuffle-wrapper portfolio-gallery">
                        <div className="col-lg-3 col-sm-6 col-md-6 mb-4 shuffle-item" data-groups="[&quot;cat1&quot;,&quot;cat2&quot;]">
                            <div className="position-relative doctor-inner-box">
                                <div className="doctor-profile">
                                    
                                    <div className="doctor-img">
                                        <Link to="/SingleDoctor">
                                            <img src="src/assets/1.jpg" alt="doctor-image" className="img-fluid w-100" />
                                        </Link>
                                    </div>
                                </div>
                                <div className="content mt-3">
                                    <h4 className="mb-0"><Link href="doctor-single.html">Thomas Henry</Link></h4>
                                    <p>Cardiology</p>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-3 col-sm-6 col-md-6 mb-4 shuffle-item" data-groups="[&quot;cat2&quot;]">
                            <div className="position-relative doctor-inner-box">
                                <div className="doctor-profile">
                                    <div className="doctor-img">
                                        <img src="src/assets/2.jpg" alt="doctor-image" className="img-fluid w-100" />
                                    </div>
                                </div>
                                <div className="content mt-3">
                                    <h4 className="mb-0"><a href="doctor-single.html">Harrision Samuel</a></h4>
                                    <p>Radiology</p>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-3 col-sm-6 col-md-6 mb-4 shuffle-item" data-groups="[&quot;cat3&quot;]">
                            <div className="position-relative doctor-inner-box">
                                <div className="doctor-profile">
                                    <div className="doctor-img">
                                        <img src="src/assets/3.jpg" alt="doctor-image" className="img-fluid w-100" />
                                    </div>
                                </div>
                                <div className="content mt-3">
                                    <h4 className="mb-0"><a href="doctor-single.html">Alexandar James</a></h4>
                                    <p>Dental</p>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-3 col-sm-6 col-md-6 mb-4 shuffle-item" data-groups="[&quot;cat3&quot;,&quot;cat4&quot;]">
                            <div className="position-relative doctor-inner-box">
                                <div className="doctor-profile">
                                    <div className="doctor-img">
                                        <img src="src/assets/4.jpg" alt="doctor-image" className="img-fluid w-100" />
                                    </div>
                                </div>
                                <div className="content mt-3">
                                    <h4 className="mb-0"><a href="doctor-single.html">Edward john</a></h4>
                                    <p>Pediatry</p>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-3 col-sm-6 col-md-6 mb-4 shuffle-item" data-groups="[&quot;cat5&quot;]">
                            <div className="position-relative doctor-inner-box">
                                <div className="doctor-profile">
                                    <div className="doctor-img">
                                        <img src="src/assets/1.jpg" href="./doctor-single.html" alt="doctor-image" className="img-fluid w-100" />
                                        <a />
                                    </div>
                                </div>
                                <div className="content mt-3">
                                    <h4 className="mb-0"><a href>Thomas Henry</a></h4>
                                    <p>Neurology</p>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-3 col-sm-6 col-md-6 mb-4 shuffle-item" data-groups="[&quot;cat6&quot;]">
                            <div className="position-relative doctor-inner-box">
                                <div className="doctor-profile">
                                    <div className="doctor-img">
                                        <a href="./doctor-single.html">
                                            <img src="src/assets/3.jpg" alt="doctor-image" className="img-fluid w-100" />
                                        </a>
                                    </div>
                                </div>
                                <div className="content mt-3">
                                    <h4 className="mb-0"><a href>Henry samuel</a></h4>
                                    <p>Palmology</p>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-3 col-sm-6 col-md-6 mb-4 shuffle-item" data-groups="[&quot;cat4&quot;]">
                            <div className="position-relative doctor-inner-box">
                                <div className="doctor-profile">
                                    <div className="doctor-img">
                                        <img src="src/assets/1.jpg" alt="doctor-image" className="img-fluid w-100" />
                                    </div>
                                </div>
                                <div className="content mt-3">
                                    <h4 className="mb-0"><a href="doctor-single.html">Thomas alexandar</a></h4>
                                    <p>Cardiology</p>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-3 col-sm-6 col-md-6 mb-4 shuffle-item" data-groups="[&quot;cat5&quot;,&quot;cat6&quot;,&quot;cat1&quot;]">
                            <div className="position-relative doctor-inner-box">
                                <div className="doctor-profile">
                                    <div className="doctor-img">
                                        <img src="src/assets/3.jpg" alt="doctor-image" className="img-fluid w-100" />
                                    </div>
                                </div>
                                <div className="content mt-3">
                                    <h4 className="mb-0"><a href="doctor-single.html">HarissonThomas </a></h4>
                                    <p>Traumatology</p>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-3 col-sm-6 col-md-6 mb-4 shuffle-item illustration" data-groups="[&quot;cat2&quot;]">
                            <div className="position-relative doctor-inner-box">
                                <div className="doctor-profile">
                                    <div className="doctor-img">
                                        <img src="src/assets/4.jpg" alt="doctor-image" className="img-fluid w-100" />
                                    </div>
                                </div>
                                <div className="content mt-3">
                                    <h4 className="mb-0"><a href="doctor-single.html">Jonas Thomson</a></h4>
                                    <p>Cardiology</p>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-3 col-sm-6 col-md-6 mb-4 shuffle-item" data-groups="[&quot;cat5&quot;,&quot;cat6&quot;,&quot;cat1&quot;]">
                            <div className="position-relative doctor-inner-box">
                                <div className="doctor-profile">
                                    <div className="doctor-img">
                                        <img src="src/assets/3.jpg" alt="doctor-image" className="img-fluid w-100" />
                                    </div>
                                </div>
                                <div className="content mt-3">
                                    <h4 className="mb-0"><a href="doctor-single.html">Henry Forth</a></h4>
                                    <p>hematology</p>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-3 col-sm-6 col-md-6 mb-4 shuffle-item illustration" data-groups="[&quot;cat2&quot;]">
                            <div className="position-relative doctor-inner-box">
                                <div className="doctor-profile">
                                    <div className="doctor-img">
                                        <img src="src/assets/4.jpg" alt="doctor-image" className="img-fluid w-100" />
                                    </div>
                                </div>
                                <div className="content mt-3">
                                    <h4 className="mb-0"><a href="doctor-single.html">Thomas Henry</a></h4>
                                    <p>Dental</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}