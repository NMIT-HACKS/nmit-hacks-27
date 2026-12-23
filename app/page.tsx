import AboutSec from "./sections/AboutSec";
import ContactSec from "./sections/ContactSec";
import EventTimelineSec from "./sections/EventTimelineSec";
import FAQSec from "./sections/FAQSec";
import FeedbackSec from "./sections/FeedbackSec";
import FooterSec from "./sections/FooterSec";
import GallerySec from "./sections/GallerySec";
import HeroSec from "./sections/HeroSec";
import MapSec from "./sections/MapSec";
import PastTimelineSec from "./sections/PastTimelineSec";
import PreSponsorshipSec from "./sections/PreSponsorshipSec";
import PrizesSec from "./sections/PrizesSec";
import SponsorsSec from "./sections/SponsorsSec";
import TeamSec from "./sections/TeamSec";
import TracksSec from "./sections/TracksSec";
import RibbonSec from "./sections/RibbonSec";
import CountdownSec from "./sections/CountdownSec";


export default function Home() {
    return (
        <div className="bg-primary-light overflow-x-clip">
            <HeroSec />
            <RibbonSec />
            <AboutSec />
            <CountdownSec />
            <GallerySec />
            <TracksSec />
            <PrizesSec />
            <PreSponsorshipSec />
            <SponsorsSec />
            <EventTimelineSec />
            <PastTimelineSec />
            <TeamSec />
            <FAQSec />
            <MapSec />
            <FeedbackSec />
            <ContactSec />
            <FooterSec />
        </div>
    );
}
