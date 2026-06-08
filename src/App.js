import React from 'react';

import { useState } from "react";

// ── DATA ────────────────────────────────────────────────────────────────────

const weeks = [
  {
    range: "Weeks 1–4", theme: "Build the Foundation", accent: "#2E7D32", icon: "🌱",
    workouts: [
      { day: "Mon", label: "Full Body Strength", detail: "3 sets × 10 reps — Squat, Push-up, Row, Hip Hinge" },
      { day: "Tue", label: "Active Recovery", detail: "20-min walk + full-body stretch" },
      { day: "Wed", label: "Cardio Base", detail: "20–25 min moderate-pace cardio of choice" },
      { day: "Thu", label: "Full Body Strength", detail: "Same as Monday — focus on form" },
      { day: "Fri", label: "Core & Mobility", detail: "Plank variations, bird-dog, cat-cow, hip flexor stretch" },
      { day: "Sat", label: "Light Activity", detail: "Walk, swim, yoga, or leisure sport" },
      { day: "Sun", label: "Rest", detail: "Full rest — sleep is training too" },
    ],
    nutrition: [
      "Start with 3 balanced meals per day — no skipping",
      "Fill half your plate with vegetables at lunch & dinner",
      "Drink at least 2L of water daily",
      "Reduce ultra-processed snacks to 1× per day max",
    ],
    goal: "Build consistency. Don't chase intensity — chase showing up.",
  },
  {
    range: "Weeks 5–8", theme: "Build the Strength", accent: "#E65100", icon: "🔥",
    workouts: [
      { day: "Mon", label: "Upper Body Strength", detail: "4×8 — Push (press, dips) + Pull (rows, chin-up assist)" },
      { day: "Tue", label: "Lower Body Strength", detail: "4×8 — Goblet squat, Romanian deadlift, lunges" },
      { day: "Wed", label: "Cardio Intervals", detail: "25–30 min — alternate 1 min fast / 2 min easy" },
      { day: "Thu", label: "Upper Body Strength", detail: "Repeat Monday with slight weight increase" },
      { day: "Fri", label: "Lower Body + Core", detail: "Repeat Tuesday + 10-min core finisher" },
      { day: "Sat", label: "Active Recovery", detail: "Yoga flow or 30-min walk" },
      { day: "Sun", label: "Rest", detail: "Prioritise sleep 7–9 hours" },
    ],
    nutrition: [
      "Add a quality protein source to every meal (chicken, eggs, fish, tofu, legumes)",
      "Eat within 1–2 hours post-workout for recovery",
      "Reduce liquid calories — swap sugary drinks for water or unsweetened options",
      "Prep 2 meals ahead on Sunday to avoid decision fatigue",
    ],
    goal: "Progressive overload starts here. Add small weight or reps each week.",
  },
  {
    range: "Weeks 9–12", theme: "Level Up & Lock In", accent: "#4527A0", icon: "⚡",
    workouts: [
      { day: "Mon", label: "Push Day", detail: "5×5 Bench / OHP — superset with tricep + shoulder work" },
      { day: "Tue", label: "Pull Day", detail: "5×5 Rows / Lat Pulldown — superset with bicep work" },
      { day: "Wed", label: "Leg Day", detail: "5×5 Squat / Deadlift — add calf raises + jumps" },
      { day: "Thu", label: "HIIT Cardio", detail: "20 min — 8 rounds: 30s on / 20s off full effort" },
      { day: "Fri", label: "Full Body Circuit", detail: "5 rounds: Burpees, KB Swings, Push-ups, Jump Squats" },
      { day: "Sat", label: "Active Recovery", detail: "Foam roll, stretch, light walk" },
      { day: "Sun", label: "Rest", detail: "Recovery is where results are made" },
    ],
    nutrition: [
      "Track protein intake — aim for 1.6–2g per kg of bodyweight",
      "Time carbs around workouts for energy and recovery",
      "Meal prep 3+ meals per week — reduce reliance on takeout",
      "Start taking stock: how do your clothes fit? Energy levels? Sleep quality?",
    ],
    goal: "Test your limits, compare to Week 1. You've built a new baseline.",
  },
];

const tips = [
  { icon: "💧", title: "Hydration", text: "2–3L of water daily. More on training days. Before coffee, drink water." },
  { icon: "😴", title: "Sleep", text: "7–9 hours. Growth happens at rest — not in the gym." },
  { icon: "📏", title: "Progress Tracking", text: "Take a photo and measurements on Day 1, Week 6, and Week 12." },
  { icon: "🧠", title: "Mindset", text: "Miss a day? Pick back up tomorrow. Consistency > perfection." },
  { icon: "🍽️", title: "Protein First", text: "Build every meal around a protein source. Everything else fills in." },
  { icon: "📵", title: "Rest Days", text: "Rest is part of the programme. Do not skip it to 'catch up'." },
];

const mitoFoods = {
  eat: [
    { food: "Wild Salmon & Fatty Fish", why: "Rich in omega-3s + CoQ10 — fuel for mitochondrial membranes" },
    { food: "Blueberries & Dark Berries", why: "Anthocyanins reduce oxidative stress on mitochondria" },
    { food: "Broccoli & Cruciferous Veg", why: "Sulforaphane activates mitochondrial biogenesis" },
    { food: "Eggs (whole)", why: "Choline + B vitamins critical for energy metabolism" },
    { food: "Leafy Greens (spinach, kale)", why: "Magnesium — cofactor in 300+ mitochondrial enzyme reactions" },
    { food: "Dark Chocolate (85%+)", why: "Flavanols improve mitochondrial function + blood flow" },
    { food: "Green Tea / Matcha", why: "EGCG supports mitochondrial biogenesis via AMPK pathway" },
    { food: "Grass-Fed Beef / Liver", why: "CoQ10, B12, iron — direct mitochondrial fuel cofactors" },
    { food: "Avocado", why: "Healthy fats + glutathione precursors protect mitochondria" },
    { food: "Nuts & Seeds (walnuts, chia)", why: "Alpha-lipoic acid + manganese — antioxidant defence" },
    { food: "Turmeric + Black Pepper", why: "Curcumin reduces mitochondrial inflammation" },
    { food: "Extra Virgin Olive Oil", why: "Oleocanthal mimics mitochondria-protective ibuprofen effects" },
  ],
  minimise: [
    { food: "Ultra-Processed Foods", why: "Seed oils + additives trigger mitochondrial inflammation" },
    { food: "Refined Sugar & Syrups", why: "Glucose spikes create reactive oxygen species that damage mitochondria" },
    { food: "Industrial Seed Oils (canola, soy)", why: "Oxidised linoleic acid embeds in mitochondrial membranes" },
    { food: "Alcohol", why: "Directly impairs mitochondrial membrane potential and ATP production" },
    { food: "Excessive Caffeine", why: "Chronic high intake dysregulates mitochondrial calcium signalling" },
    { food: "Processed Deli Meats", why: "Nitrites + preservatives increase oxidative mitochondrial stress" },
    { food: "Artificial Sweeteners", why: "Aspartame/sucralose linked to mitochondrial dysfunction in gut cells" },
  ],
};

const calorieExamples = [
  {
    goal: "Fat Loss (Deficit)",
    accent: "#E65100",
    icon: "📉",
    example: "Target: 70kg → Current: 82kg",
    tdee: 2400,
    target: 1900,
    deficit: 500,
    weekly: "~0.5kg/week loss",
    macros: { protein: "160g", carbs: "190g", fat: "64g" },
    notes: "500 kcal/day deficit = ~0.45kg/week fat loss. Never go below 1,200 kcal (women) or 1,500 kcal (men).",
  },
  {
    goal: "Muscle Gain (Bulk)",
    accent: "#1565C0",
    icon: "📈",
    example: "Target: 85kg → Current: 75kg",
    tdee: 2600,
    target: 3000,
    deficit: -400,
    weekly: "~0.25–0.5kg/week gain",
    macros: { protein: "185g", carbs: "350g", fat: "85g" },
    notes: "Lean bulk = +200–400 kcal/day surplus. Minimises fat gain while building muscle.",
  },
  {
    goal: "Body Recomposition",
    accent: "#2E7D32",
    icon: "⚖️",
    example: "Target: maintain 75kg, change shape",
    tdee: 2300,
    target: 2300,
    deficit: 0,
    weekly: "Scale unchanged, body shape shifts",
    macros: { protein: "175g", carbs: "230g", fat: "70g" },
    notes: "Eat at maintenance but high protein. Best for beginners — lose fat and gain muscle simultaneously.",
  },
];

const macroGuide = [
  {
    macro: "Protein", icon: "🥩", color: "#C8A03C", cal: "4 kcal/g",
    range: "1.6–2.2g per kg bodyweight",
    role: "Builds & repairs muscle, keeps you full, highest thermic effect",
    sources: ["Chicken breast", "Eggs", "Fish", "Greek yoghurt", "Whey protein", "Tofu", "Lentils"],
    tip: "Prioritise this first. If you hit nothing else, hit your protein.",
  },
  {
    macro: "Carbohydrates", icon: "🌾", color: "#E65100", cal: "4 kcal/g",
    range: "2–4g per kg bodyweight (training days higher)",
    role: "Primary fuel for high-intensity training, replenishes glycogen",
    sources: ["Rice", "Oats", "Sweet potato", "Fruit", "Pasta", "Sourdough bread", "Quinoa"],
    tip: "Time carbs around workouts — pre for energy, post for recovery.",
  },
  {
    macro: "Fats", icon: "🥑", color: "#4527A0", cal: "9 kcal/g",
    range: "0.8–1.2g per kg bodyweight",
    role: "Hormone production, fat-soluble vitamins (A,D,E,K), joint health",
    sources: ["Avocado", "Olive oil", "Eggs", "Nuts", "Fatty fish", "Full-fat dairy", "Dark chocolate"],
    tip: "Don't fear fat. Fear trans fats and excess seed oils.",
  },
];

const calorieMethodSteps = [
  {
    step: "1", title: "Know Your Numbers", icon: "🔢",
    content: "Use the Mifflin-St Jeor formula to estimate your TDEE (Total Daily Energy Expenditure). Multiply your BMR by an activity factor: Sedentary ×1.2, Light Activity ×1.375, Moderate ×1.55, Very Active ×1.725.",
    example: "70kg male, 175cm, 30yrs, moderately active → BMR ~1,750 kcal × 1.55 = 2,712 kcal TDEE"
  },
  {
    step: "2", title: "Weigh & Measure (First 2 Weeks)", icon: "⚖️",
    content: "Use a digital kitchen scale. Weigh ingredients raw before cooking. Log everything — oils, sauces, drinks included. This phase builds intuition for portion sizes.",
    example: "150g raw chicken ≠ 150g cooked chicken. Raw weight is always more accurate."
  },
  {
    step: "3", title: "Use a Tracking App", icon: "📱",
    content: "Log in MyFitnessPal, Cronometer, or Nutracheck. Scan barcodes for packaged food. Search database for whole foods. Set your daily calorie + macro targets in settings.",
    example: "Cronometer is best for micronutrient tracking. MyFitnessPal has the largest food database."
  },
  {
    step: "4", title: "Learn Hand Portioning (Long Term)", icon: "✋",
    content: "Once you've tracked for 4–6 weeks, transition to hand portions for sustainability. No scale needed for everyday eating.",
    example: "Protein = 1 palm | Carbs = 1 cupped hand | Fats = 1 thumb | Veg = 1 fist"
  },
  {
    step: "5", title: "Adjust Weekly Based on Results", icon: "📊",
    content: "Weigh yourself daily, take the weekly average. If weight isn't moving after 2 weeks, adjust calories by 100–150 kcal up or down. Don't adjust based on a single day.",
    example: "Week avg: 80.2kg → Week 2 avg: 80.1kg → Deficit isn't working, reduce by 150 kcal"
  },
];

const checkInItems = [
  {
    category: "Body", icon: "📏", color: "#C8A03C",
    checks: [
      { q: "What did the scale average this week?", action: "If no change in 2 weeks → adjust calories ±150 kcal" },
      { q: "How do clothes feel — tighter, same, looser?", action: "Looser despite scale = losing fat, gaining muscle. Trust it." },
      { q: "Any unusual soreness or joint pain?", action: "Yes → reduce intensity, add mobility work, check sleep" },
    ]
  },
  {
    category: "Energy & Recovery", icon: "⚡", color: "#2E7D32",
    checks: [
      { q: "Average sleep quality this week (1–10)?", action: "Below 6 → prioritise sleep over extra training sessions" },
      { q: "Energy levels mid-afternoon — crash or steady?", action: "Crash = likely undereating carbs or skipping lunch" },
      { q: "Did you recover between sessions?", action: "Still sore by next session → add a rest day, eat more protein" },
    ]
  },
  {
    category: "Nutrition", icon: "🍽️", color: "#E65100",
    checks: [
      { q: "Did you hit protein target most days?", action: "No → add a shake, more eggs, or Greek yoghurt as snacks" },
      { q: "How many ultra-processed meals this week?", action: "More than 3 → meal prep Sunday to reduce decision fatigue" },
      { q: "Water intake — consistent 2L+?", action: "No → set a phone reminder every 2 hours to drink" },
    ]
  },
  {
    category: "Training", icon: "🏋️", color: "#4527A0",
    checks: [
      { q: "Did you complete all scheduled sessions?", action: "Missed 2+ → examine barrier (time, motivation, soreness?)" },
      { q: "Were any exercises getting easier?", action: "Yes → increase weight by smallest available increment" },
      { q: "Any exercises that felt unsafe or wrong?", action: "Yes → watch a form video, reduce weight, ask for guidance" },
    ]
  },
  {
    category: "Mindset", icon: "🧠", color: "#888",
    checks: [
      { q: "Overall mood and stress level this week?", action: "High stress → cortisol raises water retention, don't panic at scale" },
      { q: "Did you celebrate any small wins?", action: "Acknowledge progress, no matter how small. It compounds." },
      { q: "Are you enjoying the process?", action: "No → switch one exercise you hate for one you enjoy" },
    ]
  },
];

// ── SHARED STYLES ────────────────────────────────────────────────────────────
const gold = "#C8A03C";
const dark = "#0D0D0D";
const card = { background: "#161616", border: "1px solid #222", borderRadius: "2px", padding: "24px 28px" };
const sectionHead = { fontSize: "11px", letterSpacing: "5px", textTransform: "uppercase", color: "#666", marginBottom: "16px", marginTop: "48px" };

// ── COMPONENTS ───────────────────────────────────────────────────────────────

function SectionLabel({ children }) {
  return <h2 style={sectionHead}>{children}</h2>;
}

function Card({ children, style = {} }) {
  return <div style={{ ...card, ...style }}>{children}</div>;
}

function TabBar({ tabs, active, onChange, accent }) {
  return (
    <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginBottom: "20px" }}>
      {tabs.map((t, i) => (
        <button key={i} onClick={() => onChange(i)} style={{
          padding: "8px 18px", borderRadius: "2px", cursor: "pointer",
          border: active === i ? `2px solid ${accent || gold}` : "2px solid #2a2a2a",
          background: active === i ? (accent || gold) : "transparent",
          color: active === i ? "#0D0D0D" : "#888",
          fontSize: "11px", letterSpacing: "2px", textTransform: "uppercase",
          fontFamily: "Georgia, serif", transition: "all 0.15s",
        }}>{t}</button>
      ))}
    </div>
  );
}

// ── HABIT TRACKER ────────────────────────────────────────────────────────────
const habitDays = ["M","T","W","T","F","S","S"];
const habitList = [
  "💧 2L+ water", "🥩 Hit protein", "🏋️ Trained / Active", "😴 7+ hrs sleep",
  "🥦 Vegetables at 2 meals", "📵 No UPF snacks", "🧘 5-min stretch/mobility", "📝 Logged meals",
];

function HabitTracker() {
  const [checked, setChecked] = useState({});
  const toggle = (h, d) => {
    const k = `${h}-${d}`;
    setChecked(prev => ({ ...prev, [k]: !prev[k] }));
  };
  return (
    <div style={{ overflowX: "auto" }}>
      <table style={{ width: "100%", borderCollapse: "collapse", minWidth: "520px" }}>
        <thead>
          <tr>
            <th style={{ textAlign: "left", padding: "8px 12px", fontSize: "11px", color: "#555", letterSpacing: "2px", width: "200px" }}>HABIT</th>
            {habitDays.map((d, i) => (
              <th key={i} style={{ textAlign: "center", padding: "8px 6px", fontSize: "11px", color: "#555", letterSpacing: "1px" }}>{d}</th>
            ))}
            <th style={{ textAlign: "center", padding: "8px 6px", fontSize: "11px", color: "#555" }}>%</th>
          </tr>
        </thead>
        <tbody>
          {habitList.map((habit, hi) => {
            const count = habitDays.filter((_, di) => checked[`${hi}-${di}`]).length;
            const pct = Math.round((count / 7) * 100);
            return (
              <tr key={hi} style={{ borderTop: "1px solid #1e1e1e" }}>
                <td style={{ padding: "10px 12px", fontSize: "12px", color: "#ccc" }}>{habit}</td>
                {habitDays.map((_, di) => {
                  const on = checked[`${hi}-${di}`];
                  return (
                    <td key={di} style={{ textAlign: "center", padding: "10px 6px" }}>
                      <button onClick={() => toggle(hi, di)} style={{
                        width: "26px", height: "26px", borderRadius: "50%", cursor: "pointer",
                        border: on ? `2px solid ${gold}` : "2px solid #333",
                        background: on ? gold : "transparent",
                        color: on ? "#0D0D0D" : "transparent",
                        fontSize: "12px", display: "inline-flex", alignItems: "center", justifyContent: "center",
                        transition: "all 0.15s",
                      }}>✓</button>
                    </td>
                  );
                })}
                <td style={{ textAlign: "center", padding: "10px 6px" }}>
                  <span style={{
                    fontSize: "11px", fontWeight: "bold",
                    color: pct >= 70 ? "#2E7D32" : pct >= 40 ? gold : "#E65100",
                  }}>{pct}%</span>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <p style={{ fontSize: "11px", color: "#555", marginTop: "12px", fontStyle: "italic" }}>
        Tap circles to mark completion. Reset each new week.
      </p>
    </div>
  );
}

// ── WORKOUT LOG ──────────────────────────────────────────────────────────────
const logTemplate = [
  { exercise: "Squat", sets: 3, reps: 10 },
  { exercise: "Push-up / Bench", sets: 3, reps: 10 },
  { exercise: "Row", sets: 3, reps: 10 },
  { exercise: "Hip Hinge / Deadlift", sets: 3, reps: 10 },
  { exercise: "Plank", sets: 3, reps: "30s" },
];

function WorkoutLog() {
  const [logs, setLogs] = useState(
    logTemplate.map(e => ({ ...e, weight: "", notes: "" }))
  );
  const [saved, setSaved] = useState(false);

  const update = (i, field, val) => {
    setLogs(prev => prev.map((l, idx) => idx === i ? { ...l, [field]: val } : l));
    setSaved(false);
  };

  const addRow = () => setLogs(prev => [...prev, { exercise: "", sets: "", reps: "", weight: "", notes: "" }]);

  return (
    <div>
      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", minWidth: "560px" }}>
          <thead>
            <tr style={{ borderBottom: "1px solid #2a2a2a" }}>
              {["Exercise", "Sets", "Reps", "Weight (kg)", "Notes"].map(h => (
                <th key={h} style={{ textAlign: "left", padding: "8px 10px", fontSize: "10px", letterSpacing: "2px", color: "#555", textTransform: "uppercase" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {logs.map((row, i) => (
              <tr key={i} style={{ borderBottom: "1px solid #1a1a1a" }}>
                {["exercise","sets","reps","weight","notes"].map(field => (
                  <td key={field} style={{ padding: "6px 8px" }}>
                    <input
                      value={row[field]}
                      onChange={e => update(i, field, e.target.value)}
                      placeholder={field === "exercise" ? "Exercise name" : field === "notes" ? "How did it feel?" : "—"}
                      style={{
                        background: "transparent", border: "none", borderBottom: "1px solid #2a2a2a",
                        color: "#ddd", fontSize: "13px", padding: "4px 2px", width: "100%",
                        outline: "none", fontFamily: "Georgia, serif",
                      }}
                    />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div style={{ display: "flex", gap: "10px", marginTop: "14px", flexWrap: "wrap" }}>
        <button onClick={addRow} style={{
          padding: "8px 18px", background: "transparent", border: "1px solid #333",
          color: "#888", fontSize: "11px", letterSpacing: "2px", cursor: "pointer",
          textTransform: "uppercase", fontFamily: "Georgia, serif",
        }}>+ Add Exercise</button>
        <button onClick={() => setSaved(true)} style={{
          padding: "8px 18px", background: gold, border: "none",
          color: "#0D0D0D", fontSize: "11px", letterSpacing: "2px", cursor: "pointer",
          textTransform: "uppercase", fontFamily: "Georgia, serif", fontWeight: "bold",
        }}>{saved ? "✓ Saved" : "Save Session"}</button>
      </div>
      {saved && <p style={{ color: "#2E7D32", fontSize: "12px", marginTop: "8px", fontStyle: "italic" }}>Session logged. Great work — rest well tonight.</p>}
    </div>
  );
}

// ── WEEKLY CHECK-IN ──────────────────────────────────────────────────────────
function WeeklyCheckIn() {
  const [answered, setAnswered] = useState({});
  const toggle = (ci, qi) => {
    const k = `${ci}-${qi}`;
    setAnswered(prev => ({ ...prev, [k]: !prev[k] }));
  };
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
      {checkInItems.map((cat, ci) => (
        <div key={ci} style={{ ...card, borderLeft: `3px solid ${cat.color}` }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "14px" }}>
            <span style={{ fontSize: "18px" }}>{cat.icon}</span>
            <span style={{ fontSize: "11px", letterSpacing: "3px", textTransform: "uppercase", color: cat.color }}>{cat.category}</span>
          </div>
          {cat.checks.map((c, qi) => {
            const on = answered[`${ci}-${qi}`];
            return (
              <div key={qi} style={{ borderTop: qi === 0 ? "none" : "1px solid #1e1e1e", paddingTop: qi === 0 ? 0 : "12px", marginTop: qi === 0 ? 0 : "12px" }}>
                <div style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
                  <button onClick={() => toggle(ci, qi)} style={{
                    width: "22px", height: "22px", borderRadius: "50%", flexShrink: 0,
                    border: on ? `2px solid ${cat.color}` : "2px solid #333",
                    background: on ? cat.color : "transparent",
                    cursor: "pointer", marginTop: "2px", transition: "all 0.15s",
                  }} />
                  <div>
                    <p style={{ margin: "0 0 4px", fontSize: "13px", color: "#ddd", lineHeight: 1.5 }}>
                      {c.q}
                    </p>
                    {on && (
                      <p style={{ margin: 0, fontSize: "12px", color: cat.color, fontStyle: "italic", lineHeight: 1.5 }}>
                        → {c.action}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ))}
      <p style={{ fontSize: "11px", color: "#555", fontStyle: "italic" }}>
        Tick each question. Your personalised action appears when you do. Review every Sunday.
      </p>
    </div>
  );
}

// ── MAIN APP ─────────────────────────────────────────────────────────────────
const NAV = [
  "12-Week Plan", "Mito Nutrition", "Calories & Bulking",
  "Macros", "Calorie Guide", "Habit Tracker", "Workout Log", "Weekly Check-In"
];

export default function FitnessGuide() {
  const [nav, setNav] = useState(0);
  const [activePhase, setActivePhase] = useState(0);
  const [expandedDay, setExpandedDay] = useState(null);
  const [mitoTab, setMitoTab] = useState(0);
  const [calTab, setCalTab] = useState(0);
  const [macroTab, setMacroTab] = useState(0);
  const [calMethodStep, setCalMethodStep] = useState(0);

  const phase = weeks[activePhase];

  return (
    <div style={{ fontFamily: "Georgia, 'Times New Roman', serif", background: dark, minHeight: "100vh", color: "#F5F0E8" }}>

      {/* TOP HEADER */}
      <div style={{
        background: "linear-gradient(135deg, #1a1a1a 0%, #0D0D0D 100%)",
        borderBottom: "1px solid #222", padding: "32px 24px 0", textAlign: "center",
      }}>
        <div style={{ background: `linear-gradient(135deg, ${gold}, #E8C060)`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", fontSize: "10px", letterSpacing: "5px", textTransform: "uppercase", marginBottom: "8px" }}>
          Tier 1 — Self-Guided Programme
        </div>
        <h1 style={{ fontSize: "clamp(24px,5vw,44px)", fontWeight: "400", margin: "0 0 4px", letterSpacing: "-1px" }}>
          Your 12-Week <span style={{ background: `linear-gradient(135deg, ${gold}, #E8C060)`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Kickstart Guide</span>
        </h1>
        <p style={{ color: "#666", fontSize: "13px", margin: "0 0 24px", fontStyle: "italic" }}>Everything you need. Nothing you don't.</p>

        {/* NAV */}
        <div style={{ display: "flex", gap: "0", overflowX: "auto", borderTop: "1px solid #1e1e1e", justifyContent: "flex-start" }}>
          {NAV.map((n, i) => (
            <button key={i} onClick={() => setNav(i)} style={{
              padding: "12px 16px", background: "transparent", border: "none",
              borderBottom: nav === i ? `2px solid ${gold}` : "2px solid transparent",
              color: nav === i ? gold : "#666", fontSize: "11px", letterSpacing: "1.5px",
              textTransform: "uppercase", cursor: "pointer", whiteSpace: "nowrap",
              fontFamily: "Georgia, serif", transition: "all 0.15s",
            }}>{n}</button>
          ))}
        </div>
      </div>

      {/* CONTENT */}
      <div style={{ maxWidth: "800px", margin: "0 auto", padding: "0 20px 60px" }}>

        {/* ── TAB 0: 12-WEEK PLAN ── */}
        {nav === 0 && (
          <>
            <SectionLabel>Select Phase</SectionLabel>
            <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", marginBottom: "24px" }}>
              {weeks.map((w, i) => (
                <button key={i} onClick={() => { setActivePhase(i); setExpandedDay(null); }} style={{
                  padding: "10px 20px", borderRadius: "2px", cursor: "pointer",
                  border: activePhase === i ? `2px solid ${w.accent}` : "2px solid #333",
                  background: activePhase === i ? w.accent : "transparent",
                  color: activePhase === i ? "#fff" : "#888",
                  fontSize: "11px", letterSpacing: "2px", textTransform: "uppercase",
                  fontFamily: "Georgia, serif",
                }}>{w.icon} {w.range}</button>
              ))}
            </div>

            <Card style={{ borderLeft: `4px solid ${phase.accent}`, borderColor: `${phase.accent}33` }}>
              <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                <span style={{ fontSize: "28px" }}>{phase.icon}</span>
                <div>
                  <div style={{ fontSize: "10px", letterSpacing: "4px", color: phase.accent, textTransform: "uppercase", marginBottom: "2px" }}>{phase.range}</div>
                  <div style={{ fontSize: "20px" }}>{phase.theme}</div>
                </div>
              </div>
              <p style={{ marginTop: "14px", color: "#aaa", fontSize: "13px", fontStyle: "italic", borderTop: "1px solid #2a2a2a", paddingTop: "14px" }}>🎯 {phase.goal}</p>
            </Card>

            <SectionLabel>Weekly Schedule</SectionLabel>
            <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
              {phase.workouts.map((w, i) => (
                <div key={i} onClick={() => setExpandedDay(expandedDay === i ? null : i)} style={{
                  background: expandedDay === i ? "#1e1e1e" : "#161616",
                  border: expandedDay === i ? `1px solid ${phase.accent}55` : "1px solid #222",
                  borderRadius: "2px", padding: "12px 18px", cursor: "pointer",
                }}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <div style={{ display: "flex", gap: "16px", alignItems: "center" }}>
                      <span style={{ fontSize: "10px", letterSpacing: "2px", color: phase.accent, textTransform: "uppercase", minWidth: "24px", fontWeight: "bold" }}>{w.day}</span>
                      <span style={{ fontSize: "14px" }}>{w.label}</span>
                    </div>
                    <span style={{ color: "#555", transition: "transform 0.2s", transform: expandedDay === i ? "rotate(45deg)" : "none", display: "inline-block" }}>+</span>
                  </div>
                  {expandedDay === i && <p style={{ margin: "10px 0 0", paddingTop: "10px", borderTop: "1px solid #2a2a2a", color: "#aaa", fontSize: "13px", fontStyle: "italic" }}>{w.detail}</p>}
                </div>
              ))}
            </div>

            <SectionLabel>Nutrition Focus</SectionLabel>
            <Card>
              {phase.nutrition.map((n, i) => (
                <div key={i} style={{ display: "flex", gap: "12px", padding: "10px 0", borderBottom: i < phase.nutrition.length - 1 ? "1px solid #1e1e1e" : "none" }}>
                  <span style={{ color: phase.accent, flexShrink: 0 }}>✓</span>
                  <span style={{ color: "#ccc", fontSize: "14px", lineHeight: 1.6 }}>{n}</span>
                </div>
              ))}
            </Card>

            <SectionLabel>Golden Rules</SectionLabel>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: "10px" }}>
              {tips.map((t, i) => (
                <div key={i} style={{ ...card, padding: "18px" }}>
                  <div style={{ fontSize: "20px", marginBottom: "6px" }}>{t.icon}</div>
                  <div style={{ fontSize: "10px", letterSpacing: "2px", textTransform: "uppercase", color: gold, marginBottom: "4px" }}>{t.title}</div>
                  <div style={{ color: "#999", fontSize: "12px", lineHeight: 1.6 }}>{t.text}</div>
                </div>
              ))}
            </div>
          </>
        )}

        {/* ── TAB 1: MITOCHONDRIAL NUTRITION ── */}
        {nav === 1 && (
          <>
            <SectionLabel>Mitochondrial Health & Food</SectionLabel>
            <Card style={{ marginBottom: "16px" }}>
              <p style={{ margin: 0, color: "#aaa", fontSize: "13px", lineHeight: 1.8 }}>
                Your mitochondria are the energy factories in every cell. What you eat directly affects how efficiently they produce ATP — your body's fuel currency. Prioritise foods that reduce oxidative stress, support membrane integrity, and activate biogenesis (making new mitochondria).
              </p>
            </Card>

            <TabBar tabs={["✅ Eat More", "🚫 Minimise"]} active={mitoTab} onChange={setMitoTab} accent={mitoTab === 0 ? "#2E7D32" : "#E65100"} />

            {mitoTab === 0 && (
              <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                {mitoFoods.eat.map((f, i) => (
                  <div key={i} style={{ ...card, padding: "14px 20px", borderLeft: "3px solid #2E7D32" }}>
                    <div style={{ display: "flex", gap: "14px", alignItems: "flex-start" }}>
                      <span style={{ color: "#2E7D32", fontSize: "16px", flexShrink: 0 }}>✓</span>
                      <div>
                        <div style={{ fontSize: "13px", color: "#F5F0E8", marginBottom: "3px", fontWeight: "bold" }}>{f.food}</div>
                        <div style={{ fontSize: "12px", color: "#888", fontStyle: "italic", lineHeight: 1.5 }}>{f.why}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
            {mitoTab === 1 && (
              <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                {mitoFoods.minimise.map((f, i) => (
                  <div key={i} style={{ ...card, padding: "14px 20px", borderLeft: "3px solid #E65100" }}>
                    <div style={{ display: "flex", gap: "14px", alignItems: "flex-start" }}>
                      <span style={{ color: "#E65100", fontSize: "16px", flexShrink: 0 }}>✕</span>
                      <div>
                        <div style={{ fontSize: "13px", color: "#F5F0E8", marginBottom: "3px", fontWeight: "bold" }}>{f.food}</div>
                        <div style={{ fontSize: "12px", color: "#888", fontStyle: "italic", lineHeight: 1.5 }}>{f.why}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}

        {/* ── TAB 2: CALORIES & BULKING ── */}
        {nav === 2 && (
          <>
            <SectionLabel>Calorie Deficit, Bulk & Recomp</SectionLabel>
            <Card style={{ marginBottom: "20px" }}>
              <p style={{ margin: 0, color: "#aaa", fontSize: "13px", lineHeight: 1.8 }}>
                Every body goal comes down to <strong style={{ color: gold }}>calorie balance</strong>. Understand your TDEE (Total Daily Energy Expenditure), then adjust for your goal. The key is a <em>sustainable</em> deficit or surplus — not extreme swings.
              </p>
            </Card>

            <TabBar tabs={["📉 Fat Loss", "📈 Bulk", "⚖️ Recomp"]} active={calTab} onChange={setCalTab} />

            {calorieExamples.filter((_, i) => i === calTab).map((ex, i) => (
              <div key={i}>
                <Card style={{ borderLeft: `4px solid ${ex.accent}`, marginBottom: "12px" }}>
                  <div style={{ display: "flex", gap: "14px", alignItems: "center", marginBottom: "16px" }}>
                    <span style={{ fontSize: "28px" }}>{ex.icon}</span>
                    <div>
                      <div style={{ fontSize: "10px", letterSpacing: "3px", textTransform: "uppercase", color: ex.accent, marginBottom: "3px" }}>{ex.goal}</div>
                      <div style={{ fontSize: "14px", color: "#ccc", fontStyle: "italic" }}>{ex.example}</div>
                    </div>
                  </div>

                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(150px, 1fr))", gap: "10px", marginBottom: "16px" }}>
                    {[
                      { label: "TDEE (Maintenance)", val: `${ex.tdee} kcal` },
                      { label: "Daily Target", val: `${ex.target} kcal` },
                      { label: ex.deficit > 0 ? "Daily Deficit" : ex.deficit < 0 ? "Daily Surplus" : "Balance", val: ex.deficit !== 0 ? `${Math.abs(ex.deficit)} kcal` : "±0 kcal" },
                      { label: "Weekly Result", val: ex.weekly },
                    ].map((s, j) => (
                      <div key={j} style={{ background: "#1e1e1e", padding: "12px 14px", borderRadius: "2px" }}>
                        <div style={{ fontSize: "10px", letterSpacing: "2px", textTransform: "uppercase", color: "#555", marginBottom: "4px" }}>{s.label}</div>
                        <div style={{ fontSize: "16px", color: ex.accent, fontWeight: "bold" }}>{s.val}</div>
                      </div>
                    ))}
                  </div>

                  <div style={{ borderTop: "1px solid #2a2a2a", paddingTop: "14px", marginBottom: "14px" }}>
                    <div style={{ fontSize: "10px", letterSpacing: "3px", textTransform: "uppercase", color: "#555", marginBottom: "8px" }}>Suggested Daily Macros</div>
                    <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                      {[
                        { label: "Protein", val: ex.macros.protein, color: gold },
                        { label: "Carbs", val: ex.macros.carbs, color: "#E65100" },
                        { label: "Fats", val: ex.macros.fat, color: "#4527A0" },
                      ].map((m, j) => (
                        <div key={j} style={{ background: "#1a1a1a", padding: "10px 16px", borderRadius: "2px", border: `1px solid ${m.color}33` }}>
                          <div style={{ fontSize: "10px", color: "#555", letterSpacing: "2px", marginBottom: "2px" }}>{m.label}</div>
                          <div style={{ fontSize: "18px", color: m.color, fontWeight: "bold" }}>{m.val}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div style={{ background: "#1a1a1a", padding: "14px", borderRadius: "2px", borderLeft: `3px solid ${ex.accent}` }}>
                    <p style={{ margin: 0, color: "#aaa", fontSize: "12px", lineHeight: 1.7, fontStyle: "italic" }}>💡 {ex.notes}</p>
                  </div>
                </Card>

                <Card>
                  <div style={{ fontSize: "11px", letterSpacing: "3px", textTransform: "uppercase", color: "#555", marginBottom: "12px" }}>The Simple Rule</div>
                  <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                    {[
                      "Weigh yourself daily — use the 7-day average, not a single reading",
                      "If average moves less than 0.2kg/week, adjust calories by 100–150 kcal",
                      "Take progress photos every 4 weeks — the mirror shows what the scale hides",
                      "Track for 2–4 weeks before making any changes. Data first, decisions second",
                    ].map((r, j) => (
                      <div key={j} style={{ display: "flex", gap: "10px", fontSize: "13px", color: "#ccc", lineHeight: 1.6 }}>
                        <span style={{ color: ex.accent, flexShrink: 0 }}>→</span>{r}
                      </div>
                    ))}
                  </div>
                </Card>
              </div>
            ))}
          </>
        )}

        {/* ── TAB 3: MACROS ── */}
        {nav === 3 && (
          <>
            <SectionLabel>Macro Breakdown — The Essentials</SectionLabel>
            <Card style={{ marginBottom: "20px" }}>
              <p style={{ margin: 0, color: "#aaa", fontSize: "13px", lineHeight: 1.8 }}>
                Macros are the three categories all food energy comes from. Hitting your calorie target matters most — but <strong style={{ color: gold }}>protein is non-negotiable</strong>. Think of macros as: protein protects muscle, carbs fuel performance, fats support hormones.
              </p>
            </Card>

            <TabBar tabs={["🥩 Protein", "🌾 Carbs", "🥑 Fats"]} active={macroTab} onChange={setMacroTab} />

            {macroGuide.filter((_, i) => i === macroTab).map((m, i) => (
              <div key={i}>
                <Card style={{ borderLeft: `4px solid ${m.color}`, marginBottom: "12px" }}>
                  <div style={{ display: "flex", gap: "14px", alignItems: "center", marginBottom: "16px" }}>
                    <span style={{ fontSize: "30px" }}>{m.icon}</span>
                    <div>
                      <div style={{ fontSize: "10px", letterSpacing: "3px", color: m.color, textTransform: "uppercase", marginBottom: "2px" }}>{m.cal}</div>
                      <div style={{ fontSize: "18px" }}>{m.macro}</div>
                    </div>
                  </div>
                  <div style={{ background: "#1e1e1e", padding: "12px 16px", borderRadius: "2px", marginBottom: "14px" }}>
                    <span style={{ fontSize: "10px", letterSpacing: "2px", color: m.color, textTransform: "uppercase" }}>Daily Target: </span>
                    <span style={{ fontSize: "14px", color: "#ddd" }}>{m.range}</span>
                  </div>
                  <p style={{ fontSize: "13px", color: "#aaa", lineHeight: 1.7, margin: "0 0 16px", borderBottom: "1px solid #1e1e1e", paddingBottom: "16px" }}>{m.role}</p>
                  <div style={{ fontSize: "10px", letterSpacing: "2px", color: "#555", textTransform: "uppercase", marginBottom: "10px" }}>Best Sources</div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                    {m.sources.map((s, j) => (
                      <span key={j} style={{ padding: "5px 12px", background: "#1e1e1e", border: `1px solid ${m.color}44`, borderRadius: "2px", fontSize: "12px", color: "#ccc" }}>{s}</span>
                    ))}
                  </div>
                </Card>
                <Card style={{ borderLeft: `3px solid ${m.color}` }}>
                  <p style={{ margin: 0, fontSize: "13px", color: "#aaa", fontStyle: "italic", lineHeight: 1.7 }}>💡 {m.tip}</p>
                </Card>
              </div>
            ))}

            <SectionLabel>Macro Split at a Glance</SectionLabel>
            <Card>
              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                {[
                  { label: "Protein", pct: 35, color: gold, note: "~35% of calories" },
                  { label: "Carbohydrates", pct: 40, color: "#E65100", note: "~40% of calories" },
                  { label: "Fats", pct: 25, color: "#4527A0", note: "~25% of calories" },
                ].map((b, i) => (
                  <div key={i}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "4px" }}>
                      <span style={{ fontSize: "12px", color: "#ccc" }}>{b.label}</span>
                      <span style={{ fontSize: "11px", color: "#666" }}>{b.note}</span>
                    </div>
                    <div style={{ height: "6px", background: "#2a2a2a", borderRadius: "3px" }}>
                      <div style={{ height: "100%", width: `${b.pct}%`, background: b.color, borderRadius: "3px", transition: "width 0.6s ease" }} />
                    </div>
                  </div>
                ))}
              </div>
              <p style={{ margin: "16px 0 0", fontSize: "11px", color: "#555", fontStyle: "italic" }}>These are starting ratios. Adjust based on training intensity and how your body responds over 4–6 weeks.</p>
            </Card>
          </>
        )}

        {/* ── TAB 4: CALORIE GUIDE ── */}
        {nav === 4 && (
          <>
            <SectionLabel>Simple Guide to Measuring Calories</SectionLabel>
            <Card style={{ marginBottom: "20px" }}>
              <p style={{ margin: 0, color: "#aaa", fontSize: "13px", lineHeight: 1.8 }}>
                You don't need to obsess over calories forever — but understanding them for 4–6 weeks builds intuition that lasts a lifetime. Move from weighing → app → hand portions over time.
              </p>
            </Card>

            <div style={{ display: "flex", gap: "6px", marginBottom: "20px", flexWrap: "wrap" }}>
              {calorieMethodSteps.map((s, i) => (
                <button key={i} onClick={() => setCalMethodStep(i)} style={{
                  padding: "8px 14px", border: calMethodStep === i ? `2px solid ${gold}` : "2px solid #2a2a2a",
                  background: calMethodStep === i ? gold : "transparent", color: calMethodStep === i ? "#0D0D0D" : "#666",
                  fontSize: "11px", cursor: "pointer", letterSpacing: "1px", fontFamily: "Georgia, serif",
                }}>Step {s.step}</button>
              ))}
            </div>

            {calorieMethodSteps.filter((_, i) => i === calMethodStep).map((s, i) => (
              <div key={i}>
                <Card style={{ marginBottom: "12px", borderLeft: `4px solid ${gold}` }}>
                  <div style={{ display: "flex", gap: "14px", alignItems: "flex-start", marginBottom: "14px" }}>
                    <span style={{ fontSize: "24px" }}>{s.icon}</span>
                    <div>
                      <div style={{ fontSize: "10px", color: gold, letterSpacing: "3px", textTransform: "uppercase", marginBottom: "4px" }}>Step {s.step}</div>
                      <div style={{ fontSize: "17px" }}>{s.title}</div>
                    </div>
                  </div>
                  <p style={{ margin: "0 0 14px", fontSize: "13px", color: "#ccc", lineHeight: 1.8, borderBottom: "1px solid #1e1e1e", paddingBottom: "14px" }}>{s.content}</p>
                  <div style={{ background: "#1a1a1a", padding: "12px 16px", borderRadius: "2px", borderLeft: `3px solid ${gold}` }}>
                    <p style={{ margin: 0, fontSize: "12px", color: "#aaa", fontStyle: "italic" }}>📌 {s.example}</p>
                  </div>
                </Card>
              </div>
            ))}

            <SectionLabel>Hand Portion Reference</SectionLabel>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))", gap: "10px" }}>
              {[
                { emoji: "✊", label: "1 Fist", what: "Vegetables", detail: "1–2 servings per meal" },
                { emoji: "🤚", label: "1 Palm", what: "Protein", detail: "Per meal serving" },
                { emoji: "🤲", label: "1 Cupped Hand", what: "Carbohydrates", detail: "Per meal serving" },
                { emoji: "👍", label: "1 Thumb", what: "Fats", detail: "Per meal serving" },
              ].map((p, i) => (
                <div key={i} style={{ ...card, textAlign: "center", padding: "20px 14px" }}>
                  <div style={{ fontSize: "32px", marginBottom: "8px" }}>{p.emoji}</div>
                  <div style={{ fontSize: "14px", color: gold, marginBottom: "4px" }}>{p.label}</div>
                  <div style={{ fontSize: "12px", color: "#ddd", marginBottom: "2px" }}>{p.what}</div>
                  <div style={{ fontSize: "11px", color: "#666", fontStyle: "italic" }}>{p.detail}</div>
                </div>
              ))}
            </div>
          </>
        )}

        {/* ── TAB 5: HABIT TRACKER ── */}
        {nav === 5 && (
          <>
            <SectionLabel>Weekly Habit Tracker</SectionLabel>
            <Card style={{ marginBottom: "16px" }}>
              <p style={{ margin: 0, color: "#aaa", fontSize: "13px", lineHeight: 1.8 }}>
                Habits are the system behind results. Track these 8 daily habits across each week. Aim for <strong style={{ color: gold }}>70%+ per habit</strong> before adding more complexity to your programme.
              </p>
            </Card>
            <Card>
              <HabitTracker />
            </Card>
          </>
        )}

        {/* ── TAB 6: WORKOUT LOG ── */}
        {nav === 6 && (
          <>
            <SectionLabel>Session Workout Log</SectionLabel>
            <Card style={{ marginBottom: "16px" }}>
              <p style={{ margin: 0, color: "#aaa", fontSize: "13px", lineHeight: 1.8 }}>
                Log every session. Progressive overload only works when you know what you did last week. Record weight lifted, reps completed, and how the set felt.
              </p>
            </Card>
            <Card>
              <WorkoutLog />
            </Card>
            <SectionLabel>Why Logging Matters</SectionLabel>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: "10px" }}>
              {[
                { icon: "📈", title: "Track Progress", text: "Compare week-on-week. Even 0.5kg more is a win." },
                { icon: "🔁", title: "Repeat What Works", text: "When sessions feel great, you know exactly what to repeat." },
                { icon: "⚠️", title: "Spot Plateaus Early", text: "If weight hasn't moved in 3 weeks, it's time to change a variable." },
                { icon: "🧠", title: "Build Accountability", text: "Blank logs are honest feedback. They tell you what to fix." },
              ].map((t, i) => (
                <div key={i} style={{ ...card, padding: "18px" }}>
                  <div style={{ fontSize: "20px", marginBottom: "6px" }}>{t.icon}</div>
                  <div style={{ fontSize: "10px", letterSpacing: "2px", textTransform: "uppercase", color: gold, marginBottom: "4px" }}>{t.title}</div>
                  <div style={{ color: "#999", fontSize: "12px", lineHeight: 1.6 }}>{t.text}</div>
                </div>
              ))}
            </div>
          </>
        )}

        {/* ── TAB 7: WEEKLY CHECK-IN ── */}
        {nav === 7 && (
          <>
            <SectionLabel>Weekly Self Check-In</SectionLabel>
            <Card style={{ marginBottom: "20px" }}>
              <p style={{ margin: 0, color: "#aaa", fontSize: "13px", lineHeight: 1.8 }}>
                Every Sunday, spend 5 minutes here. Tick each question — your personalised action step reveals when you do. This is how you self-coach between sessions.
              </p>
            </Card>
            <WeeklyCheckIn />
          </>
        )}

        {/* CTA */}
        {nav !== 7 && (
          <div style={{ marginTop: "48px", padding: "32px", background: "linear-gradient(135deg, #1a1400, #0D0D0D)", border: `1px solid ${gold}44`, borderRadius: "2px", textAlign: "center" }}>
            <div style={{ fontSize: "24px", marginBottom: "10px" }}>🏆</div>
            <div style={{ fontSize: "16px", marginBottom: "8px", fontStyle: "italic" }}>Ready for more?</div>
            <p style={{ color: "#666", fontSize: "12px", lineHeight: 1.8, maxWidth: "360px", margin: "0 auto 18px" }}>
              After 12 weeks, upgrade to a coached tier for personalised programming, live check-ins, and direct accountability.
            </p>
            <div style={{ display: "inline-block", padding: "11px 28px", background: `linear-gradient(135deg, ${gold}, #E8C060)`, color: dark, fontSize: "10px", letterSpacing: "3px", textTransform: "uppercase", fontWeight: "bold" }}>
              Explore Coaching Tiers →
            </div>
          </div>
        )}
      </div>
    </div>
  );
}