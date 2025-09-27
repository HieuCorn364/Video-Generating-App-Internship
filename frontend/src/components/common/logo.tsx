import { CloudSun } from "lucide-react"

interface LogoProps {
    className?: string
    size?: "sm" | "md" | "lg" | "xl"
}

export function Logo({ className = "", size = "lg" }: LogoProps) {
    const sizeClasses = {
        sm: "text-lg",
        md: "text-xl",
        lg: "text-2xl",
        xl: "text-4xl",
    }

    return (
        <div className={`flex font-bold ${sizeClasses[size]} ${className}`}>
            <span className="flex gap-2 text-gray-800 dark:text-white">
                <CloudSun />
                Sun
            </span>
            <span className="text-gray-400">-AI</span>
        </div>
    )
}
  