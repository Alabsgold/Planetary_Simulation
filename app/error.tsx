"use client";

import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log the error to an internal API or just console
    console.error(error);
  }, [error]);

  return (
    <div className="flex w-full h-full p-10 bg-black text-red-500 font-mono flex-col justify-center items-center">
      <h2>Something went wrong!</h2>
      <p className="mt-4 text-xs">{error.message}</p>
      <p className="mt-4 text-xs">{error.stack}</p>
      <button
        onClick={() => reset()}
        className="mt-6 px-4 py-2 border border-red-500 rounded hover:bg-red-900 transition-colors"
      >
        Try again
      </button>
    </div>
  );
}
