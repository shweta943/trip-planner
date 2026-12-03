import HeroSection from '../components/HeroSection';
import CardsSlider from '../components/CardsSlider';
import Testimonials from '../components/Testimonials';
import HowItWorks from '../components/HowItWorks';
import Features from '../components/Features';
// import useAuth from '../hooks/useAuth';

interface HomeProps {
    showSnackbar: (message: string, severity?: 'success' | 'error' | 'info' | 'warning') => void;
}

const Home = ({ showSnackbar }: HomeProps) => {
    return (
        <div>
            <HeroSection showSnackbar={showSnackbar} />
            <CardsSlider showSnackbar={showSnackbar}/>
            <HowItWorks />
            <Features />
            <Testimonials />
        </div>

    )
}

export default Home;
