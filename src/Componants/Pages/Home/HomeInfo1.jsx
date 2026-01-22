export default function HomeInfo1() {
    return (
        <>
            <section className="section about">
                <div className="container">
                    <div className="row align-items-center ">
                        <div className="col-lg-6 col-sm-6">
                            <img src="src/assets\Home1.jpg" alt className="img-fluid" />
                        </div>
                        <div className="col-lg-6 col-sm-6">
                            <div className="about-content pl-4 mt-4 mt-lg-0">
                                <h2 className="title-color">Get Screened at Home</h2>
                                <p className="mt-4 mb-5">There are some important health screenings you can now do right at home. These tests are safe, convenient, and can help us catch potential issues early—sometimes even before you feel symptoms. For example, depending on your age and risk factors, we might recommend at-home screenings for things like colon cancer, high blood pressure, or diabetes. I’ll guide you on which ones are appropriate for you, and we’ll follow up on the results together. The goal is to make it easier for you to stay on top of your health.</p>
                                <a href="service.html" className="btn btn-main-2 btn-round-full btn-icon">Services<i className="icofont-simple-right ml-3" /></a>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-lg-6 col-sm-6">
                            <div className="row-lg-4">
                                <div className="about-content pl-4 mt-4 mt-lg-0">
                                    <h2 className="title-color">Speak to a Primary Care Doctor</h2>
                                    <p className="mt-4 mb-5">As your primary care doctor, my goal is to provide you with continuous care. That means I'm here to support your health over time—not just when you're sick, but for prevention, early detection, and long-term management of any conditions. By seeing you regularly, I get to understand your medical history, your lifestyle, and what matters most to you. This helps me make better decisions about your care and ensure everything is coordinated, whether you're seeing a specialist or managing a chronic illness. Continuity builds trust—and that leads to better health outcomes.</p>
                                    {/* <a href="service.html" class="btn btn-main-2 btn-round-full btn-icon">Services<i
							class="icofont-simple-right ml-3"></i></a> */}
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-6 col-sm-6">
                            <img src="src\assets\home2.jpg" alt className="img-fluid" />
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}