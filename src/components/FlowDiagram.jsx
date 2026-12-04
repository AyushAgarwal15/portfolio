// A step-by-step flow shown as a numbered grid of boxes. The numbers carry the
// order, so the layout can wrap freely on any screen size and in both themes.
const FlowDiagram = ({ title, steps }) => (
  <figure className="bg-tertiary rounded-2xl p-5 border border-[#915EFF]/20">
    <figcaption className="text-fg font-bold text-[16px] mb-4">{title}</figcaption>
    <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 list-none">
      {steps.map((step, index) => (
        <li
          key={step}
          className="flex items-start gap-3 rounded-xl bg-black-100 border border-[#915EFF]/25 px-4 py-3"
        >
          <span
            aria-hidden="true"
            className="shrink-0 w-6 h-6 rounded-full bg-[#7c4dff] text-white text-[12px] font-bold flex items-center justify-center"
          >
            {index + 1}
          </span>
          <span className="text-fg text-[14px] leading-[21px]">{step}</span>
        </li>
      ))}
    </ol>
  </figure>
);

export default FlowDiagram;
