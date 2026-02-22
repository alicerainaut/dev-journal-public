export default function Loading() {
  return (
    <div className="min-h-screen bg-gray-50 px-4 py-8">
      <div className="mx-auto max-w-3xl">
        <div className="mb-8 h-10 w-48 animate-pulse rounded-lg bg-gray-200" />
        <div className="flex flex-col gap-6">
          {[1, 2, 3].map((i) => (
            <div key={i} className="rounded-lg bg-white p-6 shadow-md">
              <div className="mb-3 h-7 w-3/4 animate-pulse rounded bg-gray-200" />
              <div className="mb-4 h-4 w-24 animate-pulse rounded bg-gray-100" />
              <div className="mb-4 flex gap-2">
                <div className="h-6 w-16 animate-pulse rounded-full bg-gray-100" />
                <div className="h-6 w-20 animate-pulse rounded-full bg-gray-100" />
              </div>
              <div className="space-y-2">
                <div className="h-4 animate-pulse rounded bg-gray-100" />
                <div className="h-4 w-5/6 animate-pulse rounded bg-gray-100" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
