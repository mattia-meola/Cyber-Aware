import { Link } from "wouter";
import { useLanguage } from "@/contexts/LanguageContext";
import { ArrowRight, Users, Building2, GraduationCap, Compass, FileCheck, BookOpenCheck, Sparkles } from "lucide-react";
import HeroSection from "@/components/hero-section";

const divisions = [
  { icon: Compass, name: "MOSAIC", path: "/divisioni/mosaic", index: 1 },
  { icon: FileCheck, name: "CIVIS", path: "/divisioni/civis", index: 2 },
  { icon: BookOpenCheck, name: "CyberAware Academy", path: "/divisioni/academy", index: 3 },
  { icon: Sparkles, name: "CyberAware Kids", path: "/divisioni/kids", index: 4 },
];

export default function Home() {
  const { t } = useLanguage();
  const audiences = [
    { icon: Users, title: t("home.audience.citizens"), description: t("home.audience.citizens.body") },
    { icon: Building2, title: t("home.audience.organizations"), description: t("home.audience.organizations.body") },
    { icon: GraduationCap, title: t("home.audience.youth"), description: t("home.audience.youth.body") },
  ];

  return (
    <div className="ca-home-page font-sans">
      <HeroSection />

      <section className="ca-home-intro">
        <div className="ca-home-copy">
          <p className="ca-home-kicker">{t("home.about")}</p>
          <h2>{t("home.about.title")}</h2>
          <p className="ca-home-description">{t("home.about.body")}</p>
          <Link href="/progetto" className="ca-home-link">{t("home.project.link")} <ArrowRight size={17}/></Link>
        </div>
      </section>

      <section className="ca-home-divisions">
        <div className="ca-home-section-head">
          <p className="ca-home-kicker">{t("home.ecosystem")}</p>
          <h2>{t("home.ecosystem.title")}</h2>
          <p className="ca-home-description">{t("home.ecosystem.body")}</p>
        </div>
        <div className="ca-home-division-grid">
          {divisions.map(d => (
            <Link key={d.path} href={d.path} className="ca-home-division">
              <span className="ca-home-division-icon"><d.icon size={25} aria-hidden="true"/></span>
              <span className="ca-home-division-index">{t("home.division.label" + d.index)}</span>
              <h3>{d.name}</h3>
              <p>{t("home.division.desc" + d.index)}</p>
              <span className="ca-home-link">{t("home.division.explore")} {d.name} <ArrowRight size={17}/></span>
            </Link>
          ))}
        </div>
        <div className="ca-home-centered-link"><Link href="/divisioni" className="ca-home-outline">{t("home.divisions.all")} <ArrowRight size={17}/></Link></div>
      </section>

      <section className="ca-home-audience">
        <div className="ca-home-section-head">
          <p className="ca-home-kicker">{t("home.audience")}</p>
          <h2>{t("home.audience.title")}</h2>
        </div>
        <div className="ca-home-audience-grid">
          {audiences.map(({icon: Icon,title,description}, index) => (
            <article key={title} className="ca-home-audience-item">
              <span className="ca-home-audience-number">0{index + 1}</span>
              <Icon size={25} aria-hidden="true"/>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="ca-home-resources">
        <div className="ca-home-section-head">
          <p className="ca-home-kicker">{t("home.resources")}</p>
          <h2>{t("home.resources.title")}</h2>
        </div>
        <div className="ca-home-resource-list">
          {[
            {href:"/risorse", title:t("home.resources.library"), description:t("home.resources.library.body")},
            {href:"/progetto", title:t("home.resources.identity"), description:t("home.resources.identity.body")},
            {href:"/press", title:t("home.resources.press"), description:t("home.resources.press.body")}
          ].map(item => (
            <Link key={item.href} href={item.href} className="ca-home-resource">
              <span><strong>{item.title}</strong><small>{item.description}</small></span>
              <ArrowRight size={20} aria-hidden="true"/>
            </Link>
          ))}
        </div>
      </section>

      <section className="ca-home-updates">
        <div>
          <p className="ca-home-kicker">{t("home.updates")}</p>
          <h2>{t("home.updates.title")}</h2>
          <p className="ca-home-description">{t("home.updates.body")}</p>
        </div>
        <Link href="/notizie" className="ca-home-primary">{t("home.news.link")} <ArrowRight size={18}/></Link>
      </section>
    </div>
  );
}
