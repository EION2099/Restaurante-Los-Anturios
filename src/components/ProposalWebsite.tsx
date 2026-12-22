import { useMemo, useState } from 'react';
import {
  CATEGORY_FEATURE_IMAGES,
  DISH_IMAGES,
  Locale,
  MenuCategory,
  REAL_PLACE_DATA,
  SITE_IMAGES,
  TRANSLATIONS,
} from '../i18n/translations';
import {
  ReservationSection,
  ReservationServiceType,
} from './ReservationSection';
import { ResilientImage } from './ResilientImage';
import {
  ArrowRight,
  Briefcase,
  Check,
  Compass,
  ExternalLink,
  Globe,
  MapPin,
  Menu as MenuIcon,
  Star,
  Wind,
  X,
} from 'lucide-react';

interface ProposalWebsiteProps {
  locale: Locale;
  onLocaleChange: (locale: Locale) => void;
}

type GalleryFilter = 'all' | 'real' | 'culinary';

interface GalleryItem {
  id: string;
  src: string;
  title: string;
  sourceLabel: string;
  category: 'real' | 'culinary';
}

const LOCALES: Locale[] = ['es-419', 'en', 'fr'];

export function ProposalWebsite({
  locale,
  onLocaleChange,
}: ProposalWebsiteProps) {
  const t = TRANSLATIONS[locale];

  const [showOwnerBrief, setShowOwnerBrief] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeMenuCategory, setActiveMenuCategory] =
    useState<MenuCategory['id']>('desayunos');
  const [galleryFilter, setGalleryFilter] = useState<GalleryFilter>('all');
  const [reservationService, setReservationService] =
    useState<ReservationServiceType | undefined>(undefined);
  const [reservationPackageId, setReservationPackageId] = useState<
    string | undefined
  >(undefined);
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  const realVenuePhotos = useMemo<GalleryItem[]>(
    () => [
      {
        id: 'real-garden',
        src: SITE_IMAGES.realGarden,
        title: t.story.realPhotoCaptions.garden,
        sourceLabel: t.gallery.realPhotoTag,
        category: 'real',
      },
      {
        id: 'real-host',
        src: SITE_IMAGES.realHost,
        title: t.story.realPhotoCaptions.host,
        sourceLabel: t.gallery.realPhotoTag,
        category: 'real',
      },
      {
        id: 'real-terrace',
        src: SITE_IMAGES.realTerrace,
        title: t.story.realPhotoCaptions.terrace,
        sourceLabel: t.gallery.realPhotoTag,
        category: 'real',
      },
      {
        id: 'real-bench',
        src: SITE_IMAGES.realBench,
        title: t.story.realPhotoCaptions.bench,
        sourceLabel: t.gallery.realPhotoTag,
        category: 'real',
      },
      {
        id: 'real-flowers',
        src: SITE_IMAGES.realFlowers,
        title: t.story.realPhotoCaptions.flowers,
        sourceLabel: t.gallery.realPhotoTag,
        category: 'real',
      },
      {
        id: 'real-parapente-juan',
        src: SITE_IMAGES.realParapenteJuan,
        title:
          locale === 'en'
            ? 'Real tandem flight · Cerro de las Antenas (JuanitoFly / Parapentitis style)'
            : locale === 'fr'
              ? 'Vol biplace réel · Cerro de las Antenas (style JuanitoFly / Parapentitis)'
              : 'Vuelo tándem real · Cerro de las Antenas (estilo JuanitoFly / Parapentitis)',
        sourceLabel: t.gallery.realPhotoTag,
        category: 'real',
      },
      {
        id: 'real-cumple-cerro',
        src: SITE_IMAGES.realCumpleCerro,
        title:
          locale === 'en'
            ? 'Real family birthday at the launch ridge over Fortín & Ixtac'
            : locale === 'fr'
              ? 'Anniversaire en famille sur la crête de décollage au-dessus de Fortín et Ixtac'
              : 'Festejo familiar real en la loma de despegue sobre Fortín e Ixtac',
        sourceLabel: t.gallery.realPhotoTag,
        category: 'real',
      },
    ],
    [locale, t.story.realPhotoCaptions, t.gallery.realPhotoTag]
  );

  const heroCollageItems = useMemo<GalleryItem[]>(
    () => [
      {
        id: 'hero-real-garden',
        src: SITE_IMAGES.realGarden,
        title:
          locale === 'en'
            ? 'Los Anturios Garden'
            : locale === 'fr'
              ? 'Jardin de Los Anturios'
              : 'Jardín real de Los Anturios',
        sourceLabel: t.gallery.realPhotoTag,
        category: 'real',
      },
      {
        id: 'hero-real-valley',
        src: SITE_IMAGES.regionFortinCoapichapa,
        title:
          locale === 'en'
            ? 'Fortín, Coapichapa & Ixtac Valley'
            : locale === 'fr'
              ? 'Vallée Fortín, Coapichapa & Ixtac'
              : 'Fortín, Coapichapa e Ixtaczoquitlán',
        sourceLabel: t.gallery.editorialPhotoTag,
        category: 'culinary',
      },
      {
        id: 'hero-chilaquiles-onsite',
        src: SITE_IMAGES.dishChilaquiles,
        title:
          locale === 'en'
            ? 'Chilaquiles & Café de Olla on our garden tables'
            : locale === 'fr'
              ? 'Chilaquiles & Café de Olla au jardin'
              : 'Chilaquiles y café de olla en nuestro jardín',
        sourceLabel: t.gallery.culinaryPhotoTag,
        category: 'culinary',
      },
      {
        id: 'hero-paragliding-cerro',
        src: SITE_IMAGES.paraglidingCerro,
        title:
          locale === 'en'
            ? 'Tandem Paragliding · Cerro de las Antenas'
            : locale === 'fr'
              ? 'Parapente Biplace · Cerro de las Antenas'
              : 'Parapente · Cerro de las Antenas',
        sourceLabel: 'JuanitoFly · Parapentitis',
        category: 'culinary',
      },
      {
        id: 'hero-parrillada-onsite',
        src: SITE_IMAGES.dishParrillada,
        title:
          locale === 'en'
            ? 'Countryside Grill under the trees'
            : locale === 'fr'
              ? 'Grillades champêtres sous les arbres'
              : 'Parrillada campestre en el jardín',
        sourceLabel: t.gallery.culinaryPhotoTag,
        category: 'culinary',
      },
    ],
    [locale, t.gallery]
  );

  const allGalleryItems = useMemo<GalleryItem[]>(() => {
    const onSiteCulinaryAndRegion: GalleryItem[] = [
      {
        id: 'dish-chilaquiles',
        src: SITE_IMAGES.dishChilaquiles,
        title:
          locale === 'en'
            ? 'Los Anturios Chilaquiles on our garden table'
            : locale === 'fr'
              ? 'Chilaquiles Los Anturios sur notre table de jardin'
              : 'Chilaquiles Los Anturios en nuestra mesa de jardín',
        sourceLabel: t.gallery.culinaryPhotoTag,
        category: 'culinary',
      },
      {
        id: 'dish-huevos',
        src: SITE_IMAGES.dishHuevos,
        title:
          locale === 'en'
            ? 'Skillet eggs & picaditas on our fern-lined terrace'
            : locale === 'fr'
              ? 'Œufs en cocotte et picaditas sur la terrasse aux fougères'
              : 'Huevos en cazuela y picaditas en la terraza de helechos',
        sourceLabel: t.gallery.culinaryPhotoTag,
        category: 'culinary',
      },
      {
        id: 'dish-parrillada',
        src: SITE_IMAGES.dishParrillada,
        title:
          locale === 'en'
            ? 'Countryside mixed grill in the Los Anturios garden'
            : locale === 'fr'
              ? 'Grande grillade champêtre dans le jardin de Los Anturios'
              : 'Parrillada campestre en el jardín de Los Anturios',
        sourceLabel: t.gallery.culinaryPhotoTag,
        category: 'culinary',
      },
      {
        id: 'dish-cafe-torito',
        src: SITE_IMAGES.dishCafeTorito,
        title:
          locale === 'en'
            ? 'Café de olla, plantain tart, torito & passionfruit by the garden'
            : locale === 'fr'
              ? 'Café de olla, tarte plantain, torito et maracuya au jardin'
              : 'Café de olla, pay de plátano, torito y maracuyá junto al jardín',
        sourceLabel: t.gallery.culinaryPhotoTag,
        category: 'culinary',
      },
      {
        id: 'paragliding-cerro',
        src: SITE_IMAGES.paraglidingCerro,
        title:
          locale === 'en'
            ? 'Paragliding launch · Cerro de las Antenas (Fortín–Coapichapa)'
            : locale === 'fr'
              ? 'Décollage parapente · Cerro de las Antenas (Fortín–Coapichapa)'
              : 'Despegue en parapente · Cerro de las Antenas (Fortín–Coapichapa)',
        sourceLabel: t.gallery.editorialPhotoTag,
        category: 'culinary',
      },
      {
        id: 'region-fortin-coapichapa',
        src: SITE_IMAGES.regionFortinCoapichapa,
        title:
          locale === 'en'
            ? 'Real valley panorama · Fortín, Coapichapa & Ixtaczoquitlán'
            : locale === 'fr'
              ? 'Panorama réel · Vallée de Fortín, Coapichapa et Ixtaczoquitlán'
              : 'Panorama real · Valle de Fortín, Coapichapa e Ixtaczoquitlán',
        sourceLabel: t.gallery.editorialPhotoTag,
        category: 'culinary',
      },
    ];
    return [...realVenuePhotos, ...onSiteCulinaryAndRegion];
  }, [locale, realVenuePhotos, t.gallery]);

  const filteredGalleryItems = useMemo(() => {
    if (galleryFilter === 'all') return allGalleryItems;
    return allGalleryItems.filter((item) => item.category === galleryFilter);
  }, [allGalleryItems, galleryFilter]);

  const selectedCategoryObj =
    t.menu.categories.find((c) => c.id === activeMenuCategory) ||
    t.menu.categories[0];

  const handleRequestFlightPackage = (packageId: string) => {
    setReservationService(
      packageId === 'cielo-y-fogon' ? 'combo' : 'paragliding'
    );
    setReservationPackageId(packageId);
    const el = document.getElementById('reservar');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToReserve = () => {
    setMobileMenuOpen(false);
    const el = document.getElementById('reservar');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#F8FAF8] text-[#17231E]">
      {/* Strict 3-Zone Top Bar Contract (single row, 64px) */}
      <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-sm border-b border-[#11221B]/10">
        <div className="max-w-[1240px] mx-auto px-6 h-16 flex items-center justify-between gap-8">
          <a
            href="#inicio"
            className="font-display text-xl font-semibold tracking-tight text-[#11221B] whitespace-nowrap shrink-0"
          >
            {t.brandName}
          </a>

          <nav
            aria-label="Navegación principal"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#3A4A42]"
          >
            <a
              href="#lugar"
              className="hover:text-[#11221B] transition-colors whitespace-nowrap shrink-0"
            >
              {t.nav.story}
            </a>
            <a
              href="#menu"
              className="hover:text-[#11221B] transition-colors whitespace-nowrap shrink-0"
            >
              {t.nav.menu}
            </a>
            <a
              href="#parapente"
              className="hover:text-[#11221B] transition-colors whitespace-nowrap shrink-0"
            >
              {t.nav.paragliding}
            </a>
            <a
              href="#resenas"
              className="hover:text-[#11221B] transition-colors whitespace-nowrap shrink-0"
            >
              {t.nav.reviews}
            </a>
            <a
              href="#region"
              className="hover:text-[#11221B] transition-colors whitespace-nowrap shrink-0"
            >
              {t.nav.region}
            </a>
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={scrollToReserve}
              className="px-4 py-2 text-xs md:text-sm font-medium bg-[#B8292F] text-white rounded-lg hover:bg-[#941E23] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8292F]"
            >
              {t.nav.reserveCta}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Menú"
              aria-expanded={mobileMenuOpen}
              className="md:hidden p-2 text-[#11221B] rounded-lg hover:bg-[#EEF2EE] transition-colors"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <MenuIcon className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden border-t border-[#11221B]/10 bg-white px-6 py-4">
            <nav className="flex flex-col space-y-2.5 text-sm font-medium text-[#17231E]">
              <a
                href="#lugar"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1"
              >
                {t.nav.story}
              </a>
              <a
                href="#menu"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1"
              >
                {t.nav.menu}
              </a>
              <a
                href="#parapente"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1"
              >
                {t.nav.paragliding}
              </a>
              <a
                href="#resenas"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1"
              >
                {t.nav.reviews}
              </a>
              <a
                href="#region"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1"
              >
                {t.nav.region}
              </a>
            </nav>
          </div>
        )}
      </header>

      {/* Non-sticky Editorial Utility Strip */}
      <div className="w-full bg-[#EEF2EE] border-b border-[#11221B]/10">
        <div className="max-w-[1240px] mx-auto px-6 py-2.5 flex flex-wrap items-center justify-between gap-4 text-xs">
          <div
            className="flex items-center gap-1 p-0.5 bg-white border border-[#11221B]/10 rounded-lg"
            role="group"
            aria-label={t.toolbar.languageLabel}
          >
            <Globe
              className="w-3.5 h-3.5 text-[#4B5C54] ml-2 mr-1"
              aria-hidden="true"
            />
            {LOCALES.map((loc) => (
              <button
                key={loc}
                type="button"
                onClick={() => onLocaleChange(loc)}
                className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  locale === loc
                    ? 'bg-[#11221B] text-white'
                    : 'text-[#4B5C54] hover:text-[#11221B]'
                }`}
              >
                {TRANSLATIONS[loc].localeLabel}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={REAL_PLACE_DATA.googleMapsUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-[#3A4A42] hover:text-[#11221B] font-medium transition-colors whitespace-nowrap shrink-0"
            >
              <MapPin className="w-3.5 h-3.5 text-[#1F4E3D]" aria-hidden="true" />
              <span>{t.toolbar.mapsRouteCta}</span>
              <ExternalLink className="w-3 h-3" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setShowOwnerBrief((prev) => !prev)}
              aria-expanded={showOwnerBrief}
              className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
                showOwnerBrief
                  ? 'bg-[#11221B] text-white border-[#11221B]'
                  : 'bg-white text-[#11221B] border-[#11221B]/15 hover:bg-[#F8FAF8]'
              }`}
            >
              <Briefcase className="w-3.5 h-3.5" aria-hidden="true" />
              <span>
                {showOwnerBrief ? t.toolbar.publicView : t.toolbar.ownerBriefView}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* OPTIONAL OWNER PITCH BRIEF DRAWER */}
      {showOwnerBrief && (
        <section
          aria-label={t.ownerBrief.kicker}
          className="bg-[#11221B] text-white border-b border-white/15 py-14 md:py-16"
        >
          <div className="max-w-[1200px] mx-auto px-6 space-y-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-white/15">
              <div className="max-w-3xl">
                <p className="text-xs font-medium text-white/70">
                  {t.ownerBrief.kicker}
                </p>
                <h2 className="font-display text-2xl md:text-3xl font-semibold tracking-tight mt-2 text-balance">
                  {t.ownerBrief.title}
                </h2>
                <p className="mt-3 text-sm md:text-[15px] leading-relaxed text-white/80">
                  {t.ownerBrief.lead}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowOwnerBrief(false)}
                className="self-start md:self-auto px-4 py-2 text-xs font-medium bg-white text-[#11221B] rounded-lg hover:bg-white/90 transition-colors whitespace-nowrap shrink-0"
              >
                {t.toolbar.publicView}
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {t.ownerBrief.opportunities.map((opp) => (
                <div
                  key={opp.index}
                  className="bg-white/[0.04] border border-white/12 rounded-xl p-6"
                >
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-xs text-white/65 tabular-nums">
                      {opp.index}
                    </span>
                    <h3 className="font-display text-lg font-semibold text-white">
                      {opp.title}
                    </h3>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-white/80 pl-8">
                    {opp.detail}
                  </p>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-6 border-t border-white/15">
              <div className="lg:col-span-7 space-y-3">
                <h3 className="font-display text-lg font-semibold text-white">
                  {t.ownerBrief.checklistTitle}
                </h3>
                <p className="text-xs text-white/70">
                  {t.ownerBrief.checklistLead}
                </p>
                <ul className="space-y-2.5 pt-2 text-sm text-white/85">
                  {t.ownerBrief.pendingItems.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check
                        className="w-4 h-4 text-white/65 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-5 bg-white/[0.05] border border-white/12 rounded-xl p-5 self-start">
                <p className="text-xs font-semibold text-white">
                  {t.ownerBrief.distinctionTitle}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-white/75">
                  {t.ownerBrief.distinctionBody}
                </p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* SECTION 1: AUTHENTIC EDITORIAL COLLAGE HERO (Real Venue + Fortín/Coapichapa + Dishes + Paragliding) */}
      <section id="inicio" className="bg-[#11221B] text-white">
        <div className="max-w-[1240px] mx-auto px-6 py-12 md:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left narrative column */}
            <div className="lg:col-span-5 flex flex-col justify-center">
              <p className="text-xs md:text-sm font-medium text-white/75 tracking-wide">
                {t.hero.kicker}
              </p>

              <h1
                className="font-display font-semibold tracking-tight leading-[1.08] mt-3 text-balance"
                style={{ fontSize: 'clamp(2.25rem, 3.8vw, 3.45rem)' }}
              >
                {t.hero.headline}
              </h1>

              <p className="mt-5 text-[15px] md:text-base leading-relaxed text-white/85 max-w-[54ch]">
                {t.hero.subheadline}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-5">
                <button
                  type="button"
                  onClick={scrollToReserve}
                  className="px-6 py-3 text-sm font-medium bg-[#B8292F] text-white rounded-lg hover:bg-[#941E23] transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <span>{t.hero.primaryCta}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <a
                  href="#menu"
                  className="text-sm font-medium text-white/95 underline underline-offset-4 hover:text-white transition-colors whitespace-nowrap shrink-0"
                >
                  {t.hero.secondaryCta}
                </a>
              </div>
            </div>

            {/* Right Authentic Collage: Real Los Anturios Garden + Dish On-Site + Cerro Paragliding + Fortín/Coapichapa Valley */}
            <div className="lg:col-span-7">
              <div className="grid grid-cols-12 gap-3 h-full">
                {/* Large Lead Tile: Real Los Anturios Garden */}
                <button
                  type="button"
                  onClick={() => setLightboxItem(heroCollageItems[0])}
                  className="group relative col-span-12 sm:col-span-7 aspect-[16/10] sm:aspect-auto sm:min-h-[250px] rounded-xl overflow-hidden border border-white/15 text-left focus-visible:outline-2 focus-visible:outline-white"
                >
                  <ResilientImage
                    src={heroCollageItems[0].src}
                    alt={heroCollageItems[0].title}
                    fallbackTitle={heroCollageItems[0].title}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-200"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#11221B]/80 via-transparent to-transparent flex items-end p-4">
                    <span className="text-xs font-medium text-white">
                      {heroCollageItems[0].title}
                    </span>
                  </div>
                </button>

                {/* Top Right Tile: On-site Chilaquiles at Los Anturios */}
                <button
                  type="button"
                  onClick={() => setLightboxItem(heroCollageItems[2])}
                  className="group relative col-span-6 sm:col-span-5 aspect-[4/3] sm:aspect-auto sm:min-h-[250px] rounded-xl overflow-hidden border border-white/15 text-left focus-visible:outline-2 focus-visible:outline-white"
                >
                  <ResilientImage
                    src={heroCollageItems[2].src}
                    alt={heroCollageItems[2].title}
                    fallbackTitle={heroCollageItems[2].title}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-200"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#11221B]/80 via-transparent to-transparent flex items-end p-3.5">
                    <span className="text-xs font-medium text-white">
                      {heroCollageItems[2].title}
                    </span>
                  </div>
                </button>

                {/* Bottom Left: Authentic Cerro de las Antenas Paragliding Launch */}
                <button
                  type="button"
                  onClick={() => setLightboxItem(heroCollageItems[3])}
                  className="group relative col-span-6 sm:col-span-5 aspect-[4/3] sm:min-h-[195px] rounded-xl overflow-hidden border border-white/15 text-left focus-visible:outline-2 focus-visible:outline-white"
                >
                  <ResilientImage
                    src={heroCollageItems[3].src}
                    alt={heroCollageItems[3].title}
                    fallbackTitle={heroCollageItems[3].title}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-200"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#11221B]/80 via-transparent to-transparent flex items-end p-3.5">
                    <span className="text-xs font-medium text-white">
                      {heroCollageItems[3].title}
                    </span>
                  </div>
                </button>

                {/* Bottom Middle: Real Fortín–Coapichapa–Ixtac Valley Panorama */}
                <button
                  type="button"
                  onClick={() => setLightboxItem(heroCollageItems[1])}
                  className="group relative col-span-6 sm:col-span-4 aspect-[4/3] sm:min-h-[195px] rounded-xl overflow-hidden border border-white/15 text-left focus-visible:outline-2 focus-visible:outline-white"
                >
                  <ResilientImage
                    src={heroCollageItems[1].src}
                    alt={heroCollageItems[1].title}
                    fallbackTitle={heroCollageItems[1].title}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-200"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#11221B]/80 via-transparent to-transparent flex items-end p-3">
                    <span className="text-xs font-medium text-white">
                      {heroCollageItems[1].title}
                    </span>
                  </div>
                </button>

                {/* Bottom Right: On-site Parrillada in Los Anturios Garden */}
                <button
                  type="button"
                  onClick={() => setLightboxItem(heroCollageItems[4])}
                  className="group relative col-span-6 sm:col-span-3 aspect-[4/3] sm:min-h-[195px] rounded-xl overflow-hidden border border-white/15 text-left focus-visible:outline-2 focus-visible:outline-white"
                >
                  <ResilientImage
                    src={heroCollageItems[4].src}
                    alt={heroCollageItems[4].title}
                    fallbackTitle={heroCollageItems[4].title}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-200"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#11221B]/80 via-transparent to-transparent flex items-end p-3">
                    <span className="text-xs font-medium text-white">
                      {heroCollageItems[4].title}
                    </span>
                  </div>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width 4-column verified facts strip cleanly below the hero split */}
        <div className="bg-white text-[#17231E] border-b border-[#11221B]/10">
          <div className="max-w-[1240px] mx-auto px-6">
            <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-[#11221B]/10">
              {t.hero.facts.map((fact) => (
                <div key={fact.label} className="py-5 lg:px-6 first:lg:pl-0">
                  <dt className="text-xs text-[#4B5C54]">{fact.label}</dt>
                  <dd className="mt-1 text-sm md:text-[15px] font-semibold text-[#11221B] tabular-nums">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* SECTION 2: EL LUGAR, AMENIDADES VERIFICADAS Y FOTOS REALES DEL LUGAR */}
      <section id="lugar" className="py-20 md:py-28 bg-[#F8FAF8]">
        <div className="max-w-[1200px] mx-auto px-6 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-medium text-[#4B5C54]">
                {t.story.kicker}
              </p>
              <h2 className="font-display text-3xl md:text-4xl font-semibold text-[#11221B] tracking-tight mt-2 leading-[1.15] text-balance">
                {t.story.title}
              </h2>
            </div>
            <div className="lg:col-span-7 space-y-4 text-[15px] md:text-base leading-relaxed text-[#3A4A42]">
              <p className="font-medium text-[#11221B]">{t.story.lead}</p>
              {t.story.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>

          <div className="pt-10 border-t border-[#11221B]/10">
            <p className="text-xs font-semibold text-[#4B5C54] mb-6">
              {t.story.amenitiesTitle}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {t.story.amenities.map((amenity, idx) => (
                <div
                  key={amenity.label}
                  className="bg-white border border-[#11221B]/10 rounded-xl p-5"
                >
                  <span className="font-mono text-xs text-[#B8292F] tabular-nums">
                    0{idx + 1}.
                  </span>
                  <h3 className="font-display text-base font-semibold text-[#11221B] mt-2">
                    {amenity.label}
                  </h3>
                  <p className="mt-2 text-sm text-[#3A4A42] leading-relaxed">
                    {amenity.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Authentic Real Photographs from the Venue */}
          <div className="pt-10 border-t border-[#11221B]/10 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <h3 className="font-display text-2xl font-semibold text-[#11221B] tracking-tight">
                  {t.story.realPhotosTitle}
                </h3>
                <p className="text-sm text-[#4B5C54] mt-1">
                  {t.story.realPhotosSubtitle}
                </p>
              </div>
              <span className="text-xs text-[#4B5C54] tabular-nums">
                C.P. {REAL_PLACE_DATA.postalCode} · Ixtaczoquitlán, Ver.
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
              <button
                type="button"
                onClick={() => setLightboxItem(realVenuePhotos[0])}
                className="group md:col-span-7 text-left bg-white border border-[#11221B]/10 rounded-xl overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8292F]"
              >
                <div className="aspect-[16/10] overflow-hidden bg-[#11221B]">
                  <ResilientImage
                    src={realVenuePhotos[0].src}
                    alt={realVenuePhotos[0].title}
                    fallbackTitle={realVenuePhotos[0].title}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-200"
                  />
                </div>
                <div className="px-4 py-3 flex items-center justify-between gap-3">
                  <span className="text-sm font-medium text-[#11221B] truncate">
                    {realVenuePhotos[0].title}
                  </span>
                  <span className="text-xs text-[#4B5C54] whitespace-nowrap shrink-0">
                    {realVenuePhotos[0].sourceLabel}
                  </span>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setLightboxItem(realVenuePhotos[1])}
                className="group md:col-span-5 text-left bg-white border border-[#11221B]/10 rounded-xl overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8292F]"
              >
                <div className="aspect-[16/10] md:aspect-auto md:h-[calc(100%-44px)] overflow-hidden bg-[#11221B]">
                  <ResilientImage
                    src={realVenuePhotos[1].src}
                    alt={realVenuePhotos[1].title}
                    fallbackTitle={realVenuePhotos[1].title}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-200"
                  />
                </div>
                <div className="px-4 py-3 flex items-center justify-between gap-3">
                  <span className="text-sm font-medium text-[#11221B] truncate">
                    {realVenuePhotos[1].title}
                  </span>
                  <span className="text-xs text-[#4B5C54] whitespace-nowrap shrink-0">
                    {realVenuePhotos[1].sourceLabel}
                  </span>
                </div>
              </button>

              {realVenuePhotos.slice(2, 5).map((photo) => (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => setLightboxItem(photo)}
                  className="group md:col-span-4 text-left bg-white border border-[#11221B]/10 rounded-xl overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8292F]"
                >
                  <div className="aspect-[4/3] overflow-hidden bg-[#11221B]">
                    <ResilientImage
                      src={photo.src}
                      alt={photo.title}
                      fallbackTitle={photo.title}
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-200"
                    />
                  </div>
                  <div className="px-4 py-3">
                    <p className="text-xs md:text-sm font-medium text-[#11221B] truncate">
                      {photo.title}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: GASTRONOMY (ON-SITE LOS ANTURIOS GARDEN & TERRACE DISH PHOTOS) */}
      <section
        id="menu"
        className="py-20 md:py-28 bg-white border-t border-[#11221B]/10"
      >
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div>
                <p className="text-xs font-medium text-[#4B5C54]">
                  {t.menu.kicker}
                </p>
                <h2 className="font-display text-3xl md:text-4xl font-semibold text-[#11221B] tracking-tight mt-2 leading-[1.15] text-balance">
                  {t.menu.title}
                </h2>
                <p className="mt-4 text-[15px] leading-relaxed text-[#3A4A42]">
                  {t.menu.lead}
                </p>
              </div>

              <button
                type="button"
                onClick={() =>
                  setLightboxItem({
                    id: `cat-feature-1-${selectedCategoryObj.id}`,
                    src: CATEGORY_FEATURE_IMAGES[selectedCategoryObj.id][0],
                    title: `${selectedCategoryObj.label} · ${selectedCategoryObj.items[0]?.name || ''}`,
                    sourceLabel: t.gallery.culinaryPhotoTag,
                    category: 'culinary',
                  })
                }
                className="group block w-full rounded-xl overflow-hidden border border-[#11221B]/10 aspect-[4/3] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8292F]"
              >
                <ResilientImage
                  src={CATEGORY_FEATURE_IMAGES[selectedCategoryObj.id][0]}
                  alt={
                    selectedCategoryObj.items[0]?.name ||
                    selectedCategoryObj.label
                  }
                  fallbackTitle={selectedCategoryObj.label}
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-200"
                />
              </button>

              <button
                type="button"
                onClick={() =>
                  setLightboxItem({
                    id: `cat-feature-2-${selectedCategoryObj.id}`,
                    src: CATEGORY_FEATURE_IMAGES[selectedCategoryObj.id][1],
                    title: `${selectedCategoryObj.label} · ${selectedCategoryObj.items[2]?.name || selectedCategoryObj.items[1]?.name || ''}`,
                    sourceLabel: t.gallery.culinaryPhotoTag,
                    category: 'culinary',
                  })
                }
                className="group block w-full rounded-xl overflow-hidden border border-[#11221B]/10 aspect-[4/3] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8292F]"
              >
                <ResilientImage
                  src={CATEGORY_FEATURE_IMAGES[selectedCategoryObj.id][1]}
                  alt={
                    selectedCategoryObj.items[2]?.name ||
                    selectedCategoryObj.label
                  }
                  fallbackTitle={selectedCategoryObj.label}
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-200"
                />
              </button>

              <p className="text-xs text-[#4B5C54]">{t.menu.photoDisclaimer}</p>
            </div>

            <div className="lg:col-span-7">
              <div
                className="flex flex-wrap items-center gap-1 p-1 bg-[#EEF2EE] rounded-lg"
                role="tablist"
                aria-label={t.menu.title}
              >
                {t.menu.categories.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={activeMenuCategory === cat.id}
                    onClick={() => setActiveMenuCategory(cat.id)}
                    className={`flex-1 min-w-[110px] px-3 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#B8292F] ${
                      activeMenuCategory === cat.id
                        ? 'bg-white text-[#11221B] shadow-xs'
                        : 'text-[#4B5C54] hover:text-[#11221B]'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>

              <div className="mt-8">
                <div className="pb-4 border-b border-[#11221B]/15">
                  <h3 className="font-display text-2xl font-semibold text-[#11221B]">
                    {selectedCategoryObj.label}
                  </h3>
                  <p className="text-xs text-[#4B5C54] mt-1">
                    {selectedCategoryObj.subtitle}
                  </p>
                </div>

                <div className="divide-y divide-[#11221B]/10">
                  {selectedCategoryObj.items.map((item) => {
                    const dishSrc =
                      DISH_IMAGES[item.id] || SITE_IMAGES.dishChilaquiles;
                    return (
                      <div
                        key={item.id}
                        className="py-5 flex flex-col sm:flex-row sm:items-start justify-between gap-4 sm:gap-5"
                      >
                        <div className="flex items-start gap-4 min-w-0">
                          <button
                            type="button"
                            onClick={() =>
                              setLightboxItem({
                                id: `dish-${item.id}`,
                                src: dishSrc,
                                title: item.name,
                                sourceLabel: selectedCategoryObj.label,
                                category: 'culinary',
                              })
                            }
                            aria-label={item.name}
                            className="group w-24 sm:w-28 aspect-[4/3] rounded-lg overflow-hidden border border-[#11221B]/10 shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8292F]"
                          >
                            <ResilientImage
                              src={dishSrc}
                              alt={item.name}
                              fallbackTitle={item.name}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                            />
                          </button>

                          <div className="space-y-1 min-w-0">
                            <div className="flex flex-wrap items-baseline gap-2">
                              <h4 className="font-display text-base md:text-lg font-semibold text-[#11221B]">
                                {item.name}
                              </h4>
                              {item.note && (
                                <span className="text-xs text-[#B8292F] font-medium">
                                  · {item.note}
                                </span>
                              )}
                            </div>
                            <p className="text-sm text-[#3A4A42] leading-relaxed max-w-[50ch]">
                              {item.description}
                            </p>
                          </div>
                        </div>

                        <span className="font-mono text-sm font-medium text-[#11221B] tabular-nums whitespace-nowrap shrink-0 sm:pt-0.5 self-end sm:self-start">
                          ${item.priceMxn.toLocaleString('es-MX')} MXN
                        </span>
                      </div>
                    );
                  })}
                </div>

                <p className="mt-6 pt-4 border-t border-[#11221B]/10 text-xs text-[#4B5C54]">
                  {t.menu.kitchenNote}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: PARAGLIDING EXPERIENCE (REAL CERRO DE LAS ANTENAS / JUANITOFLY & PARAPENTITIS PHOTOS) */}
      <section id="parapente" className="py-20 md:py-28 bg-[#11221B] text-white">
        <div className="max-w-[1200px] mx-auto px-6 space-y-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-between space-y-8">
              <div>
                <p className="text-xs font-medium text-white/75 tracking-wide">
                  {t.paragliding.kicker}
                </p>
                <h2 className="font-display text-3xl md:text-4xl font-semibold tracking-tight mt-2 leading-[1.12] text-balance">
                  {t.paragliding.title}
                </h2>
                <p className="mt-5 text-[15px] md:text-base leading-relaxed text-white/85">
                  {t.paragliding.lead}
                </p>
              </div>

              <dl className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-white/15">
                <div>
                  <dt className="text-xs text-white/65">
                    {t.paragliding.launchSiteLabel}
                  </dt>
                  <dd className="text-sm font-medium text-white mt-1">
                    {t.paragliding.launchSiteValue}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-white/65">
                    {t.paragliding.windowLabel}
                  </dt>
                  <dd className="text-sm font-medium text-white mt-1 tabular-nums">
                    {t.paragliding.windowValue}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-white/65">
                    {t.paragliding.experienceLabel}
                  </dt>
                  <dd className="text-sm font-medium text-white mt-1">
                    {t.paragliding.experienceValue}
                  </dd>
                </div>
              </dl>
            </div>

            {/* Right Real Cerro de las Antenas / JuanitoFly & Parapentitis Visual Mosaic */}
            <div className="lg:col-span-6 grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() =>
                  setLightboxItem({
                    id: 'para-cerro-launch',
                    src: SITE_IMAGES.paraglidingCerro,
                    title:
                      locale === 'en'
                        ? 'Tandem launch · Cerro de las Antenas (Fortín & Coapichapa)'
                        : locale === 'fr'
                          ? 'Décollage biplace · Cerro de las Antenas (Fortín & Coapichapa)'
                          : 'Despegue tándem · Cerro de las Antenas (Fortín y Coapichapa)',
                    sourceLabel: 'JuanitoFly · Parapentitis',
                    category: 'culinary',
                  })
                }
                className="group col-span-2 aspect-[16/9] rounded-xl overflow-hidden border border-white/15 focus-visible:outline-2 focus-visible:outline-white"
              >
                <ResilientImage
                  src={SITE_IMAGES.paraglidingCerro}
                  alt={
                    locale === 'en'
                      ? 'Tandem paragliding launch from Cerro de las Antenas over Fortín and Coapichapa, Veracruz'
                      : locale === 'fr'
                        ? 'Décollage de parapente biplace au Cerro de las Antenas au-dessus de Fortín et Coapichapa, Veracruz'
                        : 'Despegue tándem en parapente desde la loma de Cerro de las Antenas sobre Fortín y Coapichapa, Veracruz'
                  }
                  fallbackTitle="Cerro de las Antenas"
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-200"
                />
              </button>

              <button
                type="button"
                onClick={() => setLightboxItem(realVenuePhotos[5])}
                className="group relative aspect-[4/3] rounded-xl overflow-hidden border border-white/15 text-left focus-visible:outline-2 focus-visible:outline-white"
              >
                <ResilientImage
                  src={SITE_IMAGES.realParapenteJuan}
                  alt={realVenuePhotos[5].title}
                  fallbackTitle={realVenuePhotos[5].title}
                  className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-200"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#11221B]/80 via-transparent to-transparent flex items-end p-3">
                  <span className="text-[11px] font-medium text-white">
                    {locale === 'en'
                      ? 'Real photo · Tandem team on the ridge'
                      : locale === 'fr'
                        ? 'Photo réelle · Équipe biplace au sommet'
                        : 'Foto real · Equipo tándem en el cerro'}
                  </span>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setLightboxItem(realVenuePhotos[6])}
                className="group relative aspect-[4/3] rounded-xl overflow-hidden border border-white/15 text-left focus-visible:outline-2 focus-visible:outline-white"
              >
                <ResilientImage
                  src={SITE_IMAGES.realCumpleCerro}
                  alt={realVenuePhotos[6].title}
                  fallbackTitle={realVenuePhotos[6].title}
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-200"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#11221B]/80 via-transparent to-transparent flex items-end p-3">
                  <span className="text-[11px] font-medium text-white">
                    {locale === 'en'
                      ? 'Real photo · Celebration at launch'
                      : locale === 'fr'
                        ? 'Photo réelle · Fête au décollage'
                        : 'Foto real · Festejo en el despegue'}
                  </span>
                </div>
              </button>
            </div>
          </div>

          <div className="pt-10 border-t border-white/15 space-y-6">
            <div className="flex items-center gap-2 text-sm font-medium text-white/90">
              <Wind className="w-4 h-4 text-white/75" aria-hidden="true" />
              <h3>{t.paragliding.packagesTitle}</h3>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {t.paragliding.packages.map((pkg) => (
                <article
                  key={pkg.id}
                  className="bg-white/[0.05] border border-white/15 rounded-xl p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-baseline justify-between gap-4">
                      <span className="font-mono text-xs text-white/70 tabular-nums">
                        {pkg.index}
                      </span>
                      <span className="font-mono text-sm font-medium text-white tabular-nums">
                        ${pkg.priceMxn.toLocaleString('es-MX')} MXN
                      </span>
                    </div>

                    <h4 className="font-display text-xl font-semibold text-white mt-3">
                      {pkg.title}
                    </h4>
                    <p className="text-xs text-white/70 mt-1">{pkg.duration}</p>

                    <p className="mt-4 text-sm leading-relaxed text-white/85">
                      {pkg.summary}
                    </p>

                    <ul className="mt-5 pt-4 border-t border-white/10 space-y-2 text-xs text-white/80">
                      {pkg.includes.map((inc) => (
                        <li key={inc}>· {inc}</li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleRequestFlightPackage(pkg.id)}
                    className="mt-6 w-full py-2.5 px-4 text-xs font-medium bg-[#B8292F] text-white rounded-lg hover:bg-[#941E23] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    {t.paragliding.selectPackageCta}
                  </button>
                </article>
              ))}
            </div>

            <p className="text-xs text-white/65 max-w-3xl">
              {t.paragliding.safetyNote}
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 5: VERIFIED GOOGLE MAPS REVIEWS */}
      <section
        id="resenas"
        className="py-20 md:py-24 bg-white border-b border-[#11221B]/10"
      >
        <div className="max-w-[1200px] mx-auto px-6 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7">
              <p className="text-xs font-medium text-[#4B5C54]">
                {t.reviews.kicker}
              </p>
              <h2 className="font-display text-3xl md:text-4xl font-semibold text-[#11221B] tracking-tight mt-2 leading-[1.15] text-balance">
                {t.reviews.title}
              </h2>
            </div>
            <div className="lg:col-span-5 space-y-2">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#11221B] tabular-nums">
                <Star
                  className="w-4 h-4 fill-[#B8292F] text-[#B8292F]"
                  aria-hidden="true"
                />
                <span>{t.reviews.ratingSummary}</span>
              </div>
              <p className="text-sm text-[#3A4A42] leading-relaxed">
                {t.reviews.lead}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {t.reviews.items.map((review) => (
              <blockquote
                key={review.id}
                className="bg-[#F8FAF8] border border-[#11221B]/10 rounded-xl p-6 flex flex-col justify-between space-y-5"
              >
                <p className="text-[15px] leading-relaxed text-[#17231E]">
                  “{review.quote}”
                </p>
                <footer className="pt-4 border-t border-[#11221B]/10 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div>
                    <span className="font-semibold text-[#11221B]">
                      {review.author}
                    </span>
                    <span className="text-[#4B5C54] mx-1.5" aria-hidden="true">
                      ·
                    </span>
                    <span className="text-[#4B5C54]">{review.context}</span>
                  </div>
                  <span className="font-mono font-medium text-[#B8292F] tabular-nums">
                    {review.rating}
                  </span>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6: REAL FORTÍN, COAPICHAPA & IXTACZOQUITLÁN ENVIRONMENT */}
      <section id="region" className="py-20 md:py-28 bg-[#F8FAF8]">
        <div className="max-w-[1200px] mx-auto px-6 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7">
              <p className="text-xs font-medium text-[#4B5C54]">
                {t.region.kicker}
              </p>
              <h2 className="font-display text-3xl md:text-4xl font-semibold text-[#11221B] tracking-tight mt-2 leading-[1.15] text-balance">
                {t.region.title}
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-[15px] leading-relaxed text-[#3A4A42]">
                {t.region.lead}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() =>
              setLightboxItem({
                id: 'region-panorama',
                src: SITE_IMAGES.regionFortinCoapichapa,
                title:
                  locale === 'en'
                    ? 'Valley of Fortín de las Flores, Coapichapa & Ixtaczoquitlán from Cerro de las Antenas'
                    : locale === 'fr'
                      ? 'Vallée de Fortín de las Flores, Coapichapa et Ixtaczoquitlán depuis le Cerro de las Antenas'
                      : 'Valle de Fortín de las Flores, Coapichapa e Ixtaczoquitlán desde Cerro de las Antenas',
                sourceLabel: t.gallery.editorialPhotoTag,
                category: 'culinary',
              })
            }
            className="group block w-full rounded-xl overflow-hidden border border-[#11221B]/10 aspect-[16/9] md:aspect-[21/9] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8292F]"
          >
            <ResilientImage
              src={SITE_IMAGES.regionFortinCoapichapa}
              alt={
                locale === 'en'
                  ? 'Panoramic view of Fortín de las Flores, Coapichapa, and Ixtaczoquitlán valley from Cerro de las Antenas'
                  : locale === 'fr'
                    ? 'Vue panoramique de la vallée de Fortín de las Flores, Coapichapa et Ixtaczoquitlán depuis le Cerro de las Antenas'
                    : 'Vista panorámica real del valle de Fortín de las Flores, Coapichapa e Ixtaczoquitlán desde el Cerro de las Antenas'
              }
              fallbackTitle="Fortín, Coapichapa & Ixtaczoquitlán"
              className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-200"
            />
          </button>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {t.region.spots.map((spot) => (
              <article
                key={spot.id}
                className="bg-white border border-[#11221B]/10 rounded-xl p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#4B5C54]">
                  <span className="font-mono text-[#B8292F] tabular-nums">
                    {spot.index}
                  </span>
                  <div className="flex items-center gap-2">
                    <span>{spot.elevationOrTag}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums font-medium text-[#11221B]">
                      {spot.distance}
                    </span>
                  </div>
                </div>
                <h3 className="font-display text-xl font-semibold text-[#11221B] mt-3">
                  {spot.name}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#3A4A42]">
                  {spot.description}
                </p>
              </article>
            ))}
          </div>

          <div className="bg-white border border-[#11221B]/10 rounded-xl p-6 md:p-8 flex flex-col md:flex-row md:items-center gap-6">
            <div className="w-10 h-10 rounded-lg bg-[#EEF2EE] text-[#1F4E3D] flex items-center justify-center shrink-0">
              <Compass className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <h3 className="font-display text-lg font-semibold text-[#11221B]">
                {t.region.routeHighlightTitle}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#3A4A42]">
                {t.region.routeHighlightBody}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7: FILTERABLE GALLERY */}
      <section
        id="galeria"
        className="py-20 md:py-24 bg-[#EEF2EE] border-t border-[#11221B]/10"
      >
        <div className="max-w-[1200px] mx-auto px-6 space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-xs font-medium text-[#4B5C54]">
                {t.gallery.kicker}
              </p>
              <h2 className="font-display text-3xl md:text-4xl font-semibold text-[#11221B] tracking-tight mt-2 text-balance">
                {t.gallery.title}
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-[#3A4A42]">
                {t.gallery.lead}
              </p>
            </div>

            <div
              className="flex items-center gap-1 p-1 bg-white border border-[#11221B]/10 rounded-lg self-start lg:self-auto"
              role="group"
              aria-label={t.gallery.title}
            >
              {(
                [
                  ['all', t.gallery.filterAll],
                  ['real', t.gallery.filterReal],
                  ['culinary', t.gallery.filterCulinary],
                ] as const
              ).map(([filterKey, label]) => (
                <button
                  key={filterKey}
                  type="button"
                  onClick={() => setGalleryFilter(filterKey)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    galleryFilter === filterKey
                      ? 'bg-[#11221B] text-white'
                      : 'text-[#4B5C54] hover:text-[#11221B]'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredGalleryItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxItem(item)}
                className="group text-left bg-white border border-[#11221B]/10 rounded-xl overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8292F]"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#11221B]">
                  <ResilientImage
                    src={item.src}
                    alt={item.title}
                    fallbackTitle={item.title}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-200"
                  />
                </div>
                <div className="px-4 py-3 flex items-center justify-between gap-3">
                  <span className="text-sm font-medium text-[#11221B] truncate">
                    {item.title}
                  </span>
                  <span className="text-xs text-[#4B5C54] whitespace-nowrap shrink-0">
                    {item.sourceLabel}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 8: RESERVATIONS & VERIFIED LOCATION */}
      <ReservationSection
        locale={locale}
        selectedService={reservationService}
        selectedFlightPackageId={reservationPackageId}
      />

      {/* QUIET EDITORIAL FOOTER */}
      <footer className="bg-[#11221B] text-white/85 border-t border-white/10">
        <div className="max-w-[1200px] mx-auto px-6 py-14">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/10">
            <div className="md:col-span-5 space-y-3">
              <p className="font-display text-2xl font-semibold text-white">
                {t.brandName}
              </p>
              <p className="text-sm leading-relaxed text-white/75 max-w-sm">
                {t.footer.tagline}
              </p>
              <p className="text-xs text-white/60">{t.footer.regionLine}</p>
            </div>

            <div className="md:col-span-4 space-y-2.5 text-sm">
              <a
                href="#lugar"
                className="block text-white/80 hover:text-white transition-colors"
              >
                {t.nav.story}
              </a>
              <a
                href="#menu"
                className="block text-white/80 hover:text-white transition-colors"
              >
                {t.nav.menu}
              </a>
              <a
                href="#parapente"
                className="block text-white/80 hover:text-white transition-colors"
              >
                {t.nav.paragliding}
              </a>
              <a
                href="#resenas"
                className="block text-white/80 hover:text-white transition-colors"
              >
                {t.nav.reviews}
              </a>
              <a
                href="#region"
                className="block text-white/80 hover:text-white transition-colors"
              >
                {t.nav.region}
              </a>
              <a
                href="#reservar"
                className="block text-white/80 hover:text-white transition-colors"
              >
                {t.nav.reserveCta}
              </a>
            </div>

            <div className="md:col-span-3 space-y-3">
              <p className="text-xs font-medium text-white/60">
                {t.toolbar.languageLabel}
              </p>
              <div className="flex flex-wrap gap-2">
                {LOCALES.map((loc) => (
                  <button
                    key={loc}
                    type="button"
                    onClick={() => onLocaleChange(loc)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 ${
                      locale === loc
                        ? 'bg-white text-[#11221B] border-white'
                        : 'border-white/20 text-white/80 hover:text-white hover:border-white/40'
                    }`}
                  >
                    {TRANSLATIONS[loc].localeLabel}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-white/55">
            <span>{t.footer.copyright}</span>
            <span className="font-mono tabular-nums">
              {REAL_PLACE_DATA.coordinates}
            </span>
          </div>
        </div>
      </footer>

      {/* LIGHTBOX MODAL */}
      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title}
          className="fixed inset-0 z-50 bg-[#11221B]/90 backdrop-blur-xs flex items-center justify-center p-4 md:p-8"
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="max-w-4xl w-full bg-white rounded-xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#11221B]/10">
              <div className="min-w-0">
                <p className="text-sm font-semibold text-[#11221B] truncate">
                  {lightboxItem.title}
                </p>
                <p className="text-xs text-[#4B5C54]">
                  {lightboxItem.sourceLabel}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label={t.gallery.closeLightbox}
                className="p-2 text-[#4B5C54] hover:text-[#11221B] rounded-lg hover:bg-[#EEF2EE] transition-colors"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
            <div className="bg-[#11221B] max-h-[75vh] flex items-center justify-center">
              <ResilientImage
                src={lightboxItem.src}
                alt={lightboxItem.title}
                fallbackTitle={lightboxItem.title}
                className="max-h-[75vh] w-full object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
