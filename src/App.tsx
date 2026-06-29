import { useMemo, useState } from "react";
import { DecisionOutput } from "./components/DecisionOutput";
import { Icon } from "./components/Icon";
import { PrototypeAnnex } from "./components/PrototypeAnnex";
import { VisitInput } from "./components/VisitInput";
import {
  initialProfile,
  MVP_DISCLAIMER,
  PRIVACY_NOTE,
} from "./constants";
import {
  buildVolunteerScript,
  getNeedCategories,
  getRecommendations,
} from "./lib/rules";
import type { SeniorProfile } from "./types";

const workflowSteps = [
  {
    number: "1",
    title: "Visit Input",
    detail: "Capture observed details",
  },
  {
    number: "2",
    title: "Need Categories",
    detail: "Auto-detect needs",
  },
  {
    number: "3",
    title: "Recommendations",
    detail: "Review suggested support",
  },
  {
    number: "4",
    title: "Volunteer Action Script",
    detail: "Talk, act, follow up",
  },
];

function WorkflowRail() {
  return (
    <nav className="workflow-rail" aria-label="Decision support workflow">
      {workflowSteps.map((step) => (
        <a className="workflow-step" href={`#${step.title.toLowerCase().replaceAll(" ", "-")}`} key={step.title}>
          <span>{step.number}</span>
          <strong>{step.title}</strong>
          <small>{step.detail}</small>
        </a>
      ))}
    </nav>
  );
}

function PrintSummary({
  profile,
  recommendations,
  categories,
  script,
  hasSafetyConcern,
}: {
  profile: SeniorProfile;
  recommendations: ReturnType<typeof getRecommendations>;
  categories: ReturnType<typeof getNeedCategories>;
  script: string;
  hasSafetyConcern: boolean;
}) {
  return (
    <section className="print-summary" aria-label="Printable visit summary">
      <h2>SGA Scheme-Matching Summary</h2>
      <p>{MVP_DISCLAIMER}</p>
      <dl>
        <div>
          <dt>Age group</dt>
          <dd>{profile.ageGroup}</dd>
        </div>
        <div>
          <dt>Language</dt>
          <dd>{profile.language}</dd>
        </div>
        <div>
          <dt>Living arrangement</dt>
          <dd>{profile.livingArrangement}</dd>
        </div>
        <div>
          <dt>Income band</dt>
          <dd>{profile.incomeBand}</dd>
        </div>
        <div>
          <dt>Housing type</dt>
          <dd>{profile.housingType}</dd>
        </div>
        <div>
          <dt>CHAS</dt>
          <dd>
            {profile.hasChas}, {profile.chasTier}
          </dd>
        </div>
      </dl>
      <h3>Detected categories</h3>
      <ul>
        {categories.map((item) => (
          <li key={item.category}>{item.category}</li>
        ))}
      </ul>
      {hasSafetyConcern && <p className="print-alert">Potential safety concern. Follow SGO/service protocol and escalate to the appropriate staff member.</p>}
      <h3>Recommendations</h3>
      <ul>
        {recommendations.map(({ scheme }) => (
          <li key={scheme.id}>{scheme.name}</li>
        ))}
      </ul>
      <h3>Volunteer script</h3>
      <p>{script}</p>
    </section>
  );
}

function App() {
  const [profile, setProfile] = useState<SeniorProfile>(initialProfile);

  const recommendations = useMemo(() => getRecommendations(profile), [profile]);
  const categories = useMemo(() => getNeedCategories(profile), [profile]);
  const script = useMemo(
    () => buildVolunteerScript(recommendations),
    [recommendations],
  );
  const hasSafetyConcern = profile.socialConcerns.includes("Feels unsafe/scared");

  const updateProfile = <K extends keyof SeniorProfile>(
    key: K,
    value: SeniorProfile[K],
  ) => {
    setProfile((current) => ({
      ...current,
      [key]: value,
    }));
  };

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="brand-lockup">
          <div className="brand-mark" aria-hidden="true">
            SGA
          </div>
          <div>
            <h1>SGA Scheme-Matching Decision Support Tool</h1>
            <p className="agency-line">
              Local-only • Deterministic • For service-learning volunteers
            </p>
          </div>
        </div>
        <div className="header-actions">
          <button
            type="button"
            className="secondary-action"
            onClick={() => setProfile(initialProfile)}
            aria-label="Reset form"
          >
            <Icon name="refresh" />
            <span>Reset form</span>
          </button>
          <button
            type="button"
            className="primary-action"
            onClick={() => window.print()}
            aria-label="Print summary"
          >
            <Icon name="printer" />
            <span>Print summary</span>
          </button>
        </div>
      </header>

      <div className="notice-grid">
        <aside className="privacy-banner">
          <Icon name="shield" />
          <div>
            <strong>{PRIVACY_NOTE}</strong>
            <p>This app runs locally in the browser. No senior profile data is stored or transmitted.</p>
          </div>
        </aside>

        <aside className="release-banner">
          <Icon name="check" />
          <div>
            <strong>{MVP_DISCLAIMER}</strong>
            <p>Offline release: open the HTML file in any browser. No installation required.</p>
          </div>
        </aside>
      </div>

      <div className="status-strip" aria-label="Prototype safeguards">
        <span>Local only</span>
        <span>No personal identifiers</span>
        <span>Rule-based</span>
        <span>No eligibility decision</span>
      </div>

      <WorkflowRail />

      <main className="workspace">
        <VisitInput profile={profile} onChange={updateProfile} />
        <DecisionOutput
          categories={categories}
          recommendations={recommendations}
          script={script}
          hasSafetyConcern={hasSafetyConcern}
        />
      </main>

      <PrototypeAnnex />
      <PrintSummary
        profile={profile}
        recommendations={recommendations}
        categories={categories}
        script={script}
        hasSafetyConcern={hasSafetyConcern}
      />
    </div>
  );
}

export default App;
