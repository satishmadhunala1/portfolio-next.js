interface PageHeaderProps {
  title: string;
  description: string;
}

export default function PageHeader({ title, description }: PageHeaderProps) {
  return (
    <>
      <div className="mt-2 flex flex-col items-start gap-2 sm:mt-4 sm:gap-4 md:flex-row md:justify-between md:gap-8">
        <div className="min-w-0 flex-1 space-y-2 sm:space-y-4">
          <h1 className="inline-block font-heading text-2xl capitalize tracking-tight sm:text-4xl lg:text-5xl">
            {title}
          </h1>
          <p className="text-sm text-muted-foreground sm:text-base md:text-lg">
            {description}
          </p>
        </div>
      </div>
      <hr className="my-4 sm:my-6" />
    </>
  );
}
