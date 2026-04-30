import { useEffect } from "react";
import { useNavigate } from "react-router";

/** Legacy `/intro` path redirects to home. */
export default function IntroPage() {
  const navigate = useNavigate();

  useEffect(() => {
    navigate("/", { replace: true });
  }, [navigate]);

  return <div className="size-full bg-[#f9f3e7]" aria-hidden />;
}
