type IconName =
  | "shield"
  | "refresh"
  | "printer"
  | "check"
  | "alert"
  | "script"
  | "flow";

interface IconProps {
  name: IconName;
  className?: string;
}

export function Icon({ name, className = "" }: IconProps) {
  const common = {
    className: `icon ${className}`,
    viewBox: "0 0 24 24",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
    "aria-hidden": true,
  };

  switch (name) {
    case "shield":
      return (
        <svg {...common}>
          <path d="M12 3 19 6v5c0 4.7-2.8 8-7 10-4.2-2-7-5.3-7-10V6l7-3Z" />
          <path d="m9 12 2 2 4-5" />
        </svg>
      );
    case "refresh":
      return (
        <svg {...common}>
          <path d="M20 12a8 8 0 0 1-14.5 4.7" />
          <path d="M4 12a8 8 0 0 1 14.5-4.7" />
          <path d="M18 3v4h-4" />
          <path d="M6 21v-4h4" />
        </svg>
      );
    case "printer":
      return (
        <svg {...common}>
          <path d="M7 8V4h10v4" />
          <path d="M7 17H5a2 2 0 0 1-2-2v-4a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v4a2 2 0 0 1-2 2h-2" />
          <path d="M7 14h10v6H7z" />
        </svg>
      );
    case "check":
      return (
        <svg {...common}>
          <path d="m5 13 4 4L19 7" />
        </svg>
      );
    case "alert":
      return (
        <svg {...common}>
          <path d="M12 3 22 20H2L12 3Z" />
          <path d="M12 9v4" />
          <path d="M12 17h.01" />
        </svg>
      );
    case "script":
      return (
        <svg {...common}>
          <path d="M8 4h10v14a3 3 0 0 1-3 3H7a3 3 0 0 0 3-3V6a2 2 0 0 0-2-2Z" />
          <path d="M6 4a2 2 0 0 0-2 2v12a3 3 0 0 0 3 3" />
          <path d="M11 9h4" />
          <path d="M11 13h4" />
        </svg>
      );
    case "flow":
      return (
        <svg {...common}>
          <path d="M4 6h5v5H4z" />
          <path d="M15 6h5v5h-5z" />
          <path d="M4 15h5v5H4z" />
          <path d="M15 15h5v5h-5z" />
          <path d="M9 8.5h6" />
          <path d="M6.5 11v4" />
          <path d="M18 11v4" />
        </svg>
      );
  }
}
