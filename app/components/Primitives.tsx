import React from "react";

type SurfaceTone = "plain" | "success" | "warning" | "danger" | "info";

const surfaceStyles: Record<SurfaceTone, React.CSSProperties> = {
  plain: {
    backgroundColor: "rgba(255, 255, 255, 0.9)",
    borderColor: "rgba(44, 62, 80, 0.08)",
  },
  success: {
    backgroundColor: "var(--success)",
    borderColor: "rgba(44, 62, 80, 0.08)",
  },
  warning: {
    backgroundColor: "var(--accent)",
    borderColor: "rgba(44, 62, 80, 0.08)",
  },
  danger: {
    backgroundColor: "var(--danger)",
    borderColor: "rgba(44, 62, 80, 0.08)",
  },
  info: {
    backgroundColor: "var(--secondary)",
    borderColor: "rgba(44, 62, 80, 0.08)",
  },
};

type SurfaceProps = {
  children: React.ReactNode;
  tone?: SurfaceTone;
  className?: string;
  style?: React.CSSProperties;
};

export function Surface({ children, tone = "plain", className = "", style }: SurfaceProps) {
  return (
    <div
      className={`rounded-2xl border shadow-sm ${className}`}
      style={{ ...surfaceStyles[tone], ...style }}
    >
      {children}
    </div>
  );
}

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: SectionHeadingProps) {
  const alignClass = align === "center" ? "text-center items-center" : "text-left items-start";

  return (
    <div className={`flex flex-col gap-2 ${alignClass}`}>
      {eyebrow ? (
        <p className="text-xs font-medium tracking-[0.24em] uppercase text-[var(--subtle)]">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="text-xl font-medium tracking-tight text-[var(--text)]">{title}</h2>
      {description ? (
        <p className="text-sm leading-relaxed text-[var(--subtle)]">{description}</p>
      ) : null}
    </div>
  );
}

type SoftButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost" | "danger";
};

export function SoftButton({ variant = "primary", className = "", ...props }: SoftButtonProps) {
  const styles: Record<NonNullable<SoftButtonProps["variant"]>, React.CSSProperties> = {
    primary: {
      backgroundColor: "var(--primary)",
      color: "var(--text)",
      borderColor: "rgba(44, 62, 80, 0.08)",
    },
    secondary: {
      backgroundColor: "var(--secondary)",
      color: "var(--text)",
      borderColor: "rgba(44, 62, 80, 0.08)",
    },
    ghost: {
      backgroundColor: "rgba(255, 255, 255, 0.76)",
      color: "var(--text)",
      borderColor: "rgba(44, 62, 80, 0.12)",
    },
    danger: {
      backgroundColor: "var(--danger)",
      color: "var(--text)",
      borderColor: "rgba(44, 62, 80, 0.08)",
    },
  };

  return (
    <button
      {...props}
      className={`soft-button rounded-full border px-5 py-3 text-sm font-medium ${className}`}
      style={{ ...styles[variant], ...props.style }}
    />
  );
}

type SkeletonBlockProps = {
  className?: string;
};

export function SkeletonBlock({ className = "" }: SkeletonBlockProps) {
  return <div className={`shimmer rounded-xl ${className}`} aria-hidden="true" />;
}

type SoftPillProps = {
  active?: boolean;
  children: React.ReactNode;
};

export function SoftPill({ active = false, children }: SoftPillProps) {
  return (
    <span
      className="inline-flex items-center rounded-full px-3 py-1 text-xs font-medium"
      style={{
        backgroundColor: active ? "rgba(255, 255, 255, 0.92)" : "transparent",
        color: "var(--text)",
      }}
    >
      {children}
    </span>
  );
}