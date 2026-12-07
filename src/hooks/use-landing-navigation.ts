import { useLayoutEffect, useRef, useState } from "react";
import { siteSections } from "@/lib/site";

export function useLandingNavigation() {
  const siteHeaderRef = useRef<HTMLElement>(null);
  const featureHeaderRef = useRef<HTMLDivElement>(null);
  const [activeSiteSectionId, setActiveSiteSectionId] = useState<string>();
  const [activeFeatureId, setActiveFeatureId] = useState<string>();
  const [isFeatureHeaderStuck, setIsFeatureHeaderStuck] = useState(false);

  useLayoutEffect(() => {
    const siteHeader = siteHeaderRef.current;
    const header = featureHeaderRef.current;
    const card = header?.parentElement;
    if (!siteHeader || !header || !card) return;

    const mainSections = siteSections.map(({ id }) => document.getElementById(id)).filter(section => section !== null);
    const featureSections = card.querySelectorAll(".feature-panel > section");
    const updateScroll = () => {
      const siteHeaderBottom = siteHeader.getBoundingClientRect().bottom + 1;
      const sectionPositions = mainSections.map(section => ({ id: section.id, bounds: section.getBoundingClientRect() }));
      const lastSectionTop = sectionPositions.at(-1)?.bounds.top ?? Infinity;
      const atPageEnd = window.scrollY > 0
        && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1;
      const lastSectionIsBelowHeader = lastSectionTop > siteHeaderBottom && lastSectionTop < window.innerHeight;
      const activeSections = atPageEnd && lastSectionIsBelowHeader
        ? sectionPositions.filter(({ bounds }) => Math.abs(bounds.top - lastSectionTop) <= 1)
        : sectionPositions.filter(({ bounds }) => bounds.top <= siteHeaderBottom && bounds.bottom > siteHeaderBottom);
      const linkedSection = activeSections.find(({ id }) => window.location.hash === `#${id}`);
      setActiveSiteSectionId((linkedSection ?? activeSections[0])?.id);

      const headerBounds = header.getBoundingClientRect();
      const naturalHeaderTop = card.getBoundingClientRect().top + card.clientTop;
      let activeId = featureSections[0]?.id;

      for (const section of featureSections) {
        if (section.getBoundingClientRect().top > headerBounds.bottom + 1) break;
        activeId = section.id;
      }

      setActiveFeatureId(activeId);
      setIsFeatureHeaderStuck(headerBounds.top > naturalHeaderTop + 0.5);
    };

    const updateFeatureLayout = () => {
      card.style.setProperty("--feature-header-height", `${header.offsetHeight}px`);
      updateScroll();
    };

    updateFeatureLayout();
    const observer = new ResizeObserver(updateFeatureLayout);
    observer.observe(siteHeader);
    observer.observe(header);
    observer.observe(card);
    for (const section of mainSections) observer.observe(section);
    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("resize", updateScroll);
    window.addEventListener("hashchange", updateScroll);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", updateScroll);
      window.removeEventListener("hashchange", updateScroll);
    };
  }, []);

  return { siteHeaderRef, featureHeaderRef, activeSiteSectionId, activeFeatureId, isFeatureHeaderStuck };
}
