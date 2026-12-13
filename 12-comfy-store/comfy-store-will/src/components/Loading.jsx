const Loading = () => {
  return (
    <div role="status" className="flex min-h-[70vh] items-center justify-center">
      <span className="loading loading-ring loading-lg" aria-hidden="true" />
      <span className="sr-only">Loading page…</span>
    </div>
  );
};

export default Loading;
