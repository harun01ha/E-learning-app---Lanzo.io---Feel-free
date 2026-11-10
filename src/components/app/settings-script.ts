import { SETTINGS_KEY_NAME } from "./settings-key";

/** Applies saved reading settings before the first paint (no flash). */
export const SETTINGS_SCRIPT = `try{var s=JSON.parse(localStorage.getItem(${JSON.stringify(SETTINGS_KEY_NAME)})||"{}"),d=document.documentElement.dataset;d.theme=s.theme||"system";d.text=s.text||"normal";d.font=s.font||"default";d.motion=s.motion||"system"}catch(e){}`;
