import DoctorList from "./DoctorsList";
import GetAppoitmrnt from "./GetAppoitment";
import SpecilizeD from "./SpecilizeD";

export default function Doctor(){
    return(
        <>
            <SpecilizeD/>
            <DoctorList/>
            <GetAppoitmrnt/>
        </>
    )
}