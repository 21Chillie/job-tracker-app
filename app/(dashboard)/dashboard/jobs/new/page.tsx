import AddJobContainer from "@/components/job/add-job-container";

export default function JobsNewPage() {
  return (
    <div>
      <header className="mb-3 space-y-2 md:mb-6">
        <h1 className="text-3xl font-medium tracking-tight sm:text-4xl">
          Curate Opportunity
        </h1>
        <p className="text-sm leading-normal text-pretty text-muted-foreground sm:text-base md:leading-relaxed">
          Keep your momentum going. Enter the role detais to start tracking you
          progress.
        </p>
      </header>

      <AddJobContainer />
    </div>
  );
}
