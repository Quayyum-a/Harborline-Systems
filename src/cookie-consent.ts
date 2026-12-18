type ConsentWindow = Window & {
  gtag?: (...args: unknown[]) => void;
  clarity?: (...args: unknown[]) => void;
  loadHarborlineGtm?: () => void;
  loadHarborlineClarity?: () => void;
};

const COOKIE_NAME = 'harborline_consent';
const COOKIE_MAX_AGE = 60 * 60 * 24 * 180;
const consentWindow = window as ConsentWindow;

function readPreference(): boolean | null {
  const entry = document.cookie.split(';').map((cookie) => cookie.trim())
    .find((cookie) => cookie.startsWith(`${COOKIE_NAME}=`));
  const value = entry?.slice(COOKIE_NAME.length + 1);
  if (value === 'v1.analytics') return true;
  if (value === 'v1.essential') return false;
  return null;
}

function updateGoogleConsent(analytics: boolean): void {
  consentWindow.gtag?.('consent', 'update', {
    analytics_storage: analytics ? 'granted' : 'denied',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
  });
  if (analytics) consentWindow.loadHarborlineGtm?.();
}

function updateMicrosoftClarityConsent(analytics: boolean): void {
  if (analytics) {
    consentWindow.loadHarborlineClarity?.();
    return;
  }
  consentWindow.clarity?.('consentv2', {
    ad_Storage: 'denied',
    analytics_Storage: 'denied',
  });
}

export function initCookieConsent(): void {
  const card = document.querySelector<HTMLElement>('[data-cookie-consent]');
  const intro = card?.querySelector<HTMLElement>('[data-consent-intro]');
  const preferences = card?.querySelector<HTMLElement>('[data-consent-preferences]');
  const preferencesTitle = card?.querySelector<HTMLElement>('[data-consent-preferences-title]');
  const analyticsToggle = card?.querySelector<HTMLInputElement>('[data-cookie-analytics]');
  const settingsButtons = [...document.querySelectorAll<HTMLButtonElement>('[data-cookie-settings]')];
  const customizeButton = card?.querySelector<HTMLButtonElement>('[data-cookie-customize]');
  const cancelButton = card?.querySelector<HTMLButtonElement>('[data-cookie-cancel]');
  if (!card || !intro || !preferences || !analyticsToggle) return;

  const saved = readPreference();
  analyticsToggle.checked = saved === true;
  card.hidden = saved !== null;
  settingsButtons.forEach((button) => button.setAttribute('aria-expanded', String(saved === null)));

  const openPreferences = () => {
    card.hidden = false;
    intro.hidden = true;
    preferences.hidden = false;
    analyticsToggle.checked = readPreference() === true;
    settingsButtons.forEach((button) => button.setAttribute('aria-expanded', 'true'));
    window.requestAnimationFrame(() => preferencesTitle?.focus({ preventScroll: true }));
  };

  const showIntro = () => {
    preferences.hidden = true;
    intro.hidden = false;
    window.requestAnimationFrame(() => customizeButton?.focus({ preventScroll: true }));
  };

  const closeCard = () => {
    card.hidden = true;
    settingsButtons.forEach((button) => button.setAttribute('aria-expanded', 'false'));
    const active = document.activeElement;
    if (active instanceof HTMLElement && card.contains(active)) active.blur();
  };

  const save = (analytics: boolean) => {
    const secure = window.location.protocol === 'https:' ? '; Secure' : '';
    document.cookie = `${COOKIE_NAME}=${analytics ? 'v1.analytics' : 'v1.essential'}; Max-Age=${COOKIE_MAX_AGE}; Path=/; SameSite=Lax${secure}`;
    updateGoogleConsent(analytics);
    updateMicrosoftClarityConsent(analytics);
    closeCard();
  };

  card.querySelector<HTMLButtonElement>('[data-cookie-accept]')?.addEventListener('click', () => save(true));
  card.querySelector<HTMLButtonElement>('[data-cookie-reject]')?.addEventListener('click', () => save(false));
  card.querySelector<HTMLButtonElement>('[data-cookie-save]')?.addEventListener('click', () => save(analyticsToggle.checked));
  customizeButton?.addEventListener('click', openPreferences);
  cancelButton?.addEventListener('click', showIntro);
  settingsButtons.forEach((button) => button.addEventListener('click', openPreferences));
  preferences.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') showIntro();
  });
}
