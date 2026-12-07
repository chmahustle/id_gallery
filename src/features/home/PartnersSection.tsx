import { homeBannerImages, homeSections } from '../../data/home'
import { HomeSplit } from './HomeSplit'

export function PartnersSection() {
  const copy = homeSections.partners
  return (
    <HomeSplit
      id={copy.id}
      title={copy.title}
      description={copy.description}
      cta={copy.cta}
      secondary={copy.tradeLink}
      image={homeBannerImages.partners}
      mediaSide="right"
    />
  )
}
