import { Navigate } from "react-router";

/** Legacy URL `/work/athletic` → `/work/project/athletic`. */
export default function WorkAthleticRedirectPage() {
  return <Navigate to="/work/project/athletic" replace />;
}
