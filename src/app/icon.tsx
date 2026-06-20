import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

/** Dynamic favicon — a leaf mark on the brand-dark tile. */
export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #0F172A, #0B2018)",
          borderRadius: "8px",
        }}
      >
        <div
          style={{
            width: "16px",
            height: "16px",
            borderRadius: "50% 50% 50% 0",
            transform: "rotate(45deg)",
            background: "linear-gradient(135deg, #7CFF5E, #22C55E)",
            display: "flex",
          }}
        />
      </div>
    ),
    { ...size },
  );
}
