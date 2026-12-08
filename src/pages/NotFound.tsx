export default function NotFoundPage() {
  return (
    <div className="flex flex-1 items-center justify-center">
      <div className="window w-full max-w-md">
        <div className="window-body py-12 text-center md:py-16">
          <p className="font-[family-name:var(--font-chicago)] text-7xl leading-none text-danger md:text-8xl">
            404
          </p>
          <h1 className="mt-4 text-xl">Not found</h1>
        </div>
      </div>
    </div>
  );
}
