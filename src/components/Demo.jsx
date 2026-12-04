import {
  useDeferredValue,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { motion } from "framer-motion";

import { styles } from "../styles";
import { SectionWrapper } from "../hoc";
import { fadeIn, textVariant } from "../utils/motion";
import Select from "./Select";
import {
  generateStudies,
  MODALITY_OPTIONS,
  PRIORITY_ORDER,
  STATUS_OPTIONS,
} from "../utils/syntheticStudies";

const ROW_HEIGHT = 44;
const VIEW_HEIGHT = 440;
const OVERSCAN = 8;

// Narrow screens show 4 columns, wider screens show all 8.
const GRID =
  "grid grid-cols-[84px_1fr_78px_92px] md:grid-cols-[96px_1.4fr_84px_96px_1.1fr_104px_88px_112px]";

const COLUMNS = [
  { key: "id", label: "Study ID" },
  { key: "name", label: "Patient (synthetic)" },
  { key: "age", label: "Age / Sex", hideSmall: true },
  { key: "modality", label: "Modality" },
  { key: "bodyPart", label: "Body part", hideSmall: true },
  { key: "status", label: "Status" },
  { key: "priority", label: "Priority", hideSmall: true },
  { key: "date", label: "Date", hideSmall: true },
];

const STATUS_CLASS = {
  Pending: "badge badge-pending",
  "In review": "badge badge-review",
  Reported: "badge badge-reported",
};

const PRIORITY_CLASS = {
  Routine: "text-secondary",
  Urgent: "prio-urgent font-semibold",
  STAT: "prio-stat font-bold",
};

const formatDate = (iso) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });

const compare = (key, dir) => (a, b) => {
  let result;
  if (key === "priority") {
    result = PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority];
  } else if (key === "age") {
    result = a.age - b.age;
  } else {
    result = a[key] < b[key] ? -1 : a[key] > b[key] ? 1 : 0;
  }
  return dir === "asc" ? result : -result;
};

const controlClass =
  "bg-black-100 text-fg placeholder:text-secondary rounded-lg px-4 py-2.5 text-[14px] border border-[#915EFF]/30 focus:border-[#915EFF] outline-none";

const Demo = () => {
  const scrollerRef = useRef(null);

  // Generate once, in the browser, with timing for the caption
  const [{ data, genMs }] = useState(() => {
    const t0 = performance.now();
    const rows = generateStudies(10000);
    return { data: rows, genMs: performance.now() - t0 };
  });

  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("");
  const [modality, setModality] = useState("");
  const [sort, setSort] = useState({ key: null, dir: "asc" });
  // Only the index of the first visible row matters, so React skips renders
  // while scrolling within the same row.
  const [topRow, setTopRow] = useState(0);

  const deferredQuery = useDeferredValue(query);

  const { rows, ms } = useMemo(() => {
    const t0 = performance.now();
    const q = deferredQuery.trim().toLowerCase();
    let out = data;
    if (q || status || modality) {
      out = data.filter(
        (row) =>
          (!status || row.status === status) &&
          (!modality || row.modality === modality) &&
          (!q || row.search.includes(q))
      );
    }
    if (sort.key) {
      out = [...out].sort(compare(sort.key, sort.dir));
    }
    return { rows: out, ms: performance.now() - t0 };
  }, [data, deferredQuery, status, modality, sort]);

  // Jump back to the top whenever the result set changes
  useEffect(() => {
    if (scrollerRef.current) scrollerRef.current.scrollTop = 0;
    setTopRow(0);
  }, [deferredQuery, status, modality, sort]);

  const onScroll = (event) => {
    setTopRow(Math.floor(event.currentTarget.scrollTop / ROW_HEIGHT));
  };

  const toggleSort = (key) => {
    setSort((prev) => {
      if (prev.key !== key) return { key, dir: "asc" };
      if (prev.dir === "asc") return { key, dir: "desc" };
      return { key: null, dir: "asc" };
    });
  };

  const hasFilters = Boolean(query || status || modality || sort.key);
  const resetAll = () => {
    setQuery("");
    setStatus("");
    setModality("");
    setSort({ key: null, dir: "asc" });
  };

  const first = Math.max(0, topRow - OVERSCAN);
  const last = Math.min(
    rows.length,
    first + Math.ceil(VIEW_HEIGHT / ROW_HEIGHT) + OVERSCAN * 2
  );
  const visible = rows.slice(first, last);

  // Rows actually on screen under the sticky header (updates while scrolling)
  const rowsInView = Math.max(1, Math.floor(VIEW_HEIGHT / ROW_HEIGHT) - 1);
  const rangeStart = rows.length
    ? Math.min(topRow + 1, Math.max(1, rows.length - rowsInView + 1))
    : 0;
  const rangeEnd = Math.min(rows.length, rangeStart + rowsInView - 1);

  return (
    <>
      <motion.div variants={textVariant()}>
        <p className={styles.sectionSubText}>Try it yourself</p>
        <h2 className={styles.sectionHeadText}>Live Demo.</h2>
      </motion.div>

      <motion.p
        variants={fadeIn("", "", 0.1, 1)}
        className="mt-4 text-secondary text-[17px] max-w-3xl leading-[30px]"
      >
        This is the kind of data-heavy screen I build at M9 Health: 10,000
        imaging-study records with instant search, filters and sorting. Only
        the rows you can see are rendered, so it stays smooth. All data is
        synthetic and generated in your browser. There is no real patient
        information here.
      </motion.p>

      <div className="mt-10 bg-tertiary rounded-2xl p-4 sm:p-6 border border-[#915EFF]/20">
        <div className="flex flex-col gap-3 md:flex-row md:items-end">
          <label className="flex flex-col gap-1.5 md:flex-1">
            <span className="text-fg text-[13px] font-medium">Search</span>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Name, study ID, modality, body part…"
              className={controlClass}
            />
          </label>

          <Select
            label="Status"
            value={status}
            onChange={setStatus}
            options={[
              { value: "", label: "All statuses" },
              ...STATUS_OPTIONS.map((v) => ({ value: v, label: v })),
            ]}
          />

          <Select
            label="Modality"
            value={modality}
            onChange={setModality}
            options={[
              { value: "", label: "All modalities" },
              ...MODALITY_OPTIONS.map((v) => ({ value: v, label: v })),
            ]}
          />

          <button
            type="button"
            onClick={resetAll}
            disabled={!hasFilters}
            className="py-2.5 px-4 rounded-lg text-[14px] font-semibold border border-[#915EFF]/40 text-fg hover:bg-[#915EFF]/15 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Reset
          </button>
        </div>

        <p
          className="mt-4 text-secondary text-[13px]"
          role="status"
          aria-live="polite"
        >
          Showing{" "}
          <span className="text-fg font-semibold">
            {rows.length.toLocaleString("en-IN")}
          </span>{" "}
          of {data.length.toLocaleString("en-IN")} records &middot; filtered
          and sorted in{" "}
          <span className="text-fg font-semibold">{ms.toFixed(1)} ms</span>{" "}
          &middot; generated in {genMs.toFixed(0)} ms
        </p>

        <div
          ref={scrollerRef}
          onScroll={onScroll}
          tabIndex={0}
          role="grid"
          aria-label="Synthetic imaging studies, 10,000 records"
          aria-rowcount={rows.length + 1}
          style={{ height: VIEW_HEIGHT }}
          className="mt-3 relative overflow-auto scroll-auto rounded-xl border border-[#915EFF]/20 bg-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-[#915EFF]"
        >
          <div
            role="row"
            aria-rowindex={1}
            style={{ height: ROW_HEIGHT }}
            className={`${GRID} sticky top-0 z-10 items-center gap-2 px-4 bg-black-100 border-b border-[#915EFF]/25 text-[12px] uppercase tracking-wide text-secondary min-w-[430px] md:min-w-[900px]`}
          >
            {COLUMNS.map((col) => {
              const active = sort.key === col.key;
              return (
                <div
                  key={col.key}
                  role="columnheader"
                  aria-sort={
                    active
                      ? sort.dir === "asc"
                        ? "ascending"
                        : "descending"
                      : "none"
                  }
                  className={col.hideSmall ? "hidden md:block" : ""}
                >
                  <button
                    type="button"
                    onClick={() => toggleSort(col.key)}
                    className={`text-left font-semibold uppercase tracking-wide hover:text-fg ${
                      active ? "text-fg" : ""
                    }`}
                  >
                    {col.label}
                    <span aria-hidden="true" className="ml-1">
                      {active ? (sort.dir === "asc" ? "▲" : "▼") : ""}
                    </span>
                  </button>
                </div>
              );
            })}
          </div>

          <div
            style={{ height: rows.length * ROW_HEIGHT }}
            className="relative min-w-[430px] md:min-w-[900px]"
          >
            {rows.length === 0 && (
              <p className="absolute inset-x-0 top-10 text-center text-secondary text-[14px]">
                No records match these filters.
              </p>
            )}
            {visible.map((row, i) => {
              const index = first + i;
              return (
                <div
                  key={row.id}
                  role="row"
                  aria-rowindex={index + 2}
                  style={{
                    height: ROW_HEIGHT,
                    transform: `translateY(${index * ROW_HEIGHT}px)`,
                  }}
                  className={`${GRID} absolute top-0 left-0 right-0 items-center gap-2 px-4 text-[13px] text-fg border-b border-[#915EFF]/10 hover:bg-[#915EFF]/10`}
                >
                  <div role="gridcell" className="font-mono text-secondary">
                    {row.id}
                  </div>
                  <div role="gridcell" className="truncate">
                    {row.name}
                  </div>
                  <div role="gridcell" className="hidden md:block text-secondary">
                    {row.age} / {row.sex}
                  </div>
                  <div role="gridcell" className="truncate">
                    {row.modality}
                  </div>
                  <div role="gridcell" className="hidden md:block truncate text-secondary">
                    {row.bodyPart}
                  </div>
                  <div role="gridcell">
                    <span className={STATUS_CLASS[row.status]}>{row.status}</span>
                  </div>
                  <div
                    role="gridcell"
                    className={`hidden md:block ${PRIORITY_CLASS[row.priority]}`}
                  >
                    {row.priority}
                  </div>
                  <div role="gridcell" className="hidden md:block text-secondary">
                    {formatDate(row.date)}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <p className="mt-3 text-secondary text-[12px]">
          Viewing rows{" "}
          <span className="text-fg font-semibold">
            {rangeStart.toLocaleString("en-IN")}&ndash;
            {rangeEnd.toLocaleString("en-IN")}
          </span>{" "}
          of {rows.length.toLocaleString("en-IN")} &middot; only{" "}
          <span className="text-fg font-semibold">{visible.length}</span> rows
          exist in the page at any time, and they are swapped as you scroll.
          Click a column heading to sort; use the arrow keys or scroll to
          move through the list.
        </p>
      </div>
    </>
  );
};

export default SectionWrapper(Demo, "demo");
