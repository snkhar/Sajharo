export function Loading({ what }: { what: string }) {
  return (
    <p role="status" className="loading">
      Loading {what}
    </p>
  );
}

export function LoadFailed({ what, retry }: { what: string; retry: () => void }) {
  return (
    <div className="empty" role="alert">
      <p>Could not load {what}. Check your internet and try again.</p>
      <button type="button" className="button quiet" onClick={retry}>
        Try again
      </button>
    </div>
  );
}
