interface IconProps {
  className?: string;
}

const baseProps = {
  viewBox: "0 0 20 20",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "square" as const,
  strokeLinejoin: "miter" as const,
  "aria-hidden": true,
};

export function ScopeIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg {...baseProps} className={className}>
      <circle cx="8.5" cy="8.5" r="5" />
      <path d="M12.5 12.5L17 17" />
    </svg>
  );
}

export function ArchitectureIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg {...baseProps} className={className}>
      <rect x="3" y="3" width="5" height="5" />
      <rect x="12" y="3" width="5" height="5" />
      <rect x="7.5" y="12" width="5" height="5" />
      <path d="M5.5 8V10H14.5V8M10 10V12" />
    </svg>
  );
}

export function InterfaceIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg {...baseProps} className={className}>
      <rect x="2.5" y="3.5" width="15" height="13" />
      <path d="M2.5 7.5H17.5M8 7.5V16.5" />
    </svg>
  );
}

export function EngineeringIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg {...baseProps} className={className}>
      <path d="M6.5 6L2.5 10L6.5 14M13.5 6L17.5 10L13.5 14M11.2 4.5L8.8 15.5" />
    </svg>
  );
}

export function DeployIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg {...baseProps} className={className}>
      <path d="M3 10L17 3L13 17L9.5 11.5L3 10Z" />
      <path d="M17 3L9.5 11.5" />
    </svg>
  );
}

export function MailIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg {...baseProps} className={className}>
      <rect x="2.5" y="4.5" width="15" height="11" />
      <path d="M3 5.5L10 10.5L17 5.5" />
    </svg>
  );
}

export function GithubIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg {...baseProps} className={className}>
      <path d="M7.5 15.5C4.5 16.5 4.5 14 3 13.5M12.5 17V14.3C12.5 13.4 12.2 12.8 11.7 12.4C14.3 12.1 16.5 11 16.5 7.5C16.5 6.4 16.1 5.4 15.4 4.7C15.6 4.1 15.6 3.1 15.1 2.4C15.1 2.4 14.2 2.1 12.4 3.4C11 3 9 3 7.6 3.4C5.8 2.1 4.9 2.4 4.9 2.4C4.4 3.1 4.4 4.1 4.6 4.7C3.9 5.4 3.5 6.4 3.5 7.5C3.5 11 5.7 12.1 8.3 12.4C7.8 12.8 7.5 13.4 7.5 14.3V17" />
    </svg>
  );
}

export function ArchiveGridIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg {...baseProps} className={className}>
      <rect x="3" y="3" width="5.5" height="5.5" />
      <rect x="11.5" y="3" width="5.5" height="5.5" />
      <rect x="3" y="11.5" width="5.5" height="5.5" />
      <rect x="11.5" y="11.5" width="5.5" height="5.5" />
    </svg>
  );
}

export function PinIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg {...baseProps} className={className}>
      <path d="M10 17.5C10 17.5 15.5 12.6 15.5 8.5C15.5 5.46 13.04 3 10 3C6.96 3 4.5 5.46 4.5 8.5C4.5 12.6 10 17.5 10 17.5Z" />
      <circle cx="10" cy="8.5" r="2" />
    </svg>
  );
}

export function ArrowRightIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg {...baseProps} className={className}>
      <path d="M3.5 10H16.5M11.5 5L16.5 10L11.5 15" />
    </svg>
  );
}

export function ArrowLeftIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg {...baseProps} className={className}>
      <path d="M16.5 10H3.5M8.5 5L3.5 10L8.5 15" />
    </svg>
  );
}

export function CopyIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg {...baseProps} className={className}>
      <rect x="7" y="7" width="10" height="10" />
      <path d="M13 7V3H3V13H7" />
    </svg>
  );
}

export function CheckIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg {...baseProps} className={className}>
      <path d="M4 10.5L8 14.5L16.5 5.5" />
    </svg>
  );
}

export function AlertIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg {...baseProps} className={className}>
      <path d="M10 3L17.5 16.5H2.5L10 3Z" />
      <path d="M10 8V11.5M10 14H10.01" />
    </svg>
  );
}

export function MenuIcon({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg {...baseProps} className={className}>
      <path d="M3 6H17M3 10H17M3 14H17" />
    </svg>
  );
}

export function CloseIcon({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg {...baseProps} className={className}>
      <path d="M4.5 4.5L15.5 15.5M15.5 4.5L4.5 15.5" />
    </svg>
  );
}

export function SearchIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg {...baseProps} className={className}>
      <circle cx="9" cy="9" r="5.5" />
      <path d="M13.2 13.2L17 17" />
    </svg>
  );
}
