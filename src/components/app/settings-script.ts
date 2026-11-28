import { LOCALE_COOKIE, LOCALES } from "@/lib/i18n/locales";

import { SETTINGS_KEY_NAME } from "./settings-key";

/**
 * Applies saved reading settings before the first paint (no flash), and
 * marks the page's language (the saved choice, else the phone's language
 * when Lanzo speaks it) for screen readers.
 */
export const SETTINGS_SCRIPT = `try{var s=JSON.parse(localStorage.getItem(${JSON.stringify(SETTINGS_KEY_NAME)})||"{}"),d=document.documentElement.dataset;d.theme=s.theme||"system";d.text=s.text||"normal";d.font=s.font||"default";d.motion=s.motion||"system"}catch(e){}try{var L=${JSON.stringify(LOCALES)},m=document.cookie.match(/(?:^|; )${LOCALE_COOKIE}=([a-z]+)/),l=m&&L.indexOf(m[1])>=0?m[1]:(navigator.languages||[navigator.language]).map(function(x){return String(x).slice(0,2).toLowerCase()}).filter(function(x){return L.indexOf(x)>=0})[0];if(l)document.documentElement.lang=l}catch(e){}`;
