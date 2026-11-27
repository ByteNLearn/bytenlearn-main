export function WhatsAppIcon({ size = 20, color = "#25D366", className = "", style = {} }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={{ display: "inline-block", verticalAlign: "middle", flexShrink: 0, ...style }}
      aria-label="WhatsApp"
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12.012 2C6.486 2 2 6.48 2 12c0 1.82.49 3.53 1.34 5.01L2 22l5.13-1.31A9.957 9.957 0 0012.012 22C17.538 22 22.024 17.52 22.024 12c0-5.52-4.486-10-10.012-10zm5.82 14.15c-.24.68-1.2 1.25-1.66 1.31-.43.05-.98.07-2.81-.69-2.34-.97-3.85-3.36-3.97-3.52-.12-.16-.95-1.26-.95-2.41 0-1.15.6-1.71.82-1.94.21-.23.47-.29.63-.29.15 0 .31 0 .45.01.15.01.34-.06.53.41.2.47.68 1.65.74 1.77.06.12.1.26.02.42-.08.16-.12.25-.23.39-.12.14-.25.31-.35.41-.12.12-.24.25-.1.49.14.24.61 1.01 1.31 1.63.9.8 1.65 1.05 1.89 1.17.24.12.37.1.51-.06.14-.16.59-.69.75-.92.16-.23.31-.2.53-.12.22.08 1.37.65 1.6.76.24.12.39.18.45.28.06.1.06.57-.18 1.25z"
        fill={color}
      />
    </svg>
  );
}

export function PhoneIcon({ size = 16, color = "currentColor", className = "", style = {} }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      style={{ display: "inline-block", verticalAlign: "middle", flexShrink: 0, ...style }}
      aria-label="Phone"
    >
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}
