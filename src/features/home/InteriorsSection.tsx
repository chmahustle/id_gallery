import { homeBannerImages, homeSections } from '../../data/home'
import { HomeSplit } from './HomeSplit'

export function InteriorsSection() {
  const copy = homeSections.interiors
  return (
    <HomeSplit
      id={copy.id}
      title={copy.title}
      description={copy.description}
      cta={copy.cta}
      image={homeBannerImages.interiors}
      mediaSide="left"
    />
  )
}
