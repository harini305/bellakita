import Image from 'next/image';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import VillaExplorer from '@/components/VillaExplorer';
import RetreatExplorer from '@/components/RetreatExplorer';
import Gallery from '@/components/Gallery';
import Enquiry from '@/components/Enquiry';
import Footer from '@/components/Footer';
import Motion from '@/components/Motion';
import SmoothScroll from '@/components/SmoothScroll';

export default function Home() {
  return (
    <>
      <Header />
      <Motion />
      <SmoothScroll>
      <main className="page" id="main-content">
        <Hero />

        <section className="screen story-section" id="story" aria-labelledby="story-title">
          <div className="container story-inner" data-reveal>
            <div className="story-copy">
              <h2 id="story-title">A beautiful return to the village</h2>
              <p className="story-lead">Bella Kita means “Our beautiful.” The retreat is the dream of Dicky, a local Balinese man who grew up with his family in Besan, just below the property.</p>
              <p>After thirty years working in hospitality and travelling the world, Dicky returned with a vision to create opportunities for family and friends in his home village.</p>
              <p>Balinese culture, old Javanese rustic charm and modern comforts come together in six Joglo-style houses, built with 50% recycled timbers and materials.</p>
              <div className="story-distance">About an hour from Bali’s airport, Kuta and Seminyak, yet a world away from the busy tourist areas.</div>
            </div>
            <div className="story-collage" aria-label="Bella Kita villa and pathway">
              <div className="story-photo story-photo-main">
                <div className="story-photo-media" data-parallax="9">
                  <Image src="/images/pathway.webp" alt="A lush pathway through the Bella Kita gardens" fill sizes="(max-width: 900px) 65vw, 32vw" />
                </div>
              </div>
              <div className="story-photo story-photo-secondary">
                <div className="story-photo-media" data-parallax="-6">
                  <Image src="/images/hero-5.webp" alt="A timber terrace looking over the valley" fill sizes="(max-width: 900px) 40vw, 25vw" />
                </div>
              </div>
              <div className="story-seal" aria-hidden="true"><span>Bella Kita</span><span>Our beautiful</span></div>
            </div>
          </div>
        </section>

        <VillaExplorer />
        <RetreatExplorer />
        <Gallery />
        <Enquiry />
      </main>
      <Footer />
      </SmoothScroll>
    </>
  );
}
