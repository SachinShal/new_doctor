import { Link } from "react-router-dom";

function HeaderSection() {
    return (
        <>
            <div className="navbar navbar-expand-lg navigation" id="navbar">
                <div className="container">
                    <div className="col-lg-4">
                    <a className="navbar-brand" href="index.html">
                        <img src="src/assets/Logo2.png" alt="back" className="img-fluid w-50" />
                    </a>
                    </div>

                    <div className="col-lg-3">

                    </div>
                    <button className="navbar-toggler collapsed" type="button" data-toggle="collapse" data-target="#navbarmain" aria-controls="navbarmain" aria-expanded="false" aria-label="Toggle navigation">
                        <span className="icofont-navigation-menu" />
                    </button>
                    <div className="collapse navbar-collapse" id="navbarmain">
                        <div className="col-lg-5">
                        <ul className="navbar-nav ml-auto">
                            <li className="nav-item active">
                                <Link className="nav-link" to="/">Home</Link>
                            </li>
                            <li className="nav-item">
                                <Link className="nav-link" to="/about">About</Link>
                            </li>
                            <li>
                                <Link className="nav-link" to="/Service">Services</Link>
                            </li>

                            <li className="nav-item dropdown">
                            <i className="bi bi-chevron-down toggle-dropdown" />

                                <Link className="nav-link dropdown-toggle" to="/Doctor" id="dropdown03" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">Doctors <i className="icofont-thin-down" /></Link>
                                <ul className="dropdown-menu" aria-labelledby="dropdown03">
                                    <li><Link className="dropdown-item" to="/Doctor">Doctors</Link>
                                    </li>
                                    <li><Link className="dropdown-item" to="/Appoinment">Appoinment</Link></li>
                                </ul>
                            </li>
                            <div className="nav-item ">
                                    <li>
                                        <Link className="nav-link" to="/Blog">Blog</Link>
                                    </li>
                                
                            </div>
                            <li className="nav-item">
                                <Link className="nav-link" to="/Contact">Contact</Link>
                            </li>
                        </ul>
                    </div>
                    </div>
                </div>
            </div>


        </>
    )
}
export default HeaderSection;