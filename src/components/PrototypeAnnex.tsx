import { Icon } from "./Icon";

const annexSteps = [
  {
    title: "Visit Input",
    note: "Local state only",
  },
  {
    title: "Need Categories",
    note: "Deterministic rules",
  },
  {
    title: "Recommendations",
    note: "Human follow-up",
  },
  {
    title: "Volunteer Script",
    note: "No final eligibility",
  },
];

export function PrototypeAnnex() {
  return (
    <section className="annex" aria-labelledby="annex-title">
      <div className="section-heading">
        <Icon name="flow" />
        <div>
          <h2 id="annex-title">Prototype Annex View</h2>
          <span>Four-screen flow for assignment annex</span>
        </div>
      </div>
      <div className="annex-layout">
        <div className="annex-flow">
          {annexSteps.map((step, index) => (
            <article className="annex-step" key={step.title}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <h3>{step.title}</h3>
              <p>{step.note}</p>
            </article>
          ))}
        </div>
        <aside className="offline-card">
          <Icon name="check" />
          <div>
            <h3>Offline release</h3>
            <p>Open the HTML file in any browser. No installation, login, or internet connection is required.</p>
          </div>
        </aside>
      </div>
    </section>
  );
}
