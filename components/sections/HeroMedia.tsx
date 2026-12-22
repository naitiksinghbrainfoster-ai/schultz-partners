const poster = "/video/csm_AdobeStock_152735034_mstein_61b3e51062.webp";

export default function HeroMedia() {
  return (
    <>
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[#0e1c2f] bg-cover bg-center md:hidden md:motion-reduce:block"
        style={{ backgroundImage: `url("${poster}")` }}
      />
      <video
        aria-hidden="true"
        autoPlay
        className="absolute inset-0 hidden h-full w-full object-cover object-center md:block md:motion-reduce:hidden"
        loop
        muted
        playsInline
        preload="auto"
        tabIndex={-1}
      >
        <source
          media="(min-width: 768px) and (prefers-reduced-motion: no-preference)"
          src="/video/8380118b32.mp4"
          type="video/mp4"
        />
      </video>
    </>
  );
}
