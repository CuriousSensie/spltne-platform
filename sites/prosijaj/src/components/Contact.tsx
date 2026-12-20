import type { SiteContent } from "@/content";

export function Contact({ details, phone, email }: {
  details: SiteContent["contact"];
  phone?: string;
  email: string;
}) {
  return (
    <section className="contact" data-section="contact" aria-labelledby="contact-title">
      <div className="wrap contact-grid">
        <div className="contact-info">
          <h2 id="contact-title">{details.title}</h2>
          <p>{details.intro}</p>
          {(phone || email) && (
            <dl className="contact-links">
              {phone && (
                <div>
                  <dt>{details.phoneLabel}</dt>
                  <dd><a href={phone} data-track>{details.phoneDisplay}<span aria-hidden="true">↗</span></a></dd>
                </div>
              )}
              {email && (
                <div>
                  <dt>{details.emailLabel}</dt>
                  <dd><a href={`mailto:${email}`}>{email}<span aria-hidden="true">↗</span></a></dd>
                </div>
              )}
            </dl>
          )}
          <address>{details.street}<br />{details.postcode}</address>
        </div>
        <figure className="area">
          <div className="area-drawing" aria-hidden="true">
            <svg className="area-trace" viewBox="0 0 640 240" preserveAspectRatio="none" focusable="false">
              <path className="area-land" d="M0 0H640V108C574 78 571 120 508 128S420 101 376 125s-56 81-112 82S186 151 107 166C57 176 41 198 0 193Z" />
              <g className="area-contours">
                <path d="M0 40C71 61 86 28 136 36s38 41 94 41 60-42 115-37 52 43 108 32 98-60 187-38" />
                <path d="M0 61C71 81 94 42 143 51s43 39 93 39 57-42 108-37 57 43 113 32 103-61 183-38" />
                <path d="M0 83C66 98 108 55 150 66s46 37 91 37 57-42 106-38 64 42 119 29 108-56 174-34" />
                <path d="M0 105C80 116 116 68 157 83s42 32 90 34 56-41 103-39 60 41 122 29 104-52 168-35" />
                <path d="M0 127C84 136 125 85 165 99s48 33 89 30 51-42 100-39 54 40 126 28 112-53 160-40" />
                <path d="M0 151C90 158 132 101 169 115s57 38 94 29 44-41 100-42 59 37 125 25 103-45 152-42" />
                <path d="M0 176C89 182 136 122 175 131s46 44 95 25 45-42 103-41 55 35 121 23 93-41 146-45" />
                <path d="M120 240c55-37 104-12 149-18s40-52 93-58 54 44 117 36 100-54 161-48" />
                <path d="M163 240c45-14 72 5 118-6s48-53 90-54 60 40 113 30 103-52 156-45" />
                <path d="M290 240c31-14 51-43 88-43s62 36 113 24 99-47 149-43" />
              </g>
              <path className="area-route" d="M166 82H229C296 82 308 111 343 120c35 9 54-2 80 30l19 24" />
              <circle className="area-node" cx="166" cy="82" r="6" />
              <circle className="area-node" cx="442" cy="174" r="6" />
            </svg>
            <div className="area-place area-place--base">
              <b>{details.baseCity}</b>
              <small>{details.baseLabel}</small>
            </div>
            <div className="area-place area-place--second"><b>{details.secondCity}</b></div>
          </div>
          <figcaption>
            <span className="source-label">{details.mapCaption}</span>
            <p>{details.coverage}</p>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
