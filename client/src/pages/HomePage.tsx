import { HomePageNavBar } from "@/components/HomePageNavBar"
import { HeroHomePage } from "@/components/section/HeroHomePage"

export const HomePage = () => {
  return (
    <div className="flex flex-col">
      <HomePageNavBar />
      <HeroHomePage />
    </div>
  )
}
