import { Outlet } from "react-router";
import { DesignCanvas } from "@/app/components/DesignCanvas";

export default function DesignCanvasLayout() {
  return (
    <DesignCanvas>
      <Outlet />
    </DesignCanvas>
  );
}
