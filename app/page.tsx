import AboutSec from "./sections/AboutSec";
import BrochureSec from "./sections/BrochureSec";
import ContactSec from "./sections/ContactSec";
import EventTimelineSec from "./sections/EventTimelineSec";
import FAQSec from "./sections/FAQSec";
import FooterSec from "./sections/FooterSec";
import GallerySec from "./sections/GallerySec";
import HeroSec from "./sections/HeroSec";
import MapSec from "./sections/MapSec";
import PastTimelineSec from "./sections/PastTimelineSec";
import PrizesSec from "./sections/PrizesSec";
import SponsorsSec from "./sections/SponsorsSec";
import TeamSec from "./sections/TeamSec";
import TracksSec from "./sections/TracksSec";


export default function Home() {
    return (
        <div className="bg-primary-light">
            <HeroSec />
            <AboutSec />
            <GallerySec />
            <TracksSec />
            <PrizesSec />
            <SponsorsSec />
            <BrochureSec />
            <EventTimelineSec />
            <PastTimelineSec />
            <TeamSec />
            <FAQSec />
            <MapSec />
            <ContactSec />
            <FooterSec />
        </div>
    );
}
