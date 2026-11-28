import type React from 'react'
import { CategoryIcon } from './SteamingBowlIcon'
import { GoldenFlourish } from './GoldenFlourish'
import type { MenuIconVariant } from './menuContentData'

interface MenuSectionHeadingProps {
  heading: string
  description: string
  iconVariant: MenuIconVariant
}

/**
 * Heading block: outlined steaming bowl icon + italic serif title +
 * golden ornamental flourish + supporting description aligned under the title.
 */
export const MenuSectionHeading: React.FC<MenuSectionHeadingProps> = ({
  heading,
  description,
  iconVariant,
}) => (
  <header className="mcs-header">
    <div className="mcs-heading-row">
      <div className="mcs-heading-icon-wrap">
        <CategoryIcon variant={iconVariant} className="mcs-heading-icon" />
      </div>
      <div className="mcs-heading-text-col">
        <div className="mcs-title-flourish-row">
          <div className="mcs-title-mask">
            <h2 className="mcs-heading-title">{heading}</h2>
          </div>
          <GoldenFlourish className="mcs-heading-flourish" />
        </div>
        <p className="mcs-description">{description}</p>
      </div>
    </div>
  </header>
)

