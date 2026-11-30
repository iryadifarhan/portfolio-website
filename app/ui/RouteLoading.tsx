export default function RouteLoading() {
  return (
    <div role="status">
      <span className="sr-only">Loading page</span>
      <div className="route-loading" aria-hidden="true">
        <div className="route-loading-fill" />
      </div>
    </div>
  );
}
