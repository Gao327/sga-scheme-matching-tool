import {
  EMPTY_RECOMMENDATION_MESSAGE,
  MVP_DISCLAIMER,
  SAFETY_MESSAGE,
} from "../constants";
import type { NeedCategory, Recommendation } from "../types";
import { Icon } from "./Icon";

interface DecisionOutputProps {
  categories: NeedCategory[];
  recommendations: Recommendation[];
  script: string;
  hasSafetyConcern: boolean;
}

export function NeedCategories({ categories }: { categories: NeedCategory[] }) {
  return (
    <section className="panel output-section" id="need-categories" aria-labelledby="need-categories-title">
      <div className="section-heading">
        <p>02</p>
        <div>
          <h2 id="need-categories-title">Need Categories</h2>
          <span>{categories.length} detected</span>
        </div>
      </div>

      {categories.length === 0 ? (
        <div className="empty-state">
          <p>No detected need categories yet.</p>
        </div>
      ) : (
        <div className="category-list">
          {categories.map((item) => (
            <article className="category-item" key={item.category}>
              <Icon name="check" />
              <div>
                <h3>{item.category}</h3>
                <p>{item.explanation}</p>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

export function Recommendations({
  recommendations,
}: {
  recommendations: Recommendation[];
}) {
  return (
    <section className="panel output-section" id="recommendations" aria-labelledby="recommendations-title">
      <div className="section-heading">
        <p>03</p>
        <div>
          <h2 id="recommendations-title">Recommendations</h2>
          <span>{recommendations.length} triggered</span>
        </div>
      </div>
      <p className="mini-disclaimer">{MVP_DISCLAIMER}</p>

      {recommendations.length === 0 ? (
        <div className="empty-state">
          <p>{EMPTY_RECOMMENDATION_MESSAGE}</p>
        </div>
      ) : (
        <div className="recommendation-stack">
          {recommendations.map(({ scheme, whyRelevant }) => (
            <article className="recommendation" key={scheme.id}>
              <div className="recommendation-topline">
                <div>
                  <span className="category-badge">{scheme.category}</span>
                  <h3>{scheme.name}</h3>
                </div>
              </div>
              <p className="description">{scheme.description}</p>

              <div className="recommendation-grid">
                <div>
                  <h4>Why this may be relevant</h4>
                  <ul>
                    {whyRelevant.map((reason) => (
                      <li key={reason}>{reason}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4>Information still needed</h4>
                  <ul>
                    {scheme.requiredInfo.map((info) => (
                      <li key={info}>{info}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4>Suggested next steps</h4>
                  <ul>
                    {scheme.nextSteps.map((step) => (
                      <li key={step}>{step}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <footer className="recommendation-footer">
                <span>Last updated: {scheme.lastUpdated}</span>
                <span>{scheme.sourceName}</span>
                <span>{scheme.disclaimer}</span>
              </footer>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

export function VolunteerActionScript({ script }: { script: string }) {
  return (
    <section className="panel script-panel" id="volunteer-action-script" aria-labelledby="volunteer-script-title">
      <div className="section-heading">
        <p>04</p>
        <div>
          <h2 id="volunteer-script-title">Volunteer Action Script</h2>
          <span>Ready-to-say wording</span>
        </div>
      </div>
      <div className="script-card">
        <Icon name="script" />
        <p>{script}</p>
      </div>
    </section>
  );
}

export function DecisionOutput({
  categories,
  recommendations,
  script,
  hasSafetyConcern,
}: DecisionOutputProps) {
  return (
    <div className="output-pane">
      {hasSafetyConcern && (
        <div className="safety-alert" role="alert">
          <Icon name="alert" />
          <p>{SAFETY_MESSAGE}</p>
        </div>
      )}
      <NeedCategories categories={categories} />
      <Recommendations recommendations={recommendations} />
      <VolunteerActionScript script={script} />
    </div>
  );
}
