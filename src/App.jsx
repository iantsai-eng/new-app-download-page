import './styles/global.scss'
import Hero from './components/Hero'
import TrustBar from './components/TrustBar'
import DownloadCards from './components/DownloadCards'
import HowItWorks from './components/HowItWorks'
import Features from './components/Features'
import CheckLinks from './components/CheckLinks'
import WhyScamAdviser from './components/WhyScamAdviser'
import ScamTypes from './components/ScamTypes'
import FAQ from './components/FAQ'
import FooterCTA from './components/FooterCTA'

function Divider() {
  return <div className="divider" />
}

export default function App() {
  return (
    <>
      <Hero />
      <TrustBar />
      <div className="page-wrap">
        <DownloadCards />
        <Divider />
        <HowItWorks />
        <Divider />
        <Features />
        <Divider />
        <CheckLinks />
        <Divider />
        <WhyScamAdviser />
        <Divider />
        <ScamTypes />
        <Divider />
        <FAQ />
        <FooterCTA />
      </div>
    </>
  )
}
