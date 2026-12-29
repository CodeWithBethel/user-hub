import type { User } from "../types/user";

interface UserCardProps {
  user: User;
}

const AVATAR_STYLES = [
  "bg-indigo-100 text-indigo-700 ring-indigo-200",
  "bg-emerald-100 text-emerald-700 ring-emerald-200",
  "bg-sky-100 text-sky-700 ring-sky-200",
  "bg-amber-100 text-amber-700 ring-amber-200",
  "bg-rose-100 text-rose-700 ring-rose-200",
];

function getInitials(name: string): string {
  const trimmed = name.trim();
  if (!trimmed) return "?";
  const parts = trimmed.split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function UserCard({ user }: UserCardProps) {
  const avatarStyle = AVATAR_STYLES[user.id % AVATAR_STYLES.length];
  const initials = getInitials(user.name);

  return (
    <article className="group flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-300 hover:shadow-md">
      <div>
        <div className="flex items-start gap-3.5">
          <div
            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-sm font-semibold ring-1 ring-inset transition-transform duration-200 group-hover:scale-105 ${avatarStyle}`}
            aria-hidden="true"
          >
            {initials}
          </div>

          <div className="min-w-0 flex-1">
            <h2 className="truncate text-base font-semibold text-slate-900 transition-colors group-hover:text-indigo-700">
              {user.name}
            </h2>
            <p className="mt-0.5 inline-flex items-center rounded-md bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600">
              @{user.username}
            </p>
          </div>
        </div>

        <dl className="mt-5 space-y-2.5 border-t border-slate-100 pt-4 text-sm">
          <div className="flex items-center gap-2.5 text-slate-600">
            <dt className="sr-only">Email</dt>
            <svg
              className="h-4 w-4 shrink-0 text-slate-400"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.75}
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect width="20" height="16" x="2" y="4" rx="2" />
              <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
            </svg>
            <dd className="min-w-0 flex-1 truncate">
              <a
                href={`mailto:${user.email}`}
                className="transition-colors hover:text-indigo-600 hover:underline"
              >
                {user.email}
              </a>
            </dd>
          </div>

          <div className="flex items-center gap-2.5 text-slate-600">
            <dt className="sr-only">City</dt>
            <svg
              className="h-4 w-4 shrink-0 text-slate-400"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.75}
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            <dd className="truncate">{user.address.city}</dd>
          </div>
        </dl>
      </div>
    </article>
  );
}