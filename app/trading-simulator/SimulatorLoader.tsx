"use client";

import dynamic from "next/dynamic";

// The chart needs the browser (canvas, window size), so it is loaded on the client only.
const Simulator = dynamic(() => import("./Simulator"), {
  ssr: false,
  loading: () => (
    <div
      className="force-dark"
      style={{
        margin: "28px 0 8px",
        height: 640,
        borderRadius: 16,
        border: "1px solid rgba(243,238,230,0.1)",
        background: "#100f0c",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "#a39e94",
        fontSize: "0.95rem",
      }}
    >
      Loading the chart…
    </div>
  ),
});

export default function SimulatorLoader() {
  return <Simulator />;
}
