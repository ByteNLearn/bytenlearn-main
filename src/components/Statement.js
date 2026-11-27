import Link from "next/link";

export default function Statement() {
  return (
    <section className="statement" id="about">
      <div className="statement-mark">✳</div>
      <p className="eyebrow">03 / A little about us</p>

      <h2>
        Technology should
        <br />
        make things <span>better,</span>
        <br />
        not just busier.
      </h2>

      <div className="statement-bottom">
        <p>
          We’re a digital technology studio that likes clear thinking, thoughtful design and
          building things that actually help. We work collaboratively, keep the process human,
          and make the complicated feel simpler.
        </p>
        <Link href="/about" className="text-link dark-link">
          Get to know us <span>↗</span>
        </Link>
      </div>
    </section>
  );
}
