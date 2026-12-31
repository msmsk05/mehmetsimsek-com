import type { ReactNode } from "react";

type ExplainerVideoProps = {
  src: string;
  poster: string;
  title: string;
  description: string;
  /** Publication date of the video, as YYYY-MM-DD */
  date: string;
  /** Length in whole seconds */
  seconds: string;
  /** Text shown next to the video on wide screens, below it on phones */
  children: ReactNode;
};

/** A vertical (9:16) explainer video for use in blog articles. */
export default function ExplainerVideo({
  src,
  poster,
  title,
  description,
  date,
  seconds,
  children,
}: ExplainerVideoProps) {
  const siteUrl = process.env.SITE_URL || "http://localhost:3000";
  const videoJsonLd = {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: title,
    description,
    uploadDate: `${date}T00:00:00Z`,
    duration: `PT${seconds}S`,
    contentUrl: `${siteUrl}${src}`,
    thumbnailUrl: `${siteUrl}${poster}`,
  };

  return (
    <div className="my-10 grid items-center gap-8 md:grid-cols-[300px_1fr] md:gap-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(videoJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      {/* The spoken text is burned into the video as captions. */}
      <video
        controls
        playsInline
        preload="none"
        poster={poster}
        aria-label={title}
        className="mx-auto aspect-[9/16] w-full max-w-[300px] rounded-2xl bg-gray-900 shadow-lg"
      >
        <source src={src} type="video/mp4" />
        <a href={src}>{title}</a>
      </video>
      <div>{children}</div>
    </div>
  );
}
