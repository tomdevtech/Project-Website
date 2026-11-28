import React, { useState, useRef, useCallback, useEffect, useLayoutEffect } from "react";
import { useLanguage } from "../context/LanguageContext";
import { PROJECTS, TAG_LABELS, type Project } from "../data/projects";
import { ArrowIcon } from "./icons";

const TEXT = {
  de: {
    title: "Projekte",
    allRepos: "Alle Repositories auf GitHub",
    carousel: "Projekte",
    prev: "Vorheriges Projekt",
    next: "Nächstes Projekt",
    position: (n: number, total: number, title: string) => `Projekt ${n} von ${total}: ${title}`,
    open: "Auf GitHub ansehen",
  },
  en: {
    title: "Projects",
    allRepos: "All repositories on GitHub",
    carousel: "Projects",
    prev: "Previous project",
    next: "Next project",
    position: (n: number, total: number, title: string) => `Project ${n} of ${total}: ${title}`,
    open: "View on GitHub",
  },
};

const LOOP_SETS = 7;
const GAP = 20;
const BASE_ANIMATION_MS = 320;
const DRAG_THRESHOLD = 6;
const SWIPE_DISTANCE_THRESHOLD = 0.18;
const SWIPE_VELOCITY_THRESHOLD = 0.35;

/* ── Helpers ───────────────────────────────────────────────── */
function ArrowBtn({
  dir,
  label,
  onClick,
}: {
  dir: "left" | "right";
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      type="button"
      aria-label={label}
      className="flex h-11 w-11 items-center justify-center rounded-sm border border-line-strong text-fg-muted transition-colors hover:border-fg-subtle hover:bg-surface hover:text-fg"
    >
      <ArrowIcon dir={dir} />
    </button>
  );
}

function ProjectCard({
  project,
  active,
  openLabel,
  onSelect,
  onDragStart,
}: {
  project: Project;
  active: boolean;
  openLabel: string;
  onSelect: () => void;
  onDragStart?: React.DragEventHandler<HTMLAnchorElement>;
}) {
  const { language } = useLanguage();
  const { title, description } = project.text[language];

  return (
    <a
      href={project.href}
      target="_blank"
      rel="noreferrer"
      draggable={false}
      onDragStart={onDragStart}
      onClick={(e) => {
        // Side cards are not links: a click brings them to the centre instead.
        if (!active) {
          e.preventDefault();
          onSelect();
        }
      }}
      tabIndex={active ? 0 : -1}
      className={`group flex h-full flex-col rounded-md border p-6 sm:p-7 transition-[opacity,border-color,background-color] duration-300 ${
        active
          ? "border-line-strong bg-surface cursor-pointer hover:border-accent"
          : "border-line bg-bg-alt opacity-50 cursor-default"
      }`}
    >
      <p className="mb-3 font-mono text-[0.8125rem] text-fg-subtle">{project.repo}</p>

      <h3 className="mb-3 text-lg font-semibold leading-snug text-fg">{title}</h3>

      <p className="mb-6 flex-1 leading-relaxed text-fg-muted">{description}</p>

      <div className="flex flex-wrap items-end justify-between gap-3">
        <ul className="flex flex-wrap gap-1.5" aria-label="Tags">
          {project.tags.map((tag) => (
            <li key={tag} className="chip">
              {TAG_LABELS[tag]}
            </li>
          ))}
        </ul>
        {active && (
          <span className="inline-flex items-center gap-1 text-[0.875rem] text-accent group-hover:underline underline-offset-3">
            {openLabel}
            <ArrowIcon dir="up-right" size={14} />
          </span>
        )}
      </div>
    </a>
  );
}

/* ── Component ─────────────────────────────────────────────── */
export function Projects() {
  const { language } = useLanguage();
  const t = TEXT[language];

  const total = PROJECTS.length;
  const middleSetIndex = Math.floor(LOOP_SETS / 2);
  const middleStartIndex = middleSetIndex * total;

  const loopProjects = Array.from({ length: LOOP_SETS }, () => PROJECTS).flat();

  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const [active, setActive] = useState(0);
  const activeRef = useRef(0);

  const [position, setPosition] = useState(0);
  const positionRef = useRef(0);

  const [isAnimating, setIsAnimating] = useState(false);
  const isAnimatingRef = useRef(false);
  const [animationDuration, setAnimationDuration] = useState(BASE_ANIMATION_MS);

  const isDragging = useRef(false);
  const isPointerDown = useRef(false);
  const didDrag = useRef(false);
  const dragStartX = useRef(0);
  const dragStartY = useRef(0);
  const dragStartPosition = useRef(0);
  const lastPointerX = useRef(0);
  const lastPointerTime = useRef(0);
  const swipeVelocityRef = useRef(0);
  const dragInputTypeRef = useRef<"mouse" | "touch" | "pen" | null>(null);
  const wheelActiveRef = useRef(false);
  const wheelSnapTimeoutRef = useRef<number | null>(null);
  const gestureIntentRef = useRef<
    "idle" | "pending" | "horizontal" | "vertical"
  >("idle");

  const cardWidthRef = useRef(0);
  const stepRef = useRef(320);
  const visibleCardsRef = useRef(1);
  const middleOffsetRef = useRef(0);
  const initializedRef = useRef(false);

  const setActiveSynced = useCallback(
    (idx: number) => {
      const normalized = ((idx % total) + total) % total;
      activeRef.current = normalized;
      setActive(normalized);
    },
    [total],
  );

  const measure = useCallback(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;

    const isDesktop = window.innerWidth >= 1024;
    const visibleCards = isDesktop ? 3 : 1;
    const middleOffset = Math.floor(visibleCards / 2);
    const viewportWidth = viewport.getBoundingClientRect().width;

    const cardWidth =
      visibleCards === 1
        ? viewportWidth
        : (viewportWidth - GAP * (visibleCards - 1)) / visibleCards;

    visibleCardsRef.current = visibleCards;
    middleOffsetRef.current = middleOffset;
    cardWidthRef.current = cardWidth;
    stepRef.current = cardWidth + GAP;
  }, []);

  const getCenteredPositionForLogicalIndex = useCallback(
    (logicalIdx: number) => {
      const middleOffset = middleOffsetRef.current;
      return (middleStartIndex + logicalIdx - middleOffset) * stepRef.current;
    },
    [middleStartIndex],
  );

  const getLogicalIndexFromPosition = useCallback(
    (rawPosition: number) => {
      const step = stepRef.current;
      const middleOffset = middleOffsetRef.current;
      const absoluteLeftIndex = Math.round(rawPosition / step);
      const absoluteCenterIndex = absoluteLeftIndex + middleOffset;

      return ((absoluteCenterIndex % total) + total) % total;
    },
    [total],
  );

  const normalizePosition = useCallback(
    (rawPosition: number) => {
      const setWidth = stepRef.current * total;
      const lowerBound = setWidth * (middleSetIndex - 1);
      const upperBound = setWidth * (middleSetIndex + 1);

      let next = rawPosition;
      while (next < lowerBound) next += setWidth;
      while (next > upperBound) next -= setWidth;

      return next;
    },
    [middleSetIndex, total],
  );

  const applyPosition = useCallback(
    (nextPosition: number) => {
      positionRef.current = nextPosition;
      setPosition(nextPosition);
      setActiveSynced(getLogicalIndexFromPosition(nextPosition));
    },
    [getLogicalIndexFromPosition, setActiveSynced],
  );

  const animateToPosition = useCallback(
    (nextPosition: number, duration = BASE_ANIMATION_MS) => {
      isAnimatingRef.current = true;
      setIsAnimating(true);
      setAnimationDuration(duration);
      positionRef.current = nextPosition;
      setPosition(nextPosition);
      setActiveSynced(getLogicalIndexFromPosition(nextPosition));
    },
    [getLogicalIndexFromPosition, setActiveSynced],
  );

  const jumpWithoutAnimation = useCallback(
    (nextPosition: number) => {
      isAnimatingRef.current = false;
      setIsAnimating(false);
      applyPosition(nextPosition);
    },
    [applyPosition],
  );

  const goToLogicalIndex = useCallback(
    (logicalIdx: number, animate = true) => {
      const target = getCenteredPositionForLogicalIndex(logicalIdx);

      if (animate) animateToPosition(target);
      else jumpWithoutAnimation(target);
    },
    [
      animateToPosition,
      getCenteredPositionForLogicalIndex,
      jumpWithoutAnimation,
    ],
  );

  const next = useCallback(() => {
    animateToPosition(positionRef.current + stepRef.current);
  }, [animateToPosition]);

  const prev = useCallback(() => {
    animateToPosition(positionRef.current - stepRef.current);
  }, [animateToPosition]);

  const handleTransitionEnd = useCallback(
    (e: React.TransitionEvent<HTMLDivElement>) => {
      if (e.target !== trackRef.current || e.propertyName !== "transform") {
        return;
      }

    if (!isAnimatingRef.current) return;

    isAnimatingRef.current = false;
    setIsAnimating(false);

    const normalized = normalizePosition(positionRef.current);
    if (normalized !== positionRef.current) {
      jumpWithoutAnimation(normalized);
    }
    },
    [jumpWithoutAnimation, normalizePosition],
  );

  // Layout effect: position the track before the first paint, so the carousel
  // does not visibly jump or fade on load.
  useLayoutEffect(() => {
    measure();

    const initialPosition =
      (middleStartIndex - middleOffsetRef.current) * stepRef.current;

    jumpWithoutAnimation(initialPosition);
    initializedRef.current = true;
  }, [jumpWithoutAnimation, measure, middleStartIndex]);

  useEffect(() => {
    const onResize = () => {
      const currentActive = activeRef.current;
      measure();
      goToLogicalIndex(currentActive, false);
    };

    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [goToLogicalIndex, measure]);

  const endDrag = useCallback(() => {
    const wasDragging = isDragging.current;

    isPointerDown.current = false;
    isDragging.current = false;
    gestureIntentRef.current = "idle";
    dragInputTypeRef.current = null;

    if (!wasDragging) {
      swipeVelocityRef.current = 0;
      return;
    }

    const step = stepRef.current;
    const dragDistance = positionRef.current - dragStartPosition.current;
    const dragDistanceRatio = Math.abs(dragDistance) / step;
    const swipeVelocity = swipeVelocityRef.current;

    let targetIndex = Math.round(positionRef.current / step);

    if (
      dragDistanceRatio > SWIPE_DISTANCE_THRESHOLD ||
      Math.abs(swipeVelocity) > SWIPE_VELOCITY_THRESHOLD
    ) {
      targetIndex = Math.round(dragStartPosition.current / step);
      targetIndex += dragDistance > 0 ? 1 : -1;
    }

    const snapped = targetIndex * step;
    const momentumFactor = Math.min(Math.abs(swipeVelocity), 1.2);
    const duration = Math.max(
      180,
      BASE_ANIMATION_MS - Math.round(momentumFactor * 110),
    );

    animateToPosition(snapped, duration);

    swipeVelocityRef.current = 0;
  }, [animateToPosition]);

  const beginDrag = useCallback(
    (
      clientX: number,
      clientY: number,
      inputType: "mouse" | "touch" | "pen",
    ) => {
      if (!initializedRef.current) return;

      isPointerDown.current = true;
      isDragging.current = inputType === "mouse";
      didDrag.current = false;
      dragStartX.current = clientX;
      dragStartY.current = clientY;
      dragStartPosition.current = positionRef.current;
      lastPointerX.current = clientX;
      lastPointerTime.current = performance.now();
      swipeVelocityRef.current = 0;
      dragInputTypeRef.current = inputType;
      gestureIntentRef.current =
        inputType === "mouse" ? "horizontal" : "pending";

      isAnimatingRef.current = false;
      setIsAnimating(false);
    },
    [],
  );

  const moveDrag = useCallback(
    (
      clientX: number,
      clientY: number,
      inputType: "mouse" | "touch" | "pen",
      shouldPreventDefault?: () => void,
    ) => {
      if (!isPointerDown.current) return;
      if (dragInputTypeRef.current && dragInputTypeRef.current !== inputType) {
        return;
      }

      const deltaX = dragStartX.current - clientX;
      const deltaY = dragStartY.current - clientY;

      if (gestureIntentRef.current === "pending") {
        if (
          Math.abs(deltaX) <= DRAG_THRESHOLD &&
          Math.abs(deltaY) <= DRAG_THRESHOLD
        ) {
          return;
        }

        if (Math.abs(deltaY) > Math.abs(deltaX)) {
          gestureIntentRef.current = "vertical";
          isPointerDown.current = false;
          isDragging.current = false;
          dragInputTypeRef.current = null;
          return;
        }

        gestureIntentRef.current = "horizontal";
        isDragging.current = true;
      }

      if (gestureIntentRef.current !== "horizontal" || !isDragging.current) {
        return;
      }

      shouldPreventDefault?.();

      if (Math.abs(deltaX) > DRAG_THRESHOLD) didDrag.current = true;

      const now = performance.now();
      const elapsed = Math.max(now - lastPointerTime.current, 1);
      const velocity = (lastPointerX.current - clientX) / elapsed;
      swipeVelocityRef.current = velocity;
      lastPointerX.current = clientX;
      lastPointerTime.current = now;

      applyPosition(dragStartPosition.current + deltaX);
    },
    [applyPosition],
  );

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    if (e.pointerType === "mouse") e.preventDefault();

    const pointerType: "mouse" | "touch" | "pen" =
      e.pointerType === "touch" || e.pointerType === "pen"
        ? e.pointerType
        : "mouse";

    beginDrag(e.clientX, e.clientY, pointerType);
  };

  useEffect(() => {
    const handlePointerMove = (e: PointerEvent) => {
      const pointerType: "mouse" | "touch" | "pen" =
        e.pointerType === "touch" || e.pointerType === "pen"
          ? e.pointerType
          : "mouse";

      moveDrag(e.clientX, e.clientY, pointerType, () => {
        if (e.cancelable) e.preventDefault();
      });
    };

    const handlePointerEnd = () => {
      endDrag();
    };

    window.addEventListener("pointermove", handlePointerMove, {
      passive: false,
    });
    window.addEventListener("pointerup", handlePointerEnd);
    window.addEventListener("pointercancel", handlePointerEnd);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerEnd);
      window.removeEventListener("pointercancel", handlePointerEnd);
    };
  }, [endDrag, moveDrag]);

  const onTrackClick = (e: React.MouseEvent) => {
    if (didDrag.current) {
      e.preventDefault();
      e.stopPropagation();
      didDrag.current = false;
    }
  };

  const onCardDragStart = (e: React.DragEvent<HTMLAnchorElement>) => {
    e.preventDefault();
  };

  const snapToNearestCard = useCallback(() => {
    const step = stepRef.current;
    const snapped = Math.round(positionRef.current / step) * step;
    animateToPosition(snapped, 220);
  }, [animateToPosition]);

  const onWheel = useCallback(
    (e: WheelEvent) => {
      if (isPointerDown.current) return;

      const absX = Math.abs(e.deltaX);
      const absY = Math.abs(e.deltaY);
      const horizontalDelta = absX >= absY ? e.deltaX : 0;

      if (horizontalDelta === 0) return;

      // keep vertical page scrolling intact, intercept only horizontal touchpad intent
      e.preventDefault();

      isAnimatingRef.current = false;
      setIsAnimating(false);
      wheelActiveRef.current = true;

      applyPosition(positionRef.current + horizontalDelta);

      const now = performance.now();
      const elapsed = Math.max(now - lastPointerTime.current, 1);
      swipeVelocityRef.current = horizontalDelta / elapsed;
      lastPointerTime.current = now;

      if (wheelSnapTimeoutRef.current !== null) {
        window.clearTimeout(wheelSnapTimeoutRef.current);
      }

      wheelSnapTimeoutRef.current = window.setTimeout(() => {
        wheelActiveRef.current = false;
        snapToNearestCard();
      }, 90);
    },
    [applyPosition, snapToNearestCard],
  );

  // Native listener: React registers wheel handlers as passive, which would
  // make preventDefault() a no-op and log an error.
  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [onWheel]);

  useEffect(() => {
    return () => {
      if (wheelSnapTimeoutRef.current !== null) {
        window.clearTimeout(wheelSnapTimeoutRef.current);
      }
    };
  }, []);

  // Only one card – the one in the centre of the viewport – is interactive.
  const centerIndex =
    Math.round(position / stepRef.current) + middleOffsetRef.current;
  const centerProject = PROJECTS[active];

  const onCarouselKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      prev();
    }
    if (e.key === "ArrowRight") {
      e.preventDefault();
      next();
    }
  };

  if (total === 0) return null;

  return (
    <section id="projects" className="section overflow-hidden border-y border-line bg-bg-alt">
      <div className="page-container mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <h2 className="section-title">{t.title}</h2>
        <a
          href="https://github.com/tomdevtech?tab=repositories"
          target="_blank"
          rel="noreferrer"
          className="text-link inline-flex items-center gap-1 self-start sm:self-auto"
        >
          {t.allRepos}
          <ArrowIcon dir="up-right" size={14} />
        </a>
      </div>

      <div
        className="page-container"
        role="region"
        aria-roledescription="carousel"
        aria-label={t.carousel}
        onKeyDown={onCarouselKeyDown}
      >
        <div
          ref={viewportRef}
          className="overflow-hidden select-none"
          style={{
            cursor: isDragging.current ? "grabbing" : "grab",
            touchAction: "pan-y pinch-zoom",
          }}
          onPointerDown={onPointerDown}
        >
          <div
            ref={trackRef}
            className="flex gap-5 py-1"
            style={{
              transform: `translate3d(${-position}px, 0, 0)`,
              transition: isAnimating
                ? `transform ${animationDuration}ms cubic-bezier(0.22, 1, 0.36, 1)`
                : "none",
              willChange: "transform",
            }}
            onTransitionEnd={handleTransitionEnd}
            onClick={onTrackClick}
          >
            {loopProjects.map((project, i) => {
              const isCenter = i === centerIndex;
              return (
                <div
                  key={`${project.repo}-${i}`}
                  className="proj-card"
                  aria-hidden={!isCenter}
                >
                  <ProjectCard
                    project={project}
                    active={isCenter}
                    openLabel={t.open}
                    onSelect={() => {
                      if (didDrag.current) return;
                      animateToPosition(
                        (i - middleOffsetRef.current) * stepRef.current,
                      );
                    }}
                    onDragStart={onCardDragStart}
                  />
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-8 flex items-center justify-center gap-4">
          <ArrowBtn dir="left" label={t.prev} onClick={prev} />
          <span className="min-w-18 text-center font-mono text-[0.875rem] tabular-nums text-fg-subtle">
            {String(active + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
          </span>
          <ArrowBtn dir="right" label={t.next} onClick={next} />
        </div>

        <p className="sr-only" aria-live="polite" aria-atomic="true">
          {t.position(active + 1, total, centerProject.text[language].title)}
        </p>
      </div>
    </section>
  );
}
