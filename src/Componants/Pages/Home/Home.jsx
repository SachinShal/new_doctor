
import AwardWinning from "./AwardWinning";
import  Banner  from "./Banner";
import BookAppoitment from "./BookAppoitment";
import CtaSection from "./CtaSection";
import Feature from "./Feature";
import HomeInfo1 from "./HomeInfo1";
import HomeInfo2 from "./HomeInfo2";
import SectionClients from "./SectionClients";
import ServedPeoples from "./ServedPeoples";

function Home(){
    return(
        <>
        <Banner/>
        <Feature/>
        <HomeInfo1/>
        <CtaSection/> 
        <HomeInfo2/>  
        <AwardWinning/>
        <BookAppoitment/>
        <ServedPeoples/>
        <SectionClients/>
        
        </>
    )
}
export default Home;