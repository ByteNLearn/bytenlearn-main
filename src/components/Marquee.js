import { Fragment } from "react";

const TECHNOLOGIES = [
  "NEXT.JS",
  "REACT.JS",
  "REACT NATIVE",
  "TYPESCRIPT",
  "NODE.JS",
  "PYTHON",
  "FLUTTER",
  "TAILWIND CSS",
  "POSTGRESQL",
  "MONGODB",
  "DOCKER",
  "AWS",
];

const TRACK_ITEMS = [...TECHNOLOGIES, ...TECHNOLOGIES];

export default function Marquee() {
  return (
    <div className="marquee-wrapper">
      <section className="marquee" aria-label="Technologies we work with">
        <div className="marquee-track">
          {TRACK_ITEMS.map((tech, index) => (
            <Fragment key={`${tech}-${index}`}>
              {tech}
              <span aria-hidden={index >= TECHNOLOGIES.length || undefined}>✳</span>
            </Fragment>
          ))}
        </div>
      </section>
    </div>
  );
}
