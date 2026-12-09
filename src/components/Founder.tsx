import Image from "next/image";
export function FounderPhotograph({ src }: { src?: string }) {
  if (!src) return null;
  return (
    <Image
      src={src}
      alt="Ted Gachunu Nganga, founder of AptPro"
      width={480}
      height={600}
      unoptimized
    />
  );
}
export function Founder() {
  return (
    <div className="founder">
      <FounderPhotograph />
      <div>
        <p className="eyebrow">Founder · Nairobi, Kenya</p>
        <h2>Ted Gachunu Nganga</h2>
        <p>
          Cybersecurity engineer and software developer. Ted brings software
          engineering, business systems implementation and day-to-day IT
          operations to the same conversation.
        </p>
        <a href="/about">Meet the founder ↗</a>
      </div>
    </div>
  );
}
