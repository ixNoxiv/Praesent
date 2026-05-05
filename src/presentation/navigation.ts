export const slidePaths = [
  "/slides/1-intro",
  "/slides/2-quote",
  "/slides/3-title",
  "/slides/4-outline",
  "/slides/5-characters",
  "/slides/6-comic",
  "/slides/7-analysis",
  "/slides/8-analysis-style",
  "/slides/9-metamorphosis",
  "/slides/10-poeta",
  "/slides/11-aition",
  "/slides/12-questions",
  "/slides/13-sources",
];

const legacyPaths: Record<string, string> = {
  "/slides/5-comic": "/slides/6-comic",
  "/slides/6-analysis": "/slides/7-analysis",
  "/slides/7-analysis-style": "/slides/8-analysis-style",
  "/slides/8-metamorphosis": "/slides/9-metamorphosis",
  "/slides/9-poeta": "/slides/10-poeta",
  "/slides/8-poeta": "/slides/10-poeta",
  "/slides/12-source": "/slides/13-sources",
};

export function normalizePath(path: string) {
  return legacyPaths[path] ?? path;
}
