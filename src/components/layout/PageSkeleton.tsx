export type SkeletonVariant =
  "home" | "services" | "portfolio" | "form" | "inner";

export function getSkeletonVariant(pathname: string | null): SkeletonVariant {
  if (!pathname || pathname === "/") return "home";
  if (pathname === "/services" || pathname.startsWith("/services/")) {
    return "services";
  }
  if (pathname.startsWith("/portfolio") || pathname.startsWith("/blog")) {
    return "portfolio";
  }
  if (pathname.startsWith("/contact") || pathname.startsWith("/quote")) {
    return "form";
  }
  return "inner";
}

function ShimmerBar({ className }: { className: string }) {
  return <div className={`ats-skeleton-bar rounded-full ${className}`} />;
}

function HomeSkeleton() {
  return (
    <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-12 md:py-16">
      <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] items-center gap-10 lg:gap-14">
        <div
          className="space-y-4 ats-skel-item"
          style={{ animationDelay: "0ms" }}
        >
          <ShimmerBar className="h-6 w-40" />
          <ShimmerBar className="h-11 w-full max-w-[460px] rounded-[12px]" />
          <ShimmerBar className="h-11 w-[82%] max-w-[380px] rounded-[12px]" />
          <ShimmerBar className="h-4 w-full max-w-[440px] mt-4" />
          <ShimmerBar className="h-4 w-[76%] max-w-[340px]" />
          <div className="pt-3">
            <ShimmerBar className="h-11 w-44" />
          </div>
        </div>
        <div
          className="ats-skeleton-card ats-skel-item aspect-[16/10] w-full rounded-[24px] p-5 flex flex-col justify-between"
          style={{ animationDelay: "50ms" }}
        >
          <div className="flex items-center justify-between">
            <ShimmerBar className="h-4 w-28" />
            <ShimmerBar className="h-6 w-16" />
          </div>
          <div className="grid grid-cols-3 gap-3">
            <ShimmerBar className="h-20 w-full rounded-[14px]" />
            <ShimmerBar className="h-20 w-full rounded-[14px]" />
            <ShimmerBar className="h-20 w-full rounded-[14px]" />
          </div>
          <ShimmerBar className="h-3.5 w-[55%]" />
        </div>
      </div>
      <div
        className="ats-skeleton-card ats-skel-item mt-10 rounded-[20px] p-6 grid grid-cols-2 md:grid-cols-4 gap-5"
        style={{ animationDelay: "90ms" }}
      >
        {[0, 1, 2, 3].map((item) => (
          <div key={item} className="space-y-2.5 flex flex-col items-center">
            <ShimmerBar className="h-10 w-10 rounded-[12px]" />
            <ShimmerBar className="h-6 w-16 rounded-[8px]" />
            <ShimmerBar className="h-3.5 w-24" />
          </div>
        ))}
      </div>
    </div>
  );
}

function FormSkeleton() {
  return (
    <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-12 md:py-16">
      <div className="max-w-[640px] mx-auto flex flex-col items-center space-y-3.5 ats-skel-item">
        <ShimmerBar className="h-5 w-32" />
        <ShimmerBar className="h-10 w-[80%] max-w-[420px] rounded-[12px]" />
        <ShimmerBar className="h-4 w-full max-w-[480px]" />
      </div>
      <div className="mt-10 grid grid-cols-1 lg:grid-cols-[0.85fr_1.15fr] gap-8">
        <div className="ats-skeleton-card ats-skel-item rounded-[20px] p-6 space-y-5">
          {[0, 1, 2].map((item) => (
            <div key={item} className="flex items-center gap-3.5">
              <ShimmerBar className="h-11 w-11 rounded-[12px] shrink-0" />
              <div className="space-y-2 flex-1">
                <ShimmerBar className="h-4 w-28" />
                <ShimmerBar className="h-3.5 w-[80%]" />
              </div>
            </div>
          ))}
        </div>
        <div className="ats-skeleton-card ats-skel-item rounded-[20px] p-6 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <ShimmerBar className="h-11 w-full rounded-[10px]" />
            <ShimmerBar className="h-11 w-full rounded-[10px]" />
          </div>
          <ShimmerBar className="h-11 w-full rounded-[10px]" />
          <ShimmerBar className="h-28 w-full rounded-[12px]" />
          <ShimmerBar className="h-11 w-40" />
        </div>
      </div>
    </div>
  );
}

function GridSkeleton({
  showFilter,
  showMedia,
}: {
  showFilter: boolean;
  showMedia: boolean;
}) {
  return (
    <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-12 md:py-16">
      <div className="max-w-[680px] mx-auto flex flex-col items-center space-y-3.5 ats-skel-item">
        <ShimmerBar className="h-5 w-32" />
        <ShimmerBar className="h-10 w-[85%] max-w-[460px] rounded-[12px]" />
        <ShimmerBar className="h-4 w-full max-w-[520px]" />
        <ShimmerBar className="h-4 w-[70%] max-w-[360px]" />
      </div>
      {showFilter && (
        <div
          className="ats-skeleton-card ats-skel-item mt-9 rounded-[18px] p-3.5 flex flex-wrap items-center gap-2.5"
          style={{ animationDelay: "40ms" }}
        >
          {[0, 1, 2, 3].map((pill) => (
            <ShimmerBar key={pill} className="h-8 w-24 sm:w-28" />
          ))}
        </div>
      )}
      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {[0, 1, 2, 3, 4, 5].map((card) => (
          <div
            key={card}
            className="ats-skeleton-card ats-skel-item rounded-[20px] p-5 space-y-3.5"
            style={{ animationDelay: `${60 + card * 35}ms` }}
          >
            {showMedia ? (
              <ShimmerBar className="h-36 w-full rounded-[14px]" />
            ) : (
              <div className="flex items-center justify-between">
                <ShimmerBar className="h-11 w-11 rounded-[12px]" />
                <ShimmerBar className="h-5 w-16" />
              </div>
            )}
            <ShimmerBar className="h-5 w-[74%] rounded-[8px]" />
            <div className="space-y-2">
              <ShimmerBar className="h-3.5 w-full" />
              <ShimmerBar className="h-3.5 w-[82%]" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function PageSkeleton({ variant }: { variant: SkeletonVariant }) {
  if (variant === "home") return <HomeSkeleton />;
  if (variant === "form") return <FormSkeleton />;
  if (variant === "portfolio") {
    return <GridSkeleton showFilter showMedia />;
  }
  if (variant === "services") {
    return <GridSkeleton showFilter={false} showMedia={false} />;
  }
  return <GridSkeleton showFilter={false} showMedia={false} />;
}
