import Image from "next/image";
import { PortfolioArtwork, type PortfolioImage } from "../portfolio-image";
import type { CaseStudy } from "./components";
import { CaseImageLightbox } from "./case-image-lightbox";
import { CaseVideo } from "./case-video";
import { assets as race } from "./roxfit/assets";
import { assets as seller } from "./mobileriz/assets";
import { assets as care } from "./care-courses/assets";
import { assets as crm, recordings } from "./valorx/assets";
import "./gallery.css";

function Screen({ image }: { image: PortfolioImage }) {
  return (
    <CaseImageLightbox image={image}>
      <PortfolioArtwork image={image} />
    </CaseImageLightbox>
  );
}

function RoxfitGallery() {
  return (
    <>
      <Screen image={race.trainLibrary} />
      <div className="training-plan">
        <Screen image={race.workoutEntry} />
        <Screen image={race.workoutPlanner} />
      </div>
      <div className="race-review">
        <Screen image={race.raceSplits} />
        <Screen image={race.raceCompare} />
      </div>
      <Screen image={race.raceGoalsCover} />
      <div className="race-watch">
        <Screen image={race.watchRunning} />
        <Screen image={race.watchDelta} />
        <Screen image={race.watchQueue} />
      </div>
      <Screen image={race.watchWorkout} />
    </>
  );
}

function MobilerizGallery() {
  return (
    <>
      <div className="seller-overview">
        <div className="parcel-icon">
          <Image src="/images/showcase/mobileriz-mascot.png" alt="Mobileriz parcel mascot" width={512} height={512} />
        </div>
        <div className="seller-dashboards">
          <Screen image={seller.dashboard} />
          <Screen image={seller.dashboardToday} />
        </div>
      </div>
      <div className="seller-orders">
        <Screen image={seller.products} />
        <Screen image={seller.orderStatus} />
        <Screen image={seller.orderDetails} />
      </div>
    </>
  );
}

function ValorxGallery() {
  return (
    <>
      <div className="wave-workspace">
        <Screen image={crm.salesGrid} />
      </div>
      <div className="wave-tools">
        <Screen image={crm.gridPicker} />
        <CaseVideo media={recordings.personalGrid} />
      </div>
      <CaseVideo media={recordings.bulkEdit} />
      <div className="wave-review">
        <CaseVideo media={recordings.reviewChanges} />
        <CaseVideo media={recordings.picklistValidation} />
      </div>
      <Screen image={crm.permissions} />
    </>
  );
}

function CareGallery() {
  return (
    <>
      <div className="care-desk">
        <Screen image={care.teamDashboard} />
      </div>
      <div className="care-course">
        <div className="care-lessons">
          <Screen image={care.lessonVideo} />
          <Screen image={care.lessonImage} />
        </div>
        <Screen image={care.courseProgress} />
      </div>
    </>
  );
}

const galleries = {
  "/work/roxfit": RoxfitGallery,
  "/work/mobileriz": MobilerizGallery,
  "/work/valorx": ValorxGallery,
  "/work/care-courses": CareGallery,
};

export function CaseGallery({ study }: { study: CaseStudy }) {
  const Gallery = galleries[study.path];
  return (
    <section className="case-gallery" aria-label={study.productName + " gallery"}>
      <Gallery />
    </section>
  );
}
