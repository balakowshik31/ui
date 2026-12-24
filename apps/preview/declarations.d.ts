declare module '*.css' {
  const content: unknown;
  export default content;
}

declare module '*.module.css' {
  const classes: { readonly [key: string]: string };
  export default classes;
}

declare module '*.svg' {
  const content: unknown;
  export default content;
}
