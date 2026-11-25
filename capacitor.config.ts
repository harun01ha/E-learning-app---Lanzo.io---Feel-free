import type { CapacitorConfig } from "@capacitor/cli";

/**
 * The Lanzo iPhone app. It is the same app as the website: the iPhone shell
 * opens the live site and adds what only a real app has (Apple payments,
 * notifications, haptics, its own icon and splash). See docs/ios-app.md.
 *
 * LANZO_APP_URL points the shell at another copy (a Vercel preview, or your
 * laptop) for testing. Default: the live site.
 */
const appUrl = (process.env.LANZO_APP_URL ?? "https://lanzo.io").replace(
  /\/$/,
  "",
);

const config: CapacitorConfig = {
  appId: "io.lanzo.app",
  appName: "Lanzo",
  // Shown only when the live site can't be reached (no connection).
  webDir: "ios-shell",
  // The server knows it's the app by this, e.g. to allow sign-up.
  appendUserAgent: "LanzoApp/1.0",
  backgroundColor: "#fcfcfb",
  server: {
    url: `${appUrl}/learn`,
    cleartext: appUrl.startsWith("http://"),
    errorPath: "index.html",
    // The whole site stays inside the app (sign-out, privacy, sign-in links).
    // Without it every page outside /learn opened in Safari.
    // The old Vercel address stays allowed for links shared before lanzo.io.
    allowNavigation: [
      ...new Set([
        new URL(appUrl).host,
        "lanzo.io",
        "*.lanzo.io",
        "online-business-app.vercel.app",
      ]),
    ],
  },
  ios: {
    contentInset: "never",
    scheme: "Lanzo",
    limitsNavigationsToAppBoundDomains: false,
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 600,
      launchAutoHide: true,
      backgroundColor: "#4338ca",
      showSpinner: false,
    },
    LocalNotifications: { iconColor: "#4338ca" },
    // Sign in with Apple and Google only: Facebook and X are left out of
    // the app entirely (smaller app, no Facebook code).
    SocialLogin: {
      providers: { apple: true, google: true, facebook: false, twitter: false },
    },
  },
};

export default config;
