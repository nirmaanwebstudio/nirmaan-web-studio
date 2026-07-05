import { processSteps } from "@/data/process";
import ProcessStep from "./process/ProcessStep";

export default function Process() {
  return (
    <section
      id="process-section"
      className="relative w-full bg-background py-12 md:py-20"
    >
      <div className="max-w-4xl mx-auto px-6 md:px-12 lg:max-w-6xl">
        <div className="mb-8 md:mb-12">
          <span className="text-sm font-mono uppercase tracking-widest text-muted-foreground">
            Our Process
          </span>
          <h2 className="mt-4 text-4xl sm:text-5xl md:text-6xl font-bold tracking-tighter leading-none">
            How an idea becomes a launch.
          </h2>
          <p className="mt-6 text-muted-foreground text-base md:text-lg leading-relaxed max-w-xl">
            Six stages, no guesswork. You&apos;ll always know what stage
            you&apos;re in and what happens next.
          </p>
        </div>

        <ol className="list-none">
          {processSteps.map((step, i) => (
            <ProcessStep key={step.id} step={step} isFirst={i === 0} />
          ))}
        </ol>
      </div>
    </section>
  );
}
