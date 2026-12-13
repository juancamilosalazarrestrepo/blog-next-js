import { getAllFilesFrontMatter } from "lib/mdx";
import Link from "next/link";
import AgentsHero from "../components/AgentsHero";
import AIAgentsSection from "../components/AIAgentsSection";
import HotelAgentsSection from "../components/HotelAgentsSection";
import WebDevSection from "../components/WebDevSection";
import CreativeWebDesign from "../components/CreativeWebDesign";
import DtfStudioSection from "../components/DtfStudioSection";
import whatsappIconBig from "../../public/images/whatsappBig.png";
import styles from "../styles/Index.module.css";
import Layout from "../components/Layout";
import LogosSlider from "../components/LogosSlide";
import proyectos from "../../data/proyectos/projectos";
import Image from "next/image";
import Camilo from "../../public/images/camiloPaginaWeb.webp";
import SEO from "../components/SEO";
import { useTranslation } from "next-i18next";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";

const Home = ({ posts, lastProjects }) => {
  const { t } = useTranslation("common");
  const phoneNumber = "573042093951";

  return (
    <div>
      <SEO
        title={t("home.seoTitle")}
        description={t("home.seoDescription")}
        keywords={['desarrollador full stack', 'inteligencia artificial', 'agentes ia', 'desarrollo web', 'nextjs', 'react', 'automatización empresarial']}
        image="/images/camiloPaginaWeb.webp"
      />
      <div className="whatsappButtom">
        <a href={`https://wa.me/${phoneNumber}`} target="_blank" rel="noopener noreferrer">
          <Image
            src={whatsappIconBig}
            width={60}
            height={60}
            loading="eager"
            alt="Contactar por WhatsApp"
            style={{ filter: "drop-shadow(5px 5px 8px rgba(100, 50, 0, 0.2))", borderRadius: "8px" }}
          />
        </a>
      </div>

      <AgentsHero />

      <main>
        <div className={styles.mainContainer}>

          <h2 className={styles.sectionTitle}>{t("home.aboutTitle")}</h2>
          <div className={styles.aboutSection}>
            <div className={styles.profileCard}>
              <Image
                src={Camilo}
                width={220}
                height={220}
                alt="Juan Camilo Salazar Restrepo"
                className={styles.profileImage}
              />
              <h2 className={styles.profileName}>Juan Camilo Salazar</h2>
              <p className={styles.profileRole}>{t("home.role")}</p>
              <div className={styles.profileSocials}>
                <a href="https://github.com/juancamilosalazarrestrepo" className={styles.socialLink} aria-label="GitHub" target="_blank" rel="noopener noreferrer">
                  <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24"><path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" /></svg>
                </a>
                <a href="https://www.linkedin.com/in/juancamilosalazarrestrepo/" className={styles.socialLink} aria-label="LinkedIn" target="_blank" rel="noopener noreferrer">
                  <svg width="18" height="18" fill="currentColor" viewBox="0 0 50 50"><path d="M41,4H9C6.21,4,4,6.24,4,9v32c0,2.76,2.21,5,5,5h32c2.76,0,5-2.21,5-5V9C46,6.21,43.76,4,41,4z M17,20v19h-6V20H17z M11,14.47c0-1.4,1.2-2.47,3-2.47s2.93,1.07,3,2.47c0,1.4-1.12,2.53-3,2.53C12.2,17,11,15.87,11,14.47z M39,39h-6c0,0,0-9.26,0-10 c0-2-1-4-3.5-4.04h-0.08C27,24.96,26,27.02,26,29c0,0.91,0,10,0,10h-6V20h6v2.56c0,0,1.93-2.56,5.81-2.56 c3.97,0,7.19,2.73,7.19,8.26V39z" /></svg>
                </a>
                <a href="https://www.instagram.com/salazarcode14/" className={styles.socialLink} aria-label="Instagram" target="_blank" rel="noopener noreferrer">
                  <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24"><path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" clipRule="evenodd" /></svg>
                </a>
                <a href="https://www.facebook.com/profile.php?id=61557592842009" className={styles.socialLink} aria-label="Facebook" target="_blank" rel="noopener noreferrer">
                  <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24"><path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" /></svg>
                </a>
              </div>
            </div>

            <div className={styles.aboutContent}>
              <p className={styles.aboutBio}>{t("home.bio")}</p>

              <div className={styles.highlightGrid}>
                <div className={styles.highlightCard}>
                  <span className={styles.highlightIcon}>💻</span>
                  <h3 className={styles.highlightTitle}>{t("home.highlight1Title")}</h3>
                  <p className={styles.highlightText}>{t("home.highlight1Text")}</p>
                </div>
                <div className={styles.highlightCard}>
                  <span className={styles.highlightIcon}>⚛️</span>
                  <h3 className={styles.highlightTitle}>{t("home.highlight2Title")}</h3>
                  <p className={styles.highlightText}>{t("home.highlight2Text")}</p>
                </div>
                <div className={styles.highlightCard}>
                  <span className={styles.highlightIcon}>☁️</span>
                  <h3 className={styles.highlightTitle}>{t("home.highlight3Title")}</h3>
                  <p className={styles.highlightText}>{t("home.highlight3Text")}</p>
                </div>
                <div className={styles.highlightCard}>
                  <span className={styles.highlightIcon}>📱</span>
                  <h3 className={styles.highlightTitle}>{t("home.highlight4Title")}</h3>
                  <p className={styles.highlightText}>{t("home.highlight4Text")}</p>
                </div>
              </div>
            </div>
          </div>

          <h2 className={styles.sectionTitle}>{t("home.recentProjects")}</h2>
          <div className={styles.cardsGrid}>
            {lastProjects.map((proyecto) => (
              <Link href={proyecto.url} key={proyecto.url} style={{ textDecoration: 'none' }}>
                <div className={styles.projectCard}>
                  <div className={styles.projectCardImageWrapper}>
                    <Image
                      src={proyecto.imagen}
                      alt={t(`projectsData.${proyecto.key}.title`, proyecto.titulo)}
                      sizes="(max-width: 768px) 92vw, (max-width: 1024px) 46vw, 420px"
                      width={600}
                      height={400}
                      style={{ objectFit: "cover", width: "100%", height: "100%" }}
                    />
                  </div>
                  <div className={styles.descriptionCardContainer}>
                    <h3 className={styles.cardTitle}>{t(`projectsData.${proyecto.key}.title`, proyecto.titulo)}</h3>
                    <p className={styles.descriptionCard}>{t(`projectsData.${proyecto.key}.description`, proyecto.description)}</p>
                    <span className={styles.readMoreButton}>
                      {t("home.readMore")}
                      <span className={styles.readMoreArrow}>→</span>
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        <DtfStudioSection />
        <AIAgentsSection />
        <HotelAgentsSection />
        <WebDevSection />
        <CreativeWebDesign />

        <div className={styles.mainContainer}>
          <h2 className={styles.sectionTitle}>{t("home.recentArticles")}</h2>
          <div className={styles.cardsGrid}>
            {posts.map((post) => (
              <Link href={`/blog/${post.slug}`} key={post.slug} style={{ textDecoration: 'none' }}>
                <div className={styles.projectCard}>
                  <div className={styles.projectCardImageWrapper}>
                    <Image
                      src={post.thumb}
                      alt={post.title}
                      sizes="(max-width: 768px) 92vw, (max-width: 1024px) 46vw, 420px"
                      width={600}
                      height={400}
                      style={{ objectFit: "cover", width: "100%", height: "100%" }}
                    />
                  </div>
                  <div className={styles.descriptionCardContainer}>
                    <h3 className={styles.cardTitle}>{post.title}</h3>
                    <p className={styles.descriptionCard}>{post.subtitle}</p>
                    <span className={styles.readMoreButton}>
                      {t("home.readMore")}
                      <span className={styles.readMoreArrow}>→</span>
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
          <div className={styles.ctaSection}>
            <h2 className={styles.ctaTitle}>{t("home.ctaTitle")}</h2>
            <p className={styles.ctaText}>{t("home.ctaText")}</p>
            <Link href="/contact" className={styles.ctaButton}>
              {t("home.ctaButton")} <span>→</span>
            </Link>
          </div>

          <div className="w-full">
            <LogosSlider />
          </div>
        </div>
      </main>
    </div>
  );
};

export const getStaticProps = async ({ locale }) => {
  let posts = await getAllFilesFrontMatter("posts", locale || 'es');
  posts = posts.slice(0, 3);
  const lastProjects = proyectos.slice(0, 3);

  return {
    props: {
      posts,
      lastProjects,
      ...(await serverSideTranslations(locale || 'es', ['common'])),
    },
  };
};

export default function Template({ posts, lastProjects }) {
  return (
    <Layout>
      <Home posts={posts} lastProjects={lastProjects} />
    </Layout>
  );
}
