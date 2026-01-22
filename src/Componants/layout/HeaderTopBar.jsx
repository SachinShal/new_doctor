import { Link } from "react-router-dom";

function HeaderTopBar() {
    return (
        <>
            <div className="header-top-bar">
			<div className="container">
				<div className="row align-items-center">
					<div className="col-lg-4">
			
						<div className="top-bar-info list-inline-item pl-0 mb-0">
							<li className="list-inline-item"><Link href="mailto:support@gmail.com"><i
										className="icofont-support-faq mr-2"></i>hello@doctorc.co.in</Link></li>
							<li className="list-inline-item"><i className="icofont-location-pin mr-2"></i></li>
						</div>
					</div>

					<div className="col-lg-4">

					</div>

					<div className="col-lg-4">
						<div className="text-lg-right top-right-bar mt-2 mt-lg-0">
							<Link href="tel:+23-345-67890">
								<span>Call Now : </span>
								<span className="h4">8047106655</span>
							</Link>
						</div>
					</div>
				</div>
			</div>
		</div>
        </>
    )
}
export default HeaderTopBar;