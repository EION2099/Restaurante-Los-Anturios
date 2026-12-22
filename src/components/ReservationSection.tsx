import { FormEvent, useEffect, useState } from 'react';
import { Locale, REAL_PLACE_DATA, TRANSLATIONS } from '../i18n/translations';
import { Calendar, Check, Clock, Copy, ExternalLink, MapPin } from 'lucide-react';

export type ReservationServiceType = 'table' | 'paragliding' | 'combo' | 'event';

interface ReservationSectionProps {
  locale: Locale;
  selectedService?: ReservationServiceType;
  selectedFlightPackageId?: string;
}

interface ConfirmedBooking {
  reference: string;
  service: ReservationServiceType;
  name: string;
  phone: string;
  email: string;
  date: string;
  time: string;
  guests: string;
  packageTitle: string;
  notes: string;
}

function getDefaultDateString(): string {
  const d = new Date();
  d.setDate(d.getDate() + 2);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function ReservationSection({
  locale,
  selectedService,
  selectedFlightPackageId,
}: ReservationSectionProps) {
  const t = TRANSLATIONS[locale].reservation;
  const flightPackages = TRANSLATIONS[locale].paragliding.packages;

  const [service, setService] = useState<ReservationServiceType>(
    selectedService || 'combo'
  );
  const [flightPackageId, setFlightPackageId] = useState<string>(
    selectedFlightPackageId || flightPackages[1].id
  );
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [date, setDate] = useState(getDefaultDateString);
  const [time, setTime] = useState('10:00');
  const [guests, setGuests] = useState('2');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [confirmed, setConfirmed] = useState<ConfirmedBooking | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (selectedService) {
      setService(selectedService);
      setConfirmed(null);
    }
  }, [selectedService]);

  useEffect(() => {
    if (selectedFlightPackageId) {
      setFlightPackageId(selectedFlightPackageId);
      setConfirmed(null);
    }
  }, [selectedFlightPackageId]);

  const showFlightSelector = service === 'paragliding' || service === 'combo';

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();
    const trimmedEmail = email.trim();
    const hasValidPhone = trimmedPhone.replace(/\D/g, '').length >= 7;
    const hasValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail);

    if (!trimmedName || !date || (!hasValidPhone && !hasValidEmail)) {
      setError(t.validationError);
      return;
    }

    const chosenPackage = flightPackages.find((p) => p.id === flightPackageId);
    const randomCode = Math.floor(1000 + Math.random() * 9000);
    const reference = `ANT-${date.replace(/-/g, '').slice(4)}-${randomCode}`;

    setConfirmed({
      reference,
      service,
      name: trimmedName,
      phone: trimmedPhone,
      email: trimmedEmail,
      date,
      time,
      guests,
      packageTitle: showFlightSelector && chosenPackage ? chosenPackage.title : '',
      notes: notes.trim(),
    });
    setCopied(false);
  };

  const buildWhatsappSummary = (booking: ConfirmedBooking): string => {
    const serviceName = t.services[booking.service];
    const lines = [
      `Hola Los Anturios (Ixtaczoquitlán / Entrada al Cerro de las Antenas), deseo confirmar esta solicitud (${booking.reference}):`,
      `• Servicio: ${serviceName}`,
      booking.packageTitle ? `• Paquete: ${booking.packageTitle}` : '',
      `• Nombre: ${booking.name}`,
      `• Fecha y hora: ${booking.date} · ${booking.time}`,
      `• Personas: ${booking.guests}`,
      booking.phone ? `• Teléfono: ${booking.phone}` : '',
      booking.email ? `• Correo: ${booking.email}` : '',
      booking.notes ? `• Notas: ${booking.notes}` : '',
    ].filter(Boolean);
    return lines.join('\n');
  };

  const handleCopy = async () => {
    if (!confirmed) return;
    try {
      await navigator.clipboard.writeText(buildWhatsappSummary(confirmed));
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch {
      setCopied(false);
    }
  };

  const serviceOptions: ReservationServiceType[] = [
    'table',
    'paragliding',
    'combo',
    'event',
  ];

  return (
    <section
      id="reservar"
      className="py-20 md:py-28 bg-white border-t border-[#11221B]/10"
    >
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left verified details column */}
          <div className="lg:col-span-5 space-y-7">
            <div>
              <p className="text-xs font-medium text-[#4B5C54]">{t.kicker}</p>
              <h2 className="font-display text-3xl md:text-4xl font-semibold text-[#11221B] tracking-tight mt-2 leading-[1.15] text-balance">
                {t.title}
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-[#3A4A42]">
                {t.lead}
              </p>
            </div>

            <div className="pt-6 border-t border-[#11221B]/10 space-y-3">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#11221B]">
                <Clock className="w-4 h-4 text-[#1F4E3D]" aria-hidden="true" />
                <span>{t.hoursTitle}</span>
              </div>
              <ul className="space-y-1.5 text-sm text-[#3A4A42] tabular-nums">
                {t.hoursLines.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </div>

            <div className="pt-6 border-t border-[#11221B]/10 space-y-3">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#11221B]">
                <MapPin className="w-4 h-4 text-[#1F4E3D]" aria-hidden="true" />
                <span>{t.locationTitle}</span>
              </div>
              <ul className="space-y-2 text-sm text-[#3A4A42]">
                {t.locationLines.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>

              <div className="pt-3 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-xs text-[#4B5C54]">{t.coordinatesLabel}</p>
                  <p className="font-mono text-xs font-medium text-[#11221B] tabular-nums mt-0.5">
                    {REAL_PLACE_DATA.coordinates}
                  </p>
                </div>
                <a
                  href={REAL_PLACE_DATA.googleMapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#11221B] bg-[#EEF2EE] rounded-lg hover:bg-[#E1E8E1] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>{t.openMapsCta}</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>

              <p className="pt-2 text-xs text-[#4B5C54]">
                {t.accessibilityNote}
              </p>
            </div>
          </div>

          {/* Right interactive form column */}
          <div className="lg:col-span-7">
            <div className="bg-[#F8FAF8] border border-[#11221B]/10 rounded-xl p-6 md:p-8">
              {confirmed ? (
                <div className="space-y-6">
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-lg bg-[#1F4E3D] text-white flex items-center justify-center shrink-0">
                      <Check className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-display text-2xl font-semibold text-[#11221B]">
                        {t.confirmedTitle}
                      </h3>
                      <p className="text-sm text-[#3A4A42] mt-1">
                        {t.confirmedSubtitle}
                      </p>
                    </div>
                  </div>

                  <div className="bg-white border border-[#11221B]/10 rounded-lg p-5 space-y-3 text-sm">
                    <div className="flex items-center justify-between pb-3 border-b border-[#11221B]/10">
                      <span className="text-xs text-[#4B5C54]">
                        {t.referenceLabel}
                      </span>
                      <span className="font-mono text-sm font-medium text-[#11221B] tabular-nums">
                        {confirmed.reference}
                      </span>
                    </div>
                    <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                      <div>
                        <dt className="text-xs text-[#4B5C54]">{t.serviceLabel}</dt>
                        <dd className="font-medium text-[#11221B] mt-0.5">
                          {t.services[confirmed.service]}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-[#4B5C54]">{t.nameLabel}</dt>
                        <dd className="font-medium text-[#11221B] mt-0.5">
                          {confirmed.name}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-[#4B5C54]">
                          {t.dateLabel} · {t.timeLabel}
                        </dt>
                        <dd className="font-medium text-[#11221B] mt-0.5 tabular-nums">
                          {confirmed.date} · {confirmed.time}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-[#4B5C54]">{t.guestsLabel}</dt>
                        <dd className="font-medium text-[#11221B] mt-0.5 tabular-nums">
                          {confirmed.guests}
                        </dd>
                      </div>
                      {confirmed.packageTitle && (
                        <div className="sm:col-span-2">
                          <dt className="text-xs text-[#4B5C54]">{t.packageLabel}</dt>
                          <dd className="font-medium text-[#11221B] mt-0.5">
                            {confirmed.packageTitle}
                          </dd>
                        </div>
                      )}
                    </dl>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="px-5 py-2.5 text-sm font-medium bg-[#B8292F] text-white rounded-lg hover:bg-[#941E23] transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0"
                    >
                      {copied ? (
                        <>
                          <Check className="w-4 h-4" aria-hidden="true" />
                          <span>{t.copiedWhatsapp}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" aria-hidden="true" />
                          <span>{t.copyWhatsapp}</span>
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmed(null)}
                      className="px-4 py-2.5 text-sm font-medium text-[#11221B] bg-white border border-[#11221B]/15 rounded-lg hover:bg-[#EEF2EE] transition-colors whitespace-nowrap shrink-0"
                    >
                      {t.newRequest}
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div>
                    <label className="block text-xs font-semibold text-[#11221B] mb-2.5">
                      {t.serviceLabel}
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-1 bg-[#EEF2EE] rounded-lg">
                      {serviceOptions.map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setService(opt)}
                          className={`px-3 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap truncate focus-visible:outline-2 focus-visible:outline-[#B8292F] ${
                            service === opt
                              ? 'bg-white text-[#11221B] shadow-xs'
                              : 'text-[#4B5C54] hover:text-[#11221B]'
                          }`}
                        >
                          {t.services[opt]}
                        </button>
                      ))}
                    </div>
                  </div>

                  {showFlightSelector && (
                    <div>
                      <label
                        htmlFor="flight-package"
                        className="block text-xs font-semibold text-[#11221B] mb-1.5"
                      >
                        {t.packageLabel}
                      </label>
                      <select
                        id="flight-package"
                        value={flightPackageId}
                        onChange={(e) => setFlightPackageId(e.target.value)}
                        className="w-full h-11 px-3.5 text-sm bg-white border border-[#11221B]/15 rounded-lg text-[#17231E] focus-visible:outline-2 focus-visible:outline-[#B8292F]"
                      >
                        {flightPackages.map((pkg) => (
                          <option key={pkg.id} value={pkg.id}>
                            {pkg.title} — ${pkg.priceMxn.toLocaleString('es-MX')} MXN
                          </option>
                        ))}
                      </select>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label
                        htmlFor="res-date"
                        className="block text-xs font-semibold text-[#11221B] mb-1.5"
                      >
                        {t.dateLabel}
                      </label>
                      <input
                        id="res-date"
                        type="date"
                        required
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="w-full h-11 px-3.5 text-sm bg-white border border-[#11221B]/15 rounded-lg text-[#17231E] tabular-nums focus-visible:outline-2 focus-visible:outline-[#B8292F]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="res-time"
                        className="block text-xs font-semibold text-[#11221B] mb-1.5"
                      >
                        {t.timeLabel}
                      </label>
                      <select
                        id="res-time"
                        value={time}
                        onChange={(e) => setTime(e.target.value)}
                        className="w-full h-11 px-3.5 text-sm bg-white border border-[#11221B]/15 rounded-lg text-[#17231E] tabular-nums focus-visible:outline-2 focus-visible:outline-[#B8292F]"
                      >
                        <option value="09:00">09:00</option>
                        <option value="10:00">10:00</option>
                        <option value="11:30">11:30</option>
                        <option value="13:00">13:00</option>
                        <option value="14:30">14:30</option>
                        <option value="16:00">16:00</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="res-guests"
                        className="block text-xs font-semibold text-[#11221B] mb-1.5"
                      >
                        {t.guestsLabel}
                      </label>
                      <select
                        id="res-guests"
                        value={guests}
                        onChange={(e) => setGuests(e.target.value)}
                        className="w-full h-11 px-3.5 text-sm bg-white border border-[#11221B]/15 rounded-lg text-[#17231E] tabular-nums focus-visible:outline-2 focus-visible:outline-[#B8292F]"
                      >
                        {['1', '2', '3', '4', '5', '6', '8', '10+'].map((n) => (
                          <option key={n} value={n}>
                            {n}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="res-name"
                        className="block text-xs font-semibold text-[#11221B] mb-1.5"
                      >
                        {t.nameLabel}
                      </label>
                      <input
                        id="res-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={t.namePlaceholder}
                        className="w-full h-11 px-3.5 text-sm bg-white border border-[#11221B]/15 rounded-lg text-[#17231E] placeholder:text-[#6B7A72] focus-visible:outline-2 focus-visible:outline-[#B8292F]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="res-phone"
                        className="block text-xs font-semibold text-[#11221B] mb-1.5"
                      >
                        {t.phoneLabel}
                      </label>
                      <input
                        id="res-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder={t.phonePlaceholder}
                        className="w-full h-11 px-3.5 text-sm bg-white border border-[#11221B]/15 rounded-lg text-[#17231E] placeholder:text-[#6B7A72] tabular-nums focus-visible:outline-2 focus-visible:outline-[#B8292F]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="res-email"
                        className="block text-xs font-semibold text-[#11221B] mb-1.5"
                      >
                        {t.emailLabel}
                      </label>
                      <input
                        id="res-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder={t.emailPlaceholder}
                        className="w-full h-11 px-3.5 text-sm bg-white border border-[#11221B]/15 rounded-lg text-[#17231E] placeholder:text-[#6B7A72] focus-visible:outline-2 focus-visible:outline-[#B8292F]"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="res-notes"
                      className="block text-xs font-semibold text-[#11221B] mb-1.5"
                    >
                      {t.notesLabel}
                    </label>
                    <textarea
                      id="res-notes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder={t.notesPlaceholder}
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#11221B]/15 rounded-lg text-[#17231E] placeholder:text-[#6B7A72] focus-visible:outline-2 focus-visible:outline-[#B8292F]"
                    />
                  </div>

                  {error && (
                    <p
                      role="alert"
                      className="text-sm text-[#941E23] bg-[#B8292F]/8 border border-[#B8292F]/20 rounded-md px-3.5 py-2.5"
                    >
                      {error}
                    </p>
                  )}

                  <div className="pt-1 flex items-center justify-between gap-4">
                    <button
                      type="submit"
                      className="px-6 py-3 text-sm font-medium bg-[#B8292F] text-white rounded-lg hover:bg-[#941E23] transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8292F]"
                    >
                      <Calendar className="w-4 h-4" aria-hidden="true" />
                      <span>{t.submitCta}</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
