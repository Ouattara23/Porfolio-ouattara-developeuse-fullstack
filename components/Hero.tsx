import { existsSync } from "node:fs";
import path from "node:path";
import Image from "next/image";
import { LuArrowDownRight, LuArrowUpRight, LuDownload } from "react-icons/lu";
import ButtonLink from "@/components/ButtonLink";
import Container from "@/components/Container";
import PlaceholderTag from "@/components/PlaceholderTag";
import { SECTION_IDS } from "@/data/navigation";
import { profile } from "@/data/profile";
import { isFilled } from "@/lib/placeholder";

function hasProfilePhoto(): boolean {
  return existsSync(path.join(process.cwd(), "public", profile.photo));
}

export default function Hero() {
  const cvAvailable = isFilled(profile.cvUrl);

  return (
    <section id={SECTION_IDS.home} className="hero-section">
      <Container className="hero-layout">
        <div className="text-4xl">
          <p className="hero-kicker animate-hero" style={{ animationDelay: "0ms" }}><span className="status-dot" />{profile.availabilityBadge}</p>
          <p className="hero-role animate-hero" style={{ animationDelay: "90ms" }}>{profile.role}<span aria-hidden="true"> / </span>{profile.speciality}</p>
          <h1 className="animate-hero" style={{ animationDelay: "170ms" }}>{profile.heroTitle}</h1>
          <p className="hero-description animate-hero" style={{ animationDelay: "260ms" }}>{profile.heroDescription}</p>

          <div className="hero-actions animate-hero" style={{ animationDelay: "350ms" }}>
            <ButtonLink href={`#${SECTION_IDS.projects}`}>
              Découvrir mes projets <LuArrowUpRight aria-hidden="true" className="size-4" />
            </ButtonLink>
            <a className="text-link" href={`#${SECTION_IDS.contact}`}>
              Parlons de votre projet <LuArrowDownRight aria-hidden="true" className="size-4" />
            </a>
          </div>

          <div className="hero-footnote animate-hero" style={{ animationDelay: "430ms" }}>
            <span>Web · Outils métiers · Produit</span>
            <span aria-hidden="true" className="hero-footnote-line" />
            {cvAvailable ? (
              <a href={profile.cvUrl} download className="cv-link"><LuDownload aria-hidden="true" className="size-4" /> CV</a>
            ) : <span className="inline-flex items-center gap-2">CV <PlaceholderTag /></span>}
          </div>
        </div>

        <div className="hero-visual animate-hero" style={{ animationDelay: "220ms" }}>
          <div className="hero-orbit hero-orbit-one" aria-hidden="true" />
          <div className="hero-orbit hero-orbit-two" aria-hidden="true" />
          <div className="hero-sticker hero-sticker-top" aria-hidden="true"><span>01</span> DESIGN <i>→</i> CODE</div>
          <div className="hero-photo-frame">
            {hasProfilePhoto() ? (
              <Image
                src={profile.photo}
                alt={`Portrait de ${profile.name}`}
                fill
                priority
                sizes="(min-width: 1024px) 440px, 80vw"
                className="object-cover"
                style={{ objectPosition: profile.photoPosition }}
              />
            ) : (
              <div className="hero-photo-fallback" role="img" aria-label={`Portrait de ${profile.name}`}>
                {profile.name.split(" ").map((part) => part[0]).join("")}
              </div>
            )}
          </div>
          <div className="hero-sticker hero-sticker-side" aria-hidden="true"><span className="hero-sticker-dot" /> WEB <b>·</b> ERP / CRM</div>
          <div className="hero-photo-caption"><span>01</span> Curiosité, méthode &amp; impact</div>
          <div className="hero-vertical-label" aria-hidden="true">DÉVELOPPEMENT · DIGITAL · PRODUIT</div>
        </div>
      </Container>
      <div className="hero-bottom-rule" aria-hidden="true" />
    </section>
  );
}
