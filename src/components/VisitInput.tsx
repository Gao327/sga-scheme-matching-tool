import type {
  HealthConcern,
  PlanningConcern,
  SeniorProfile,
  SocialConcern,
} from "../types";
import {
  ageGroupOptions,
  chasTierOptions,
  hasChasOptions,
  healthConcernOptions,
  housingTypeOptions,
  incomeBandOptions,
  languageOptions,
  livingArrangementOptions,
  planningConcernOptions,
  socialConcernOptions,
} from "../constants";

interface VisitInputProps {
  profile: SeniorProfile;
  onChange: <K extends keyof SeniorProfile>(key: K, value: SeniorProfile[K]) => void;
}

function optionId(label: string) {
  return label.replace(/[^a-z0-9]+/gi, "-").toLowerCase();
}

function FieldGroup<T extends string>({
  title,
  value,
  options,
  onChange,
}: {
  title: string;
  value: T;
  options: T[];
  onChange: (value: T) => void;
}) {
  return (
    <fieldset className="field-group">
      <legend>{title}</legend>
      <div className="tile-grid">
        {options.map((option) => (
          <button
            key={option}
            className={option === value ? "choice-tile is-selected" : "choice-tile"}
            type="button"
            onClick={() => onChange(option)}
          >
            {option}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

function MultiSelect<T extends string>({
  title,
  values,
  options,
  noneValue,
  onChange,
}: {
  title: string;
  values: T[];
  options: T[];
  noneValue: T;
  onChange: (values: T[]) => void;
}) {
  const toggle = (option: T) => {
    if (option === noneValue) {
      onChange([noneValue]);
      return;
    }

    const withoutNone = values.filter((value) => value !== noneValue);
    if (withoutNone.includes(option)) {
      const next = withoutNone.filter((value) => value !== option);
      onChange(next.length === 0 ? [noneValue] : next);
      return;
    }

    onChange([...withoutNone, option]);
  };

  return (
    <fieldset className="field-group">
      <legend>{title}</legend>
      <div className="check-list">
        {options.map((option) => {
          const id = `${optionId(title)}-${optionId(option)}`;
          const isSelected = values.includes(option);
          return (
            <label
              key={option}
              className={
                option === noneValue
                  ? "check-row is-none"
                  : isSelected
                    ? "check-row is-selected"
                    : "check-row"
              }
              htmlFor={id}
            >
              <input
                id={id}
                type="checkbox"
                checked={isSelected}
                onChange={() => toggle(option)}
              />
              <span>{option}</span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}

export function VisitInput({ profile, onChange }: VisitInputProps) {
  return (
    <section className="panel input-panel" id="visit-input" aria-labelledby="visit-input-title">
      <div className="section-heading">
        <p>01</p>
        <h2 id="visit-input-title">Visit Input</h2>
      </div>

      <div className="form-section">
        <h3>Senior context</h3>
        <div className="form-grid">
          <FieldGroup
            title="Age group"
            value={profile.ageGroup}
            options={ageGroupOptions}
            onChange={(value) => onChange("ageGroup", value)}
          />
          <FieldGroup
            title="Preferred language"
            value={profile.language}
            options={languageOptions}
            onChange={(value) => onChange("language", value)}
          />
          <FieldGroup
            title="Living arrangement"
            value={profile.livingArrangement}
            options={livingArrangementOptions}
            onChange={(value) => onChange("livingArrangement", value)}
          />
          <FieldGroup
            title="Income band"
            value={profile.incomeBand}
            options={incomeBandOptions}
            onChange={(value) => onChange("incomeBand", value)}
          />
          <FieldGroup
            title="Housing type"
            value={profile.housingType}
            options={housingTypeOptions}
            onChange={(value) => onChange("housingType", value)}
          />
        </div>
      </div>

      <div className="form-section">
        <h3>Healthcare</h3>
        <div className="form-grid compact">
          <FieldGroup
            title="CHAS status"
            value={profile.hasChas}
            options={hasChasOptions}
            onChange={(value) => onChange("hasChas", value)}
          />
          <FieldGroup
            title="CHAS tier"
            value={profile.chasTier}
            options={chasTierOptions}
            onChange={(value) => onChange("chasTier", value)}
          />
        </div>
        <MultiSelect<HealthConcern>
          title="Health concerns"
          values={profile.healthConcerns}
          options={healthConcernOptions}
          noneValue="None mentioned"
          onChange={(values) => onChange("healthConcerns", values)}
        />
      </div>

      <div className="form-section">
        <h3>Social situation</h3>
        <MultiSelect<SocialConcern>
          title="Social concerns"
          values={profile.socialConcerns}
          options={socialConcernOptions}
          noneValue="None mentioned"
          onChange={(values) => onChange("socialConcerns", values)}
        />
      </div>

      <div className="form-section">
        <h3>Planning</h3>
        <MultiSelect<PlanningConcern>
          title="Planning concerns"
          values={profile.planningConcerns}
          options={planningConcernOptions}
          noneValue="None mentioned"
          onChange={(values) => onChange("planningConcerns", values)}
        />
      </div>
    </section>
  );
}
