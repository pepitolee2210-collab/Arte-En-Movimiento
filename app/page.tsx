import SmoothScroll from '@/components/SmoothScroll'
import NoiseOverlay from '@/components/NoiseOverlay'
import CustomCursor from '@/components/CustomCursor'
import FloatingLogo from '@/components/FloatingLogo'
import SoundToggle from '@/components/SoundToggle'
import SplashGate from '@/components/SplashGate'
import SceneEntrance from '@/components/SceneEntrance'
import SceneShows from '@/components/SceneShows'
import SceneEvents from '@/components/SceneEvents'
import SceneServices from '@/components/SceneServices'
import SceneMission from '@/components/SceneMission'
import SceneFooter from '@/components/SceneFooter'

export default function Home() {
  return (
    <>
      <SplashGate />
      <NoiseOverlay />
      <CustomCursor />
      <FloatingLogo />
      <SoundToggle />
      <SmoothScroll>
        <SceneEntrance />
        <SceneShows />
        <SceneEvents />
        <SceneServices />
        <SceneMission />
        <SceneFooter />
      </SmoothScroll>
    </>
  )
}
