import { useEffect, useState } from 'react';
import { Locale } from './i18n/translations';
import { ProposalWebsite } from './components/ProposalWebsite';

const LOCALE_STORAGE_KEY = 'los_anturios_locale';

function getInitialLocale(): Locale {
  try {
    const saved = window.localStorage.getItem(LOCALE_STORAGE_KEY);
    if (saved === 'es-419' || saved === 'en' || saved === 'fr') {
      return saved;
    }
  } catch {
    // ignore storage errors
  }
  return 'es-419';
}

export default function App() {
  const [locale, setLocale] = useState<Locale>(getInitialLocale);

  const handleLocaleChange = (nextLocale: Locale) => {
    setLocale(nextLocale);
    document.documentElement.lang = nextLocale;
    try {
      window.localStorage.setItem(LOCALE_STORAGE_KEY, nextLocale);
    } catch {
      // ignore storage errors
    }
  };

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  return (
    <ProposalWebsite locale={locale} onLocaleChange={handleLocaleChange} />
  );
}
