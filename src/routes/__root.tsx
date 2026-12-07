import { createRootRoute, HeadContent, Outlet, Scripts } from "@tanstack/react-router";
import { AuthProvider } from "@/lib/auth/provider";
import { PreviewHostBridge } from "@/components/preview-host-bridge";
import { PreviewSwitch } from "@/components/preview-switch";
import { I18nProvider } from "@/i18n/provider";
import { PaperMissing, publicSrc } from "@/components/paper";
import appCss from "../styles.css?url";

const APP_NAME = "The Williams Ledger";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: APP_NAME },
      { name: "description", content: "The Williams Ledger. Monday’s paper from Williams, Arizona, gateway to the Grand Canyon." },
      { name: "theme-color", content: "#9c2b1a" },
    ],
    links: [
      { rel: "icon", type: "image/svg+xml", href: publicSrc("/favicon.svg") },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@600;700&family=Barlow:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,560;0,6..72,650;1,6..72,450;1,6..72,560&family=Noto+Sans:ital,wght@0,400;0,500;0,600;0,700&family=Noto+Serif:ital,wght@0,500;0,650;1,500&display=swap",
      },
      { rel: "stylesheet", href: appCss },
      { rel: "manifest", href: publicSrc("/__grok/manifest.webmanifest") },
      { rel: "apple-touch-icon", href: publicSrc("/__grok/icon-180.png") },
    ],
  }),
  component: () => (
    <html lang="en" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body>
        <PreviewHostBridge />
        <AuthProvider>
          <I18nProvider>
            <Outlet />
            <PreviewSwitch />
          </I18nProvider>
        </AuthProvider>
        <Scripts />
      </body>
    </html>
  ),
  notFoundComponent: PaperMissing,
});
