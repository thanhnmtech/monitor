import { cn } from "@/lib/utils"

/** Pressure-centre mark: two closed isobars around a centre point */
export function LogoMark({ className }: { className?: string }) {
	return (
		<svg
			aria-hidden="true"
			xmlns="http://www.w3.org/2000/svg"
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth="2"
			strokeLinecap="round"
			className={className}
		>
			<path d="M12 2.5c5.6 0 9.5 3.6 9.5 9.2 0 5.9-4.3 9.8-9.8 9.8-5.200 0-9.200-3.800-9.200-9.300 0-5.700 4.100-9.700 9.500-9.700Z" />
			<path d="M12.200 7.500c2.700 0 4.500 1.800 4.500 4.300 0 2.800-2.100 4.700-4.800 4.700-2.500 0-4.400-1.800-4.400-4.400 0-2.700 2-4.600 4.700-4.600Z" />
			<circle cx="12" cy="12" r="1.25" fill="currentColor" stroke="none" />
		</svg>
	)
}

export function Logo({ className }: { className?: string }) {
	return (
		<span
			role="img"
			aria-label="Monitor"
			className={cn("inline-flex items-center gap-[0.4em] font-bold leading-none tracking-tight", className)}
		>
			<LogoMark className="h-[1.05em] w-[1.05em]" />
			<span aria-hidden="true">Monitor</span>
		</span>
	)
}
