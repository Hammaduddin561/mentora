"use client"

import { Area, AreaChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from "recharts"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

const data = [
    { name: "MON", value: 30 },
    { name: "TUE", value: 45 },
    { name: "WED", value: 35 },
    { name: "THU", value: 55 },
    { name: "FRI", value: 40 },
    { name: "SAT", value: 75 },
    { name: "SUN", value: 65 },
]

export function MasteryChart() {
    return (
        <Card className="col-span-4 border-none shadow-sm ring-1 ring-zinc-200 dark:ring-zinc-800">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
                <div className="space-y-1">
                    <CardTitle className="text-base font-semibold">Mastery Trend</CardTitle>
                    <CardDescription className="text-sm">Accuracy measured across curated assessments</CardDescription>
                </div>
                <div className="flex bg-muted/50 p-0.5 rounded-lg">
                    <Button variant="secondary" size="sm" className="h-7 text-xs px-3 shadow-none bg-white dark:bg-zinc-800">WEEKLY</Button>
                    <Button variant="ghost" size="sm" className="h-7 text-xs px-3 text-muted-foreground hover:bg-transparent">MONTHLY</Button>
                </div>
            </CardHeader>
            <CardContent className="pl-0">
                <div className="h-[200px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={data}>
                            <defs>
                                <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.1} />
                                    <stop offset="95%" stopColor="#4f46e5" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <XAxis
                                dataKey="name"
                                stroke="#888888"
                                fontSize={10}
                                tickLine={false}
                                axisLine={false}
                                tickMargin={10}
                                fontWeight={500}
                                interval={0}
                            />
                            <Tooltip
                                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                cursor={{ stroke: '#4f46e5', strokeWidth: 1, strokeDasharray: '4 4' }}
                            />
                            <Area
                                type="monotone"
                                dataKey="value"
                                stroke="#4f46e5"
                                strokeWidth={3}
                                fillOpacity={1}
                                fill="url(#colorValue)"
                            />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            </CardContent>
        </Card>
    )
}
