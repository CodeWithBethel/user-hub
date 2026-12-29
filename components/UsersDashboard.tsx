"use client";

import { DashboardHeader } from "./DashboardHeader";
import { ErrorState } from "./ErrorState";
import { LoadingState } from "./LoadingState";
import { UserCard } from "./UserCard";
import { useUsers } from "../hooks/useUsers";

export function UsersDashboard() {
  const { users, isLoading, error, lastUpdated, refetch } = useUsers();

  const uniqueCitiesCount = new Set(users.map((user) => user.address.city)).size;
  const formattedLastUpdated = lastUpdated
    ? lastUpdated.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      })
    : "—";

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
        <div className="space-y-8">
          <DashboardHeader isLoading={isLoading} onRefresh={refetch} />

          {/* Summary metrics bar */}
          <section
            aria-label="Directory summary"
            className="grid grid-cols-1 gap-4 sm:grid-cols-3"
          >
            <div className="rounded-2xl border border-slate-200/90 bg-white px-5 py-4 shadow-sm">
              <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                Total Users
              </p>
              <p className="mt-1 text-2xl font-bold text-slate-900">
                {isLoading ? "—" : users.length}
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200/90 bg-white px-5 py-4 shadow-sm">
              <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                Cities Represented
              </p>
              <p className="mt-1 text-2xl font-bold text-slate-900">
                {isLoading ? "—" : uniqueCitiesCount}
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200/90 bg-white px-5 py-4 shadow-sm">
              <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                Last Updated
              </p>
              <p className="mt-1 text-2xl font-bold text-slate-900">
                {formattedLastUpdated}
              </p>
            </div>
          </section>

          {/* Main content area */}
          <main>
            {isLoading ? (
              <LoadingState />
            ) : error ? (
              <ErrorState message={error} onRetry={refetch} />
            ) : users.length === 0 ? (
              <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center shadow-sm">
                <h2 className="text-base font-semibold text-slate-900">
                  No users found
                </h2>
                <p className="mt-1 text-sm text-slate-600">
                  <p className="mt-1 text-sm text-slate-600">
                  No user records are available right now. Try refreshing to
                  load again.
                </p>
                </p>
              </div>
            ) : (
              <section aria-label="User profiles">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {users.map((user) => (
                    <UserCard key={user.id} user={user} />
                  ))}
                </div>
              </section>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}