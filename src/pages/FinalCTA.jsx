
const FinalCTA = () => {
  return (
    <section id="cta" className="final-cta" aria-labelledby="final-cta-heading">
      <div className="final-cta__stars" aria-hidden="true" />
      <div className="final-cta__horizon-glow" aria-hidden="true" />

      <div className="final-cta__beam" aria-hidden="true">
        <span className="final-cta__beacon" />
      </div>

      <div className="final-cta__content">
        <p className="final-cta__eyebrow">MISSION 01 TO 10 · AWAITING LAUNCH</p>

        <h2 id="final-cta-heading" className="final-cta__heading">
          Your Brand Could Be
          <br />
          Our Next Great Mission.
        </h2>

        <a href="#contact" className="final-cta__button">
          LET&apos;S COLLABORATE
        </a>
      </div>
    </section>
  );
};

export default FinalCTA;