"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { User } from "../types/user";

const USERS_API_URL = "https://jsonplaceholder.typicode.com/users";

export interface UseUsersResult {
  users: User[];
  isLoading: boolean;
  error: string | null;
  lastUpdated: Date | null;
  refetch: () => Promise<void>;
}

export function useUsers(): UseUsersResult {
  const [users, setUsers] = useState<User[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  const abortControllerRef = useRef<AbortController | null>(null);

  const fetchUsers = useCallback(async () => {
    abortControllerRef.current?.abort();
    const controller = new AbortController();
    abortControllerRef.current = controller;

    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch(USERS_API_URL, {
        signal: controller.signal,
        headers: {
          Accept: "application/json",
        },
        cache: "no-store",
      });

      if (!response.ok) {
        throw new Error(
          `Server responded with status ${response.status} (${response.statusText || "Error"}).`
        );
      }

      const data: unknown = await response.json();

      if (!Array.isArray(data)) {
        throw new Error("Received an unexpected response format.");
      }

      if (!controller.signal.aborted) {
        setUsers(data as User[]);
        setLastUpdated(new Date());
      }
    } catch (err: unknown) {
      if (err instanceof DOMException && err.name === "AbortError") {
        return;
      }

      if (!controller.signal.aborted) {
        const message =
          err instanceof Error && err.message
            ? err.message
            : "We could not connect to the users service.";
        setError(message);
      }
    } finally {
      if (
        abortControllerRef.current === controller &&
        !controller.signal.aborted
      ) {
        setIsLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    void fetchUsers();

    return () => {
      abortControllerRef.current?.abort();
    };
  }, [fetchUsers]);

  return {
    users,
    isLoading,
    error,
    lastUpdated,
    refetch: fetchUsers,
  };
}