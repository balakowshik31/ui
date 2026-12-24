export const siteConfig = {
  name: "lvcn",
  url: process.env.NEXT_PUBLIC_APP_URL ?? "https://lvcn.vercel.app",
  ogImage: `${process.env.NEXT_PUBLIC_APP_URL ?? "https://lvcn.vercel.app"}/opengraph-image`,
  description:
    "Beautifully designed React Native components you can copy, customize, and build on. Open Source. Open Code. Powered by NativeWind and Uniwind.",
  links: {
    twitter: "https://twitter.com/lvcn",
    github: "https://github.com/IndeLabsUI/lvcn-ui",
  },
  navItems: [
    { href: "/", label: "Home" },
    { href: "/docs", label: "Docs" },
    { href: "/docs/components", label: "Components" },
    { href: "/blocks", label: "Blocks" },
    { href: "/docs/installation", label: "Installation" },
    { href: "/docs/theming", label: "Theming" },
    { href: "/docs/cli", label: "CLI" },
  ],
}

export const META_THEME_COLORS = {
  light: "#ffffff",
  dark: "#09090b",
}
