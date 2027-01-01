// Labels live in the dictionaries (nav.<key>); urls get the locale prefix at render.
export const NavLinks = [
  { id: 1, url: "/", key: "home" },
  { id: 2, url: "/about", key: "about" },
  { id: 3, url: "/blog", key: "blog" },
  { id: 4, url: "/photos", key: "photos" },
] as const;

export default NavLinks;
