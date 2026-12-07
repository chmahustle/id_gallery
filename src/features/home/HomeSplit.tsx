import { Button, Reveal } from '../../components/ui'
import type { HomeBannerImage } from '../../data/home'
import './home-sections.css'

type SplitLink = { label: string; href: string }

type HomeSplitProps = {
  id: string
  title: string
  description?: string
  /** Главное действие — кнопка; вторая ссылка — текстом рядом */
  cta: SplitLink
  secondary?: SplitLink
  image: HomeBannerImage
  /** С какой стороны фото: «Интерьеры» — слева, «Подбор и комплектация» — справа */
  mediaSide: 'left' | 'right'
}

/** Раздел главной «фото + текст» на светлом фоне: «Интерьеры», «Подбор и комплектация» */
export function HomeSplit({
  id,
  title,
  description,
  cta,
  secondary,
  image,
  mediaSide,
}: HomeSplitProps) {
  const titleId = `home-${id}-title`
  return (
    <Reveal as="section" className="home-section home-section--split" id={id} aria-labelledby={titleId}>
      <div className={`home-split home-split--media-${mediaSide}`}>
        <div className="home-split__copy">
          <h2 id={titleId} className="home-section__title">
            {title}
          </h2>
          {description?.trim() ? <p className="home-section__desc">{description}</p> : null}
          <div className="home-split__actions">
            <Button as="link" to={cta.href} variant="primary">
              {cta.label}
            </Button>
            {secondary?.label.trim() ? (
              <Button as="link" to={secondary.href} variant="link" withArrow>
                {secondary.label}
              </Button>
            ) : null}
          </div>
        </div>
        <div className="home-split__media" data-reveal-media>
          {image.src ? (
            <img
              src={image.src}
              srcSet={image.srcSet}
              sizes="(min-width: 960px) 50vw, 100vw"
              alt=""
              width={1200}
              height={900}
              loading="lazy"
              decoding="async"
              style={image.objectPosition ? { objectPosition: image.objectPosition } : undefined}
            />
          ) : null}
        </div>
      </div>
    </Reveal>
  )
}
