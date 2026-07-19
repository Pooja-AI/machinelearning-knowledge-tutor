import { useState, useRef, useEffect } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
const RECIPES = [

{
  id: "data-preprocessing",
  category: "Data Preparation",
  title: "Data Preprocessing Pipeline",
  difficulty: "Beginner",
  time: "~20 min",

  description:
    "Prepare raw data for machine learning by cleaning, transforming, encoding, scaling, and splitting datasets.",

  tags: ["preprocessing", "cleaning", "encoding", "scaling"],

  concept: DataPreprocessingConcept,

  steps: [
    { label: "Load Dataset", icon: "📂", detail: "Load raw dataset." },
    { label: "Clean Data", icon: "🧹", detail: "Handle missing values and duplicates." },
    { label: "Encode Features", icon: "🏷️", detail: "Convert categorical features." },
    { label: "Scale Features", icon: "📏", detail: "Normalize numerical features." },
    { label: "Split Dataset", icon: "✂️", detail: "Create train and test datasets." }
  ],

  code: DataPreprocessing
},

{
  id: "exploratory-data-analysis",
  category: "Data Analysis",
  title: "Exploratory Data Analysis",
  difficulty: "Beginner",
  time: "~20 min",

  description:
    "Understand datasets through statistics and visualization before training models.",

  tags: ["eda", "visualization", "statistics"],

  concept: EDAConcept,

  steps: [
    { label: "Load Data", icon: "📂", detail: "Read dataset." },
    { label: "Summary Statistics", icon: "📊", detail: "Analyze distributions." },
    { label: "Visualization", icon: "📈", detail: "Plot charts and graphs." },
    { label: "Correlation", icon: "🔗", detail: "Identify feature relationships." }
  ],

  code: EDA
},

{
  id: "feature-engineering",
  category: "Feature Engineering",
  title: "Feature Engineering",
  difficulty: "Intermediate",
  time: "~25 min",

  description:
    "Generate and transform features to improve model performance.",

  tags: ["feature", "engineering"],

  concept: FeatureEngineeringConcept,

  steps: [
    { label: "Analyze Features", icon: "📊", detail: "Review existing features." },
    { label: "Create Features", icon: "➕", detail: "Generate derived features." },
    { label: "Select Features", icon: "🎯", detail: "Choose important variables." },
    { label: "Validate", icon: "✅", detail: "Measure feature importance." }
  ],

  code: FeatureEngineering
},

{
  id: "feature-selection",
  category: "Feature Engineering",
  title: "Feature Selection",
  difficulty: "Intermediate",
  time: "~20 min",

  description:
    "Select the most relevant features for machine learning models.",

  tags: ["feature-selection"],

  concept: FeatureSelectionConcept,

  steps: [
    { label: "Rank Features", icon: "🏆", detail: "Calculate feature importance." },
    { label: "Remove Noise", icon: "❌", detail: "Discard irrelevant features." },
    { label: "Validate", icon: "✅", detail: "Measure model performance." }
  ],

  code: FeatureSelection
},

{
  id: "model-training",
  category: "Training",
  title: "Machine Learning Training",
  difficulty: "Intermediate",
  time: "~30 min",

  description:
    "Train machine learning models using prepared datasets.",

  tags: ["training", "classification"],

  concept: ModelTrainingConcept,

  steps: [
    { label: "Choose Algorithm", icon: "🤖", detail: "Select ML algorithm." },
    { label: "Train Model", icon: "⚙️", detail: "Fit training data." },
    { label: "Validate", icon: "📈", detail: "Measure performance." },
    { label: "Save Model", icon: "💾", detail: "Persist trained model." }
  ],

  code: ModelTraining
},

{
  id: "cross-validation",
  category: "Validation",
  title: "Cross Validation",
  difficulty: "Intermediate",
  time: "~25 min",

  description:
    "Estimate model generalization using K-Fold validation.",

  tags: ["cross-validation"],

  concept: CrossValidationConcept,

  steps: [
    { label: "Split Folds", icon: "✂️", detail: "Create K folds." },
    { label: "Train", icon: "⚙️", detail: "Train on K-1 folds." },
    { label: "Validate", icon: "📊", detail: "Evaluate remaining fold." },
    { label: "Average", icon: "📈", detail: "Compute average metrics." }
  ],

  code: CrossValidation
},

{
  id: "hyperparameter-tuning",
  category: "Optimization",
  title: "Hyperparameter Optimization",
  difficulty: "Advanced",
  time: "~35 min",

  description:
    "Optimize machine learning models by searching the best hyperparameters.",

  tags: ["grid-search", "random-search"],

  concept: HyperparameterConcept,

  steps: [
    { label: "Define Search Space", icon: "🎯", detail: "Specify hyperparameters." },
    { label: "Run Search", icon: "🔍", detail: "Search candidate values." },
    { label: "Evaluate", icon: "📊", detail: "Compare models." },
    { label: "Select Best", icon: "🏆", detail: "Choose best configuration." }
  ],

  code: HyperparameterTuning
},

{
  id: "model-evaluation",
  category: "Evaluation",
  title: "Model Evaluation",
  difficulty: "Intermediate",
  time: "~25 min",

  description:
    "Evaluate machine learning models using standard metrics.",

  tags: ["evaluation", "metrics"],

  concept: ModelEvaluationConcept,

  steps: [
    { label: "Prediction", icon: "🤖", detail: "Generate predictions." },
    { label: "Metrics", icon: "📊", detail: "Calculate evaluation metrics." },
    { label: "Visualization", icon: "📈", detail: "Plot confusion matrix and ROC." },
    { label: "Interpret", icon: "🧠", detail: "Analyze results." }
  ],

  code: ModelEvaluation
},

{
  id: "model-deployment",
  category: "Deployment",
  title: "Model Deployment",
  difficulty: "Intermediate",
  time: "~30 min",

  description:
    "Deploy machine learning models for real-world inference.",

  tags: ["deployment", "serving"],

  concept: ModelDeploymentConcept,

  steps: [
    { label: "Serialize Model", icon: "💾", detail: "Save trained model." },
    { label: "Create API", icon: "🌐", detail: "Expose prediction endpoint." },
    { label: "Containerize", icon: "🐳", detail: "Package using Docker." },
    { label: "Deploy", icon: "🚀", detail: "Deploy to production." }
  ],

  code: ModelDeployment
}

];
const CATEGORIES = [
  "All",
  "Data Preparation",
  "Data Analysis",
  "Feature Engineering",
  "Training",
  "Validation",
  "Optimization",
  "Evaluation",
  "Deployment",
  "Monitoring"
];

const DIFFICULTIES = {
  Beginner: "#0F6E56",
  Intermediate: "#185FA5",
  Advanced: "#993C1D"
};

const DIFFICULTY_BG = {
  Beginner: "#E1F5EE",
  Intermediate: "#E6F1FB",
  Advanced: "#FAECE7"
};

function StepFlow({ steps }) {
  const [active, setActive] = useState(null);
  return (
    <div style={{ marginTop: 16 }}>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8, alignItems: "center" }}>
        {steps.map((step, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <button
              onClick={() => setActive(active === i ? null : i)}
              style={{
                display: "flex", alignItems: "center", gap: 6, padding: "6px 12px",
                borderRadius: 20, border: active === i ? "1.5px solid #185FA5" : "0.5px solid var(--color-border-tertiary)",
                background: active === i ? "#E6F1FB" : "var(--color-background-primary)",
                color: active === i ? "#185FA5" : "var(--color-text-primary)",
                cursor: "pointer", fontSize: 13, fontWeight: active === i ? 500 : 400,
                transition: "all 0.15s",
              }}
            >
              <span>{step.icon}</span>
              <span>{step.label}</span>
            </button>
            {i < steps.length - 1 && (
              <span style={{ color: "var(--color-text-tertiary)", fontSize: 12 }}>→</span>
            )}
          </div>
        ))}
      </div>
      {active !== null && (
        <div style={{
          marginTop: 10, padding: "10px 14px", borderRadius: 8,
          background: "var(--color-background-secondary)",
          border: "0.5px solid var(--color-border-tertiary)",
          fontSize: 13, color: "var(--color-text-secondary)", lineHeight: 1.6,
        }}>
          <span style={{ fontWeight: 500, color: "var(--color-text-primary)" }}>{steps[active].label}: </span>
          {steps[active].detail}
        </div>
      )}
    </div>
  );
}


function ContentViewer({ content }) {
  return (
    <div className="prose max-w-none h-[75vh] overflow-y-auto p-6">
      <ReactMarkdown remarkPlugins={[remarkGfm]}>
        {content}
      </ReactMarkdown>
    </div>
  );
}

function CodeBlock({ code }) {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };
  return (
    <div style={{ position: "relative", marginTop: 16 }}>
      <button
        onClick={copy}
        style={{
          position: "absolute", top: 8, right: 8, padding: "4px 10px",
          borderRadius: 6, border: "0.5px solid var(--color-border-secondary)",
          background: "var(--color-background-secondary)", cursor: "pointer",
          fontSize: 12, color: "var(--color-text-secondary)", zIndex: 1,
        }}
      >
        {copied ? "✓ Copied" : "Copy"}
      </button>
      <pre style={{
        margin: 0, padding: "14px 16px", borderRadius: 10, overflowX: "auto",
        background: "var(--color-background-secondary)",
        border: "0.5px solid var(--color-border-tertiary)",
        fontSize: 12, lineHeight: 1.65, fontFamily: "var(--font-mono)",
        color: "var(--color-text-primary)", whiteSpace: "pre",
      }}>
        <code>{code}</code>
      </pre>
    </div>
  );
}

function RecipeCard({ recipe, onSelect, selected }) {
  return (
    <div
      onClick={() => onSelect(recipe)}
      style={{
        padding: "16px 18px", borderRadius: 12, cursor: "pointer",
        border: selected ? "1.5px solid #185FA5" : "0.5px solid var(--color-border-tertiary)",
        background: selected ? "#061320" : "var(--color-background-primary)",
        transition: "all 0.15s",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 6 }}>
        <span style={{ fontSize: 13, color: "var(--color-text-secondary)", fontWeight: 400 }}>
          {recipe.category}
        </span>
        <span style={{
          fontSize: 11, padding: "2px 8px", borderRadius: 20, fontWeight: 500,
          background: DIFFICULTY_BG[recipe.difficulty], color: DIFFICULTIES[recipe.difficulty],
        }}>
          {recipe.difficulty}
        </span>
      </div>
      <div style={{ fontWeight: 500, fontSize: 15, marginBottom: 4, color: "var(--color-text-primary)" }}>
        {recipe.title}
      </div>
      <div style={{ fontSize: 13, color: "var(--color-text-secondary)", lineHeight: 1.5 }}>
        {recipe.description}
      </div>
      <div style={{ marginTop: 10, display: "flex", gap: 6, flexWrap: "wrap" }}>
        {recipe.tags.map((t) => (
          <span key={t} style={{
            fontSize: 11, padding: "2px 8px", borderRadius: 20,
            background: "var(--color-background-tertiary)",
            color: "var(--color-text-secondary)", border: "0.5px solid var(--color-border-tertiary)",
          }}>
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}

function RecipeDetail({ recipe }) {
  const [tab, setTab] = useState("steps");
  return (
    <div style={{ padding: "24px", borderRadius: 14, background: "var(--color-background-primary)", border: "0.5px solid var(--color-border-tertiary)" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 4 }}>
        <div>
          <span style={{ fontSize: 12, color: "var(--color-text-tertiary)" }}>{recipe.category}</span>
          <h2 style={{ margin: "4px 0 6px", fontSize: 22, fontWeight: 500 }}>{recipe.title}</h2>
        </div>
        <div style={{ display: "flex", gap: 8, alignItems: "center", paddingTop: 4 }}>
          <span style={{
            fontSize: 12, padding: "3px 10px", borderRadius: 20, fontWeight: 500,
            background: DIFFICULTY_BG[recipe.difficulty], color: DIFFICULTIES[recipe.difficulty],
          }}>{recipe.difficulty}</span>
          <span style={{ fontSize: 12, color: "var(--color-text-tertiary)" }}>⏱ {recipe.time}</span>
        </div>
      </div>
      <p style={{ margin: "0 0 20px", color: "var(--color-text-secondary)", fontSize: 14, lineHeight: 1.6 }}>
        {recipe.description}
      </p>

      <div style={{ display: "flex", gap: 4, marginBottom: 18, borderBottom: "0.5px solid var(--color-border-tertiary)", paddingBottom: 0 }}>
        {["steps", "code", "concept"].map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            style={{
              padding: "8px 16px", border: "none", background: "none", cursor: "pointer",
              fontSize: 14, fontWeight: tab === t ? 500 : 400,
              color: tab === t ? "var(--color-text-primary)" : "var(--color-text-secondary)",
              borderBottom: tab === t ? "2px solid #185FA5" : "2px solid transparent",
              marginBottom: -1, transition: "all 0.12s",
            }}
          >
            {t === "steps" ? "Pipeline Steps" : t === "code" ? "Code" : "Concept"}
          </button>
        ))}
      </div>
      
      {tab === "steps" && <StepFlow steps={recipe.steps} />}
      {tab === "code" && <CodeBlock code={recipe.code} />}
      {tab === "concept" && <ContentViewer content={recipe.concept} />}
    </div>
  );
}

function Sidebar({ recipes, selected, onSelect, category, setCategory, search, setSearch }) {
  const filtered = recipes.filter((r) => {
    const matchCat = category === "All" || r.category === category;
    const matchSearch = r.title.toLowerCase().includes(search.toLowerCase()) ||
      r.tags.some((t) => t.toLowerCase().includes(search.toLowerCase()));
    return matchCat && matchSearch;
  });

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%", gap: 0 }}>
      <div style={{ padding: "0 0 16px" }}>
        <input
          type="text"
          placeholder="Search recipes…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            width: "100%", boxSizing: "border-box", padding: "8px 12px",
            borderRadius: 8, border: "0.5px solid var(--color-border-secondary)",
            background: "var(--color-background-secondary)",
            color: "var(--color-text-primary)", fontSize: 13,
          }}
        />
      </div>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 16 }}>
        {CATEGORIES.map((c) => (
          <button
            key={c}
            onClick={() => setCategory(c)}
            style={{
              padding: "4px 12px", borderRadius: 20, fontSize: 12, cursor: "pointer",
              border: category === c ? "1.5px solid #185FA5" : "0.5px solid var(--color-border-tertiary)",
              background: category === c ? "#E6F1FB" : "var(--color-background-primary)",
              color: category === c ? "#185FA5" : "var(--color-text-secondary)",
              fontWeight: category === c ? 500 : 400,
            }}
          >
            {c}
          </button>
        ))}
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 10, overflowY: "auto", flex: 1 }}>
        {filtered.length === 0 ? (
          <div style={{ color: "var(--color-text-tertiary)", fontSize: 13, padding: "12px 0" }}>No recipes found.</div>
        ) : filtered.map((r) => (
          <RecipeCard key={r.id} recipe={r} onSelect={onSelect} selected={selected?.id === r.id} />
        ))}
      </div>
    </div>
  );
}

function Header() {
  return (
    <div style={{
      padding: "20px 32px 16px",
      borderBottom: "0.5px solid var(--color-border-tertiary)",
      display: "flex", alignItems: "center", gap: 16,
    }}>
      <div style={{
        width: 40, height: 40, borderRadius: 10,
        background: "#E6F1FB", display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: 20,
      }}>
        📚
      </div>
      <div>
        <h1 style={{ margin: 0, fontSize: 20, fontWeight: 500, letterSpacing: "-0.3px" }}>RAG Cookbook</h1>
        <p style={{ margin: 0, fontSize: 13, color: "var(--color-text-secondary)" }}>
          End-to-end retrieval-augmented generation recipes
        </p>
      </div>
      <div style={{ marginLeft: "auto", display: "flex", gap: 20 }}>
        {[
          { label: "Recipes", value: RECIPES.length },
          { label: "Patterns", value: CATEGORIES.length - 1 },
        ].map(({ label, value }) => (
          <div key={label} style={{ textAlign: "center" }}>
            <div style={{ fontSize: 18, fontWeight: 500 }}>{value}</div>
            <div style={{ fontSize: 11, color: "var(--color-text-tertiary)" }}>{label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function App() {
  const [selected, setSelected] = useState(RECIPES[0]);
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");

  return (
    <div style={{
      display: "flex", flexDirection: "column",
      height: "100vh", fontFamily: "var(--font-sans, system-ui, sans-serif)",
      // background: "var(--color-background-tertiary, radial-gradient(circle at top, #0f172a, #020617);)",
      background: "var(--color-background-tertiary, radial-gradient(circle at top, #0f172a, #020617);)",
      color: "var(--color-text-primary)",
    }}>
      <Header />
      <div style={{ display: "flex", flex: 1, overflow: "hidden" }}>
        <div style={{
          width: 320, minWidth: 260, padding: "20px 20px",
          borderRight: "0.5px solid var(--color-border-tertiary)",
          background: "var(--color-background-primary)",
          overflowY: "auto",
        }}>
          <Sidebar
            recipes={RECIPES}
            selected={selected}
            onSelect={setSelected}
            category={category}
            setCategory={setCategory}
            search={search}
            setSearch={setSearch}
          />
        </div>
        <div style={{ flex: 1, overflowY: "auto", padding: "24px 28px" }}>
          {selected ? (
            <RecipeDetail recipe={selected} />
          ) : (
            <div style={{ color: "var(--color-text-tertiary)", padding: 40, textAlign: "center" }}>
              Select a recipe to get started
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
