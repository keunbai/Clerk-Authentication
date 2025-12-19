/*
import AuthButtons from "./auth-buttons";

export const Navigation = () => {
  return (
    <nav>
      <div>
        <div>
          <div>
            <h1>
              Nextjs15 App
            </h1>
          </div>
          <AuthButtons />
        </div>
      </div>
    </nav>
  );
}
*/


import AuthButtons from "./auth-buttons";

export const Navigation = () => {
  return (
    <nav className="bg-[var(--background)] border-b border-[var(--foreground)]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex-shrink-0">
            <h1 className="text-xl font-semibold text-[var(--foreground)]">
              Nextjs15 App
            </h1>
          </div>
          <AuthButtons />
        </div>
      </div>
    </nav>
  );
}
