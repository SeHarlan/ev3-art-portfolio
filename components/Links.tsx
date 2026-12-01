import GithubIcon from "../public/svg/github"
import InstagramIcon from "../public/svg/instagram"
import LinkedInIcon from "../public/svg/linkedin"
import TwitterIcon from "../public/svg/twitter"
import Image from "next/image"
import Link from "next/link"
import { FC } from "react"

export const INSTAGRAM_URL = "https://www.instagram.com/ev3_art/"
export const TWITTER_URL = "https://twitter.com/EV3_art"

const Links: FC<{className?: string, tabIndex?: number}> = ({className, tabIndex}) => {
  return (
    <div className={className}>
      <Link href={INSTAGRAM_URL} target="_blank" aria-label="Instagram" title="Instagram" tabIndex={tabIndex}>
        <InstagramIcon colorClass="stroke-current fill-none stroke-[1.5]" />
      </Link>
      <Link href={TWITTER_URL} target="_blank" aria-label="X (Twitter)" tabIndex={tabIndex}>
        <TwitterIcon sizeClass="h-[13px] w-[13px]" colorClass="fill-current" />
      </Link>
      {/* <Link href="https://collector.sh/EV3" target="_blank">
        <Image src="/images/collector-logo.png" width={18} height={18} alt="collector" className="flex-shrink-0"/>
        
      </Link> */}
    </div>
  )
}

export default Links