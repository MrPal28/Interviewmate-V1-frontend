import InterviewSystemCheck from "../components/InterviewSystemCheck";
import Navbar from '../layout/NavBar';

function Interview() {
    return (
        <>
        <Navbar MainButtonText='Back' MainButtonRoute='/command-center'/>
        <InterviewSystemCheck/>
        </>
    );
};

export default Interview;