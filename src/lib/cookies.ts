// Cookie utility functions

export const setCookie = (name: string, value: string, days: number) => {
  const date = new Date();
  date.setTime(date.getTime() + days * 24 * 60 * 60 * 1000);
  const expires = `expires=${date.toUTCString()}`;
  document.cookie = `${name}=${value};${expires};path=/;SameSite=Lax`;
};

export const getCookie = (name: string): string | null => {
  const nameEQ = `${name}=`;
  const cookies = document.cookie.split(";");

  for (let i = 0; i < cookies.length; i++) {
    let cookie = cookies[i];
    while (cookie.charAt(0) === " ") {
      cookie = cookie.substring(1, cookie.length);
    }
    if (cookie.indexOf(nameEQ) === 0) {
      return cookie.substring(nameEQ.length, cookie.length);
    }
  }
  return null;
};

export const deleteCookie = (name: string) => {
  document.cookie = `${name}=;expires=Thu, 01 Jan 1970 00:00:00 UTC;path=/;`;
};

// Cookie consent specific functions
export const COOKIE_CONSENT_NAME = "cookieConsent";
export const COOKIE_CONSENT_DURATION_DAYS = 180; // 6 months

export const setConsentCookie = (value: "accepted" | "rejected") => {
  setCookie(COOKIE_CONSENT_NAME, value, COOKIE_CONSENT_DURATION_DAYS);
};

export const getConsentCookie = (): "accepted" | "rejected" | null => {
  const consent = getCookie(COOKIE_CONSENT_NAME);
  if (consent === "accepted" || consent === "rejected") {
    return consent;
  }
  return null;
};

export const hasConsent = (): boolean => {
  return getConsentCookie() === "accepted";
};
