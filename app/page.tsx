"use client";

import { useState } from "react";
import { useAnimations } from "./useAnimations";

const copy = {
  en: {
    heroTitle: <> <em>Race</em> frame.<br />Electronic shift.<br />No excess.</>,
    heroLead:
      "Oslo Bikes builds race-spec bicycles around measurable speed: carbon layup, integrated routing, electronic groups, and geometry made for sustained pressure.",
    heroCta: "See the bikes",
    techCta: "Tech sheet",
    edgeTitle: <>The <em>edge</em></>,
    edgeLead:
      "Oslo starts with the variables that decide a race: drag, stiffness, mass. The frame is treated as a system, not a logo surface.",
    stats: [
      ["Aero", "0.91 / Cd", "reduced frontal disruption", "internal routing, truncated airfoil tube profiles."],
      ["Stiffness", "72 N/mm", "direct load transfer", "oversized BB shell, asymmetric chainstays."],
      ["Weight", "6.8 kg", "race-ready target", "carbon cockpit, electronic drivetrain, low-mass wheel package."],
    ],
    vegaTitle: <>Oslo <em>Vega</em></>,
    vegaLead:
      "Vega is the sharp build: low mass, fast acceleration, controlled front-end response. Built for criteriums, climbs, and riders who want the bike to answer immediately.",
    vegaSpecs: [
      "Frame: HM carbon monocoque.",
      "Group: Shimano Ultegra Di2 12-speed.",
      "Weight: 6.9 kg target.",
      "Geometry: aggressive race.",
      "Price: from $6,400 CAD.",
      "CTA: Discover Vega / Découvrir Vega.",
    ],
    lineTitle: <>The <em>line</em> you ride</>,
    lineLead:
      "Speed is not only power. It is line choice, body angle, tire load, and how the bike holds shape under torque.",
    lineSub:
      "The liquid section maps that intent: circle, waveform, silhouette. A visual model of pressure turning into direction.",
    polarisTitle: <>Oslo <em>Polaris</em></>,
    polarisLead:
      "Polaris is the stable race platform: aero-led, longer-range, and tuned for high-speed control when the group stops being clean.",
    polarisSpecs: [
      "Frame: aero carbon monocoque.",
      "Group: SRAM Force AXS 12-speed.",
      "Weight: 7.2 kg target.",
      "Geometry: endurance-race.",
      "Price: from $7,200 CAD.",
      "CTA: Discover Polaris / Découvrir Polaris.",
    ],
    galleryTitle: <>Image <em>gallery</em></>,
    gallery: [
      "Race — position under load, low front profile, no wasted motion.",
      "Detail — integrated cockpit, hidden lines, direct control surface.",
      "Paint — Oslo Red over black structure, yellow signal only where needed.",
      "Build — carbon frame system, electronic group, race wheel package.",
    ],
    footer: "Oslo Bikes — race-spec bicycles. contact@oslo-bikes.com © 2026",
  },
  fr: {
    heroTitle: <> <em>Cadre</em> de course.<br />Transmission électronique.<br />Sans excès.</>,
    heroLead:
      "Oslo Bikes conçoit des vélos de course autour de la vitesse mesurable : stratification carbone, câblage intégré, groupes électroniques et géométrie faite pour tenir la pression.",
    heroCta: "Découvrir les vélos",
    techCta: "Fiche technique",
    edgeTitle: <>Le <em>bord</em></>,
    edgeLead:
      "Oslo part des variables qui décident une course : traînée, rigidité, masse. Le cadre est traité comme un système, pas comme une surface de logo.",
    stats: [
      ["Aéro", "0,91 / Cd", "perturbation frontale réduite", "câblage interne, profils tronqués de type airfoil."],
      ["Rigidité", "72 N/mm", "transfert direct de charge", "boîtier surdimensionné, bases asymétriques."],
      ["Poids", "6,8 kg", "cible prête pour la course", "cockpit carbone, transmission électronique, roues à faible masse."],
    ],
    vegaTitle: <>Oslo <em>Vega</em></>,
    vegaLead:
      "Vega est le montage incisif : faible masse, accélération rapide, réponse avant contrôlée. Conçu pour les critériums, les montées et les cyclistes qui veulent une réponse immédiate.",
    vegaSpecs: [
      "Cadre : monocoque carbone HM.",
      "Groupe : Shimano Ultegra Di2 12 vitesses.",
      "Poids : cible de 6,9 kg.",
      "Géométrie : course agressive.",
      "Prix : à partir de 6 400 $ CA.",
      "CTA : Discover Vega / Découvrir Vega.",
    ],
    lineTitle: <>La <em>ligne</em> que vous tracez</>,
    lineLead:
      "La vitesse, ce n’est pas seulement la puissance. C’est la ligne choisie, l’angle du corps, la charge des pneus et la façon dont le vélo garde sa forme sous couple.",
    lineSub:
      "La section liquide traduit cette intention : cercle, onde, silhouette. Un modèle visuel de la pression qui devient direction.",
    polarisTitle: <>Oslo <em>Polaris</em></>,
    polarisLead:
      "Polaris est la plateforme de course stable : priorité aéro, portée plus longue, réglage orienté contrôle à haute vitesse quand le peloton devient moins propre.",
    polarisSpecs: [
      "Cadre : monocoque carbone aéro.",
      "Groupe : SRAM Force AXS 12 vitesses.",
      "Poids : cible de 7,2 kg.",
      "Géométrie : endurance-course.",
      "Prix : à partir de 7 200 $ CA.",
      "CTA : Discover Polaris / Découvrir Polaris.",
    ],
    galleryTitle: <>Galerie <em>image</em></>,
    gallery: [
      "Course — position sous charge, profil avant bas, aucun mouvement perdu.",
      "Détail — cockpit intégré, lignes dissimulées, surface de contrôle directe.",
      "Peinture — rouge Oslo sur structure noire, signal jaune seulement où requis.",
      "Montage — système de cadre carbone, groupe électronique, roues de course.",
    ],
    footer: "Oslo Bikes — vélos de course techniques. contact@oslo-bikes.com © 2026",
  },
};

function BikeSketch({ side = "left" }: { side?: "left" | "right" }) {
  return (
    <div className={`bike-sketch ${side}`}>
      <div className="wheel wheel-a" />
      <div className="wheel wheel-b" />
      <div className="tube top" />
      <div className="tube down" />
      <div className="tube seat" />
      <div className="tube stay" />
      <div className="bar" />
    </div>
  );
}

function GalleryFrame({ index, caption }: { index: number; caption: string }) {
  return (
    <article className={`gallery-card gallery-${index + 1} reveal`}>
      <div className="gallery-art" aria-hidden="true">
        <BikeSketch side={index % 2 ? "right" : "left"} />
      </div>
      <p>{caption}</p>
    </article>
  );
}

export default function Page() {
  const [lang, setLang] = useState<"en" | "fr">("en");
  const t = copy[lang];

  useAnimations();

  return (
    <main data-lang={lang}>
      {/* oslo-bikes isolated implementation: no cross-client design references. */}
      <section className="hero section-dark">
        <div className="race-stripes" aria-hidden="true" />
        <div className="hero-media" aria-label="Oslo Bikes hero visual">
          <img src="/assets/hero.jpg" alt="" />
          <div className="exploded-loop" aria-hidden="true">
            <BikeSketch />
          </div>
        </div>
        <div className="section-inner hero-copy">
          <p className="eyebrow reveal">Oslo Bikes / 2026</p>
          <h1 className="split-heading">{t.heroTitle}</h1>
          <p className="lead reveal">{t.heroLead}</p>
          <div className="cta-row reveal">
            <a href="#bikes" className="btn btn-primary">{t.heroCta}</a>
            <a href="#edge" className="btn btn-outline">{t.techCta}</a>
          </div>
        </div>
      </section>

      <section id="edge" className="edge section-light">
        <div className="section-inner">
          <div className="section-head reveal">
            <p className="eyebrow">01 / Variables</p>
            <h2 className="split-heading">{t.edgeTitle}</h2>
            <p>{t.edgeLead}</p>
          </div>
          <div className="stat-grid">
            {t.stats.map(([label, number, claim, detail]) => (
              <article className="stat-card reveal" key={label}>
                <span>{label}</span>
                <strong>{number}</strong>
                <p>{claim}</p>
                <small>{detail}</small>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="bikes" className="bike-section vega section-dark">
        <div className="bike-image reveal">
          <BikeSketch />
        </div>
        <div className="bike-copy reveal">
          <p className="eyebrow">02 / Race build</p>
          <h2 className="split-heading">{t.vegaTitle}</h2>
          <p>{t.vegaLead}</p>
          <ul>
            {t.vegaSpecs.map((spec) => <li key={spec}>{spec}</li>)}
          </ul>
          <a className="btn btn-primary" href="#footer">Discover Vega / Découvrir Vega</a>
        </div>
      </section>

      <section className="liquid section-dark">
        <svg className="goo-stage" viewBox="0 0 1000 720" aria-hidden="true">
          <defs>
            <filter id="goo">
              <feGaussianBlur in="SourceGraphic" stdDeviation="18" result="blur" />
              <feColorMatrix
                in="blur"
                mode="matrix"
                values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 24 -9"
              />
            </filter>
          </defs>
          <g filter="url(#goo)" className="goo-group">
            <circle className="blob blob-main" cx="500" cy="360" r="150" />
            <circle className="blob blob-a" cx="360" cy="360" r="70" />
            <circle className="blob blob-b" cx="640" cy="360" r="70" />
            <path className="race-line" d="M140 410 C300 260 410 520 545 360 S760 210 880 330" />
          </g>
        </svg>
        <div className="liquid-copy reveal">
          <p className="eyebrow">03 / Intent</p>
          <h2 className="split-heading">{t.lineTitle}</h2>
          <p>{t.lineLead}</p>
          <p>{t.lineSub}</p>
        </div>
      </section>

      <section className="bike-section polaris section-light">
        <div className="bike-copy reveal">
          <p className="eyebrow">04 / Control</p>
          <h2 className="split-heading">{t.polarisTitle}</h2>
          <p>{t.polarisLead}</p>
          <ul>
            {t.polarisSpecs.map((spec) => <li key={spec}>{spec}</li>)}
          </ul>
          <a className="btn btn-primary" href="#footer">Discover Polaris / Découvrir Polaris</a>
        </div>
        <div className="bike-image reveal">
          <BikeSketch side="right" />
        </div>
      </section>

      <section className="gallery section-light">
        <div className="section-inner">
          <div className="section-head reveal">
            <p className="eyebrow">05 / Frames</p>
            <h2 className="split-heading">{t.galleryTitle}</h2>
          </div>
          <div className="gallery-grid">
            {t.gallery.map((caption, index) => (
              <GalleryFrame key={caption} index={index} caption={caption} />
            ))}
          </div>
        </div>
      </section>

      <footer id="footer" className="footer section-dark">
        <div className="section-inner footer-inner">
          <h2>Oslo <em>Bikes</em></h2>
          <p>{t.footer}</p>
          <div className="lang-toggle" aria-label="Language toggle">
            <button className={lang === "en" ? "active" : ""} onClick={() => setLang("en")}>EN</button>
            <button className={lang === "fr" ? "active" : ""} onClick={() => setLang("fr")}>FR</button>
          </div>
        </div>
      </footer>
    </main>
  );
}