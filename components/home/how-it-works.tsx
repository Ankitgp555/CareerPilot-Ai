import { steps } from "./data";

export default function HowItWorks() {
  return (
    <section className="py-24">
      <div className="container mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
            How It Works
          </h2>

          <p className="mt-4 text-lg text-muted-foreground">
            Get started in just a few simple steps and let CareerPilot AI
            help you throughout your job search.
          </p>
        </div>

        <div className="relative mt-20 grid gap-10 md:grid-cols-2 xl:grid-cols-4">
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <div
                key={step.title}
                className="relative flex flex-col items-center text-center"
              >
                {index !== steps.length - 1 && (
                  <div className="absolute left-1/2 top-8 hidden h-px w-full translate-x-1/2 bg-border xl:block" />
                )}

                <div className="relative z-10 flex h-16 w-16 items-center justify-center rounded-full border bg-background shadow-sm">
                  <Icon className="h-7 w-7 text-primary" />
                </div>

                <div className="mt-6 flex h-8 w-8 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground">
                  {index + 1}
                </div>

                <h3 className="mt-5 text-xl font-semibold">
                  {step.title}
                </h3>

                <p className="mt-3 max-w-xs leading-7 text-muted-foreground">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}