import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";

interface MetricCardProps {
    title: string;
    mainValue: string;
    subValue?: string;
    footerText: string;
    icon: LucideIcon;
    trend?: string;
    trendUp?: boolean;
    progressBarValue?: number;
    iconColorClass?: string;
    iconBgClass?: string;
}

export const MetricCard: React.FC<MetricCardProps> = ({
    title,
    mainValue,
    subValue,
    footerText,
    icon: Icon,
    trend,
    trendUp,
    progressBarValue,
    iconColorClass = "text-primary",
    iconBgClass = "bg-primary/10"
}) => {
    return (
        <Card className="border-none shadow-sm ring-1 ring-zinc-200 dark:ring-zinc-800">
            <CardContent className="p-6">
                <div className="flex justify-between items-start mb-4">
                    <span className="text-xs font-bold text-muted-foreground uppercase tracking-wider">{title}</span>
                    <div className={`p-2 rounded-full ${iconBgClass} ${iconColorClass}`}>
                        <Icon className="h-4 w-4" />
                    </div>
                </div>

                <div className="flex items-baseline gap-2 mb-2">
                    <h2 className="text-3xl font-bold tracking-tight">{mainValue}</h2>
                    {subValue && <span className="text-xl text-muted-foreground font-medium">{subValue}</span>}
                    {trend && (
                        <span className={`text-xs font-bold px-1.5 py-0.5 rounded ${trendUp ? 'text-green-600 bg-green-100' : 'text-red-600 bg-red-100'}`}>
                            {trend}
                        </span>
                    )}
                </div>

                {progressBarValue !== undefined && (
                    <div className="h-2 w-full bg-zinc-100 rounded-full mb-3 overflow-hidden">
                        <div className="h-full bg-indigo-600 rounded-full" style={{ width: `${progressBarValue}%` }} />
                    </div>
                )}

                <p className="text-xs text-muted-foreground">{footerText}</p>
            </CardContent>
        </Card>
    );
};
