// Awards.jsx
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import "./Awards.css";

import award1 from "../assets/webp_awards/award1.webp";
import award2 from "../assets/webp_awards/award2.webp";
import award4 from "../assets/webp_awards/award4.webp";
import award5 from "../assets/webp_awards/award5.webp";
import award6 from "../assets/webp_awards/award6.webp";
import award7 from "../assets/webp_awards/award7.webp";
import award8 from "../assets/webp_awards/award8.webp";
import award17 from "../assets/webp_awards/award17.webp";
import award18 from "../assets/webp_awards/award18.webp";
import award19 from "../assets/webp_awards/award19.webp";
import award20 from "../assets/webp_awards/award20.webp";
import award21 from "../assets/webp_awards/award21.webp";
import award22 from "../assets/webp_awards/award22.webp";

const DEFAULT_AWARDS = [
  { src: award1, caption: "Certificate of Recognition - ESL Steel Limited (Vedanta)" },
  { src: award2, caption: "Awarded to Jenil Steel" },
  { src: award4, caption: "Awarded to Jenil Steel" },
  { src: award5, caption: "Certificate of Appreciation for Sales Performance (FY 2013-14) - JSW Steel" },
  { src: award6, caption: "Awarded to Jenil Steel" },
  { src: award7, caption: "Wire Rods Winner - JSW Steel" },
  { src: award8, caption: "Privilege Awards 2019 - JSW Steel" },
  { src: award17, caption: "Longstanding Association with Tally - 4 Quadrant Solutions" },
  { src: award18, caption: "Partnership Summit 2006 - RINL / Vizag Steel" },
  { src: award19, caption: "Certificate of Appreciation for Sales Performance (FY 2012-13) - JSW Steel" },
  { src: award20, caption: "Certificate of Excellence (Samagam 2023) - JSW Steel" },
  { src: award21, caption: "Wired2win Appreciation Award - Tata Steel" },
  { src: award22, caption: "Partners Summit 2015 - RINL / Vizag Steel" },
];

export default function Awards({
  label = "RECOGNITION",
  title = "Awards & Recognition.",
  description = "Our commitment to quality and excellence has been recognized through various awards and industry achievements over the years.",
  images = DEFAULT_AWARDS,
}) {
  const [selectedAward, setSelectedAward] = useState(null);
  const closeButtonRef = useRef(null);
  const previousFocusRef = useRef(null);
  const awards = images.map((award) =>
    typeof award === "string" ? { src: award, caption: "Awarded to Jenil Steel" } : award
  );
  const marqueeAwards = [...awards, ...awards];

  useEffect(() => {
    if (!selectedAward) return undefined;

    const previousOverflow = document.body.style.overflow;
    previousFocusRef.current = document.activeElement;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setSelectedAward(null);
    };
    document.addEventListener("keydown", closeOnEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", closeOnEscape);
      previousFocusRef.current?.focus();
    };
  }, [selectedAward]);

  return (
    <>
      <section className="awards-section" id="awards">
        <div className="awards-header">
          <span className="awards-label">{label}</span>
          <h2 className="awards-heading">
            {title.split(" & ")[0]} &amp;{" "}
            <span className="awards-accent">{title.split(" & ")[1]}</span>
          </h2>
          <p className="awards-desc">{description}</p>
        </div>

        <div className="awards-marquee-fade">
          <div className="awards-marquee-track">
            <div className="awards-marquee-content">
              {marqueeAwards.map((award, idx) => {
                const isDuplicate = idx >= awards.length;
                return (
                  <button
                    className="awards-item"
                    key={`${award.src}-${idx}`}
                    type="button"
                    aria-label={`View award: ${award.caption}`}
                    aria-hidden={isDuplicate || undefined}
                    tabIndex={isDuplicate ? -1 : undefined}
                    onClick={() => setSelectedAward(award)}
                  >
                    <img src={award.src} alt="" loading="lazy" decoding="async" />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {selectedAward &&
        createPortal(
          <div
            className="award-modal-backdrop"
            role="presentation"
            onClick={() => setSelectedAward(null)}
          >
            <section
              className="award-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="award-modal-title"
              onClick={(event) => event.stopPropagation()}
            >
              <button
                ref={closeButtonRef}
                className="award-modal-close"
                type="button"
                aria-label="Close award details"
                onClick={() => setSelectedAward(null)}
              >
                <span aria-hidden="true">&times;</span>
              </button>
              <img
                className="award-modal-image"
                src={selectedAward.src}
                alt={selectedAward.caption}
              />
              <h3 className="award-modal-title" id="award-modal-title">
                {selectedAward.caption}
              </h3>
            </section>
          </div>,
          document.body
        )}
    </>
  );
}
