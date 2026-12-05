import { content } from './content';
import { Footer } from './components/Footer';
import { AboutUs } from './sections/AboutUs';
import { Donations } from './sections/Donations';
import { Help } from './sections/Help';
import { HowToAdopt } from './sections/HowToAdopt';
import { Team } from './sections/Team';
import { Volunteer } from './sections/Volunteer';
import { Header } from './components/Header';

export default function Home() {
  return (
    <>
      <Header {...content.header} />
      <div className="absolute top-0 left-0 w-screen h-screen bg-white z-0">
        <AboutUs {...content.aboutUs} />
        <HowToAdopt {...content.howToAdopt} />
        <Volunteer {...content.volunteer} />
        <Donations {...content.donations} />
        <Team {...content.team} />
        <Help {...content.help} />
        <Footer {...content.footer} />
      </div>
    </>
  );
}
