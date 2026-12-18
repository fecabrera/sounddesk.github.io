// Adapted from the shadcn/ui Base Nova carousel.
import { cva } from "class-variance-authority";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { createContext, useContext, useEffect, useState, type ComponentProps } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const carouselStyles = cva("relative min-w-0");
const viewportStyles = cva("overflow-hidden");
const trackStyles = cva("flex touch-pan-y touch-pinch-zoom");
const itemStyles = cva("min-w-0 shrink-0 grow-0 basis-full");
const controlStyles = cva("touch-manipulation rounded-full enabled:cursor-pointer disabled:opacity-40");

type CarouselContextValue = {
  viewportRef: ReturnType<typeof useEmblaCarousel>[0];
  api: ReturnType<typeof useEmblaCarousel>[1];
  selectedIndex: number;
  canScrollPrev: boolean;
  canScrollNext: boolean;
};

const CarouselContext = createContext<CarouselContextValue | null>(null);

function useCarousel() {
  const context = useContext(CarouselContext);
  if (!context) throw new Error("Carousel parts must be used within Carousel.Root");
  return context;
}

type CarouselRootProps = ComponentProps<"div"> & {
  opts?: Parameters<typeof useEmblaCarousel>[0];
  plugins?: Parameters<typeof useEmblaCarousel>[1];
};

function CarouselRoot({ className, children, opts, plugins, onKeyDownCapture, ...props }: CarouselRootProps) {
  const [viewportRef, api] = useEmblaCarousel(opts, plugins);
  const [position, setPosition] = useState({
    selectedIndex: opts?.startIndex ?? 0,
    canScrollPrev: false,
    canScrollNext: false,
  });

  useEffect(() => {
    if (!api) return;

    const updatePosition = () => {
      setPosition({
        selectedIndex: api.selectedScrollSnap(),
        canScrollPrev: api.canScrollPrev(),
        canScrollNext: api.canScrollNext(),
      });
    };

    updatePosition();
    api.on("select", updatePosition).on("reInit", updatePosition);
    return () => {
      api.off("select", updatePosition).off("reInit", updatePosition);
    };
  }, [api]);

  const handleKeyDown: ComponentProps<"div">["onKeyDownCapture"] = event => {
    onKeyDownCapture?.(event);
    if (!api || event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return;

    if (event.key === "ArrowLeft") {
      event.preventDefault();
      api.scrollPrev();
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      api.scrollNext();
    }
  };

  return (
    <CarouselContext.Provider value={{ viewportRef, api, ...position }}>
      <div
        role="region"
        aria-roledescription="carousel"
        data-slot="carousel"
        className={cn(carouselStyles(), className)}
        onKeyDownCapture={handleKeyDown}
        {...props}
      >
        {children}
      </div>
    </CarouselContext.Provider>
  );
}

function CarouselContent({ className, children, ...props }: Omit<ComponentProps<"div">, "ref">) {
  const { viewportRef } = useCarousel();
  return (
    <div ref={viewportRef} data-slot="carousel-content" className={cn(viewportStyles(), className)} {...props}>
      <div className={trackStyles()}>{children}</div>
    </div>
  );
}

type CarouselItemProps = ComponentProps<"div"> & { index: number };

function CarouselItem({ className, index, ...props }: CarouselItemProps) {
  const { selectedIndex } = useCarousel();
  return (
    <div
      role="group"
      aria-roledescription="slide"
      aria-hidden={selectedIndex !== index || undefined}
      data-slot="carousel-item"
      className={cn(itemStyles(), className)}
      {...props}
    />
  );
}

type CarouselButtonProps = ComponentProps<typeof Button>;

function CarouselControl({ direction, className, onClick, disabled, ...props }: CarouselButtonProps & {
  direction: "previous" | "next";
}) {
  const { api, canScrollPrev, canScrollNext } = useCarousel();
  const previous = direction === "previous";
  const Icon = previous ? ChevronLeft : ChevronRight;

  return (
    <Button
      variant="outline"
      size="icon"
      aria-label={previous ? "Previous slide" : "Next slide"}
      className={cn(controlStyles(), className)}
      disabled={disabled || !(previous ? canScrollPrev : canScrollNext)}
      onClick={event => {
        onClick?.(event);
        if (event.defaultPrevented) return;
        if (previous) api?.scrollPrev();
        else api?.scrollNext();
      }}
      {...props}
    >
      <Icon aria-hidden="true" />
    </Button>
  );
}

function CarouselPrevious(props: CarouselButtonProps) {
  return <CarouselControl {...props} direction="previous" />;
}

function CarouselNext(props: CarouselButtonProps) {
  return <CarouselControl {...props} direction="next" />;
}

export const Carousel = {
  Root: CarouselRoot,
  Content: CarouselContent,
  Item: CarouselItem,
  Previous: CarouselPrevious,
  Next: CarouselNext,
};
