import { AboutBand } from '../components/home/AboutBand'
import { Benefits } from '../components/home/Benefits'
import { CampaignSpotlight } from '../components/home/CampaignSpotlight'
import { CollectionDiscovery } from '../components/home/CollectionDiscovery'
import { FabricCraft } from '../components/home/FabricCraft'
import { FashionEdit } from '../components/home/FashionEdit'
import { Hero } from '../components/home/Hero'
import { Marquee } from '../components/home/Marquee'
import { StoreVisit } from '../components/home/StoreVisit'

export function HomePage() {
  return (
    <>
      <Hero />
      <Marquee />
      <CollectionDiscovery />
      <FabricCraft />
      <FashionEdit />
      <CampaignSpotlight />
      <AboutBand />
      <Benefits />
      <StoreVisit />
    </>
  )
}
