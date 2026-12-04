// Synthetic imaging-study records for the live demo.
// Everything here is generated in the browser from a fixed seed. These are NOT
// real patients or real data, and no network request is involved.

const FIRST = [
  "Aarav", "Anaya", "Vihaan", "Diya", "Arjun", "Isha", "Kabir", "Meera", "Rohan", "Saanvi",
  "Aditya", "Kiara", "Reyansh", "Myra", "Vivaan", "Aditi", "Krish", "Navya", "Ishaan", "Tara",
  "Rahul", "Priya", "Karan", "Sneha", "Nikhil", "Pooja", "Manav", "Riya", "Dev", "Ananya",
];

const LAST = [
  "Sharma", "Verma", "Gupta", "Singh", "Patel", "Reddy", "Nair", "Iyer", "Mehta", "Joshi",
  "Kapoor", "Malhotra", "Bose", "Das", "Khan", "Chopra", "Agarwal", "Mishra", "Bhatt", "Rao",
  "Saxena", "Tiwari", "Pillai", "Menon", "Sinha", "Jain", "Kulkarni", "Desai", "Shah", "Yadav",
];

const MODALITIES = {
  CT: ["Head", "Chest", "Abdomen", "Spine"],
  MRI: ["Brain", "Knee", "Lumbar spine", "Shoulder"],
  "X-Ray": ["Chest", "Hand", "Knee", "Pelvis"],
  Ultrasound: ["Abdomen", "Thyroid", "Pelvis", "Obstetric"],
  Mammography: ["Bilateral breast"],
};

export const MODALITY_OPTIONS = Object.keys(MODALITIES);
export const STATUS_OPTIONS = ["Pending", "In review", "Reported"];
export const PRIORITY_ORDER = { Routine: 0, Urgent: 1, STAT: 2 };

// Small, fast, seedable PRNG (mulberry32)
const mulberry32 = (seed) => () => {
  seed |= 0;
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

const pick = (rand, list) => list[Math.floor(rand() * list.length)];

const pickWeighted = (rand, entries) => {
  const total = entries.reduce((sum, [, weight]) => sum + weight, 0);
  let r = rand() * total;
  for (const [value, weight] of entries) {
    r -= weight;
    if (r <= 0) return value;
  }
  return entries[entries.length - 1][0];
};

export const generateStudies = (count = 10000, seed = 20261204) => {
  const rand = mulberry32(seed);
  // Fixed reference date so the data is identical on every visit
  const base = Date.UTC(2026, 11, 1);
  const rows = new Array(count);

  for (let i = 0; i < count; i += 1) {
    const modality = pick(rand, MODALITY_OPTIONS);
    const bodyPart = pick(rand, MODALITIES[modality]);
    const name = `${pick(rand, FIRST)} ${pick(rand, LAST)}`;
    const status = pickWeighted(rand, [
      ["Reported", 5],
      ["In review", 3],
      ["Pending", 2],
    ]);
    const priority = pickWeighted(rand, [
      ["Routine", 8],
      ["Urgent", 2],
      ["STAT", 1],
    ]);
    const age = 1 + Math.floor(rand() * 90);
    const sex = rand() < 0.5 ? "F" : "M";
    const dayOffset = Math.floor(rand() * 90);
    const date = new Date(base - dayOffset * 86400000);
    const iso = date.toISOString().slice(0, 10);
    const id = `ST-${String(i + 1).padStart(5, "0")}`;

    rows[i] = {
      id,
      name,
      age,
      sex,
      modality,
      bodyPart,
      status,
      priority,
      date: iso,
      // Pre-computed once so each keystroke only does a fast substring check
      search: `${id} ${name} ${modality} ${bodyPart} ${status} ${priority}`.toLowerCase(),
    };
  }

  return rows;
};
