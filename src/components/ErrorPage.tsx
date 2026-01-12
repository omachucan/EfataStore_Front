import { isRouteErrorResponse, useRouteError } from "react-router-dom";

export function ErrorPage() {
  const error = useRouteError();

  if (isRouteErrorResponse(error)) {
    return (
      <div>
        <h2>Error {error.status}</h2>
        <p>{error.data?.message ?? "Ocurrió un error"}</p>
      </div>
    );
  }

  return <div>Ocurrió un error inesperado</div>;
}
