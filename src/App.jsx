import Header from './components/Header'
import Hero from './components/Hero'
import BrandManifesto from './components/BrandManifesto'
import EditorialCampaign from './components/EditorialCampaign'
import Collection from './components/Collection'
import BrandExperience from './components/BrandExperience'
import FinalCTA from './components/FinalCTA'
import Footer from './components/Footer'
import { products } from './data/products'

function App() {
  return (
    <div className="min-h-screen bg-off-white">
      <Header />
      <main>
        <Hero />
        <BrandManifesto />
        <EditorialCampaign />
        <Collection products={products} />
        <BrandExperience />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  )
}

export default App
