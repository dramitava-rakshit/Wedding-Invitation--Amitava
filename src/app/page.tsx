import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { EditorialProgressThread } from "@/components/EditorialMotion";
import { FloatingPetals } from "@/components/FloatingPetals";
import { EntryStoryGate } from "@/components/EntryStoryGate";
import {
  EditorialNavbar,
  FloatingMusicPlayer,
} from "@/components/NavbarAndMusic";
import { HeroSection } from "@/components/HeroSection";
import { OurStorySection } from "@/components/OurStorySection";
import { FamiliesAndLetterSection } from "@/components/FamiliesAndLetterSection";
import { SubhodrishtiCountdownSection } from "@/components/SubhodrishtiCountdownSection";
import { RitualsSection } from "@/components/RitualsSection";
import { GallerySection } from "@/components/GallerySection";
import { VenueMapSection } from "@/components/VenueMapSection";
import { RsvpAndBlessingsSection } from "@/components/RsvpAndBlessingsSection";
import { EpilogueFooter } from "@/components/EpilogueFooter";

export default function HomePage() {
  return (
    <SmoothScrollProvider>
      <EditorialProgressThread />
      <FloatingPetals />
      <EntryStoryGate />
      <EditorialNavbar />

      <main className="relative z-10">
        <HeroSection />
        <OurStorySection />
        <FamiliesAndLetterSection />
        <SubhodrishtiCountdownSection />
        <RitualsSection />
        <GallerySection />
        <VenueMapSection />
        <RsvpAndBlessingsSection />
      </main>

      <EpilogueFooter />
      <FloatingMusicPlayer />
    </SmoothScrollProvider>
  );
}
