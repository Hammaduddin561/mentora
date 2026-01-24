"use client";

import React from "react";
import Link from "next/link";
import { ChevronLeft, Download, BookOpen, Clock, CheckCircle, TrendingUp, Sparkles, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MetricCard } from "@/components/MetricCard";
import { MasteryChart } from "@/components/MasteryChart";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";

export default function DashboardPage() {
    return (
        <div className="min-h-screen bg-zinc-50/50 dark:bg-black p-6 md:p-12">
            <div className="container mx-auto max-w-6xl">
                {/* Navigation & Header */}
                <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
                    <div>
                        <Link href="/" className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground mb-4">
                            <ChevronLeft className="h-4 w-4 mr-1" />
                            Back to Home
                        </Link>
                        <h1 className="text-3xl font-bold tracking-tight mb-2">Mentora Progress</h1>
                        <p className="text-muted-foreground">Validated academic insights and curriculum mastery overview.</p>
                    </div>
                    <Button variant="outline" className="gap-2 bg-white dark:bg-zinc-900">
                        <Download className="h-4 w-4" />
                        Export Academic Record
                    </Button>
                </div>

                {/* Metric Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    <MetricCard
                        title="Lessons Completed"
                        mainValue="12"
                        subValue="/ 20"
                        footerText="Next: Monetary Policy Constraints"
                        icon={BookOpen}
                        iconColorClass="text-indigo-600 dark:text-indigo-400"
                        iconBgClass="bg-indigo-50 dark:bg-indigo-900/20"
                        progressBarValue={60}
                    />
                    <MetricCard
                        title="Quiz Accuracy"
                        mainValue="88.4%"
                        footerText="Consistently above cohort average"
                        icon={CheckCircle}
                        iconColorClass="text-indigo-600 dark:text-indigo-400"
                        iconBgClass="bg-indigo-50 dark:bg-indigo-900/20"
                        trend="~ 2.1%"
                        trendUp={true}
                    />
                    <MetricCard
                        title="Time Spent"
                        mainValue="14h 35m"
                        footerText="Focus duration: High Quality Engagement"
                        icon={Clock}
                        iconColorClass="text-indigo-600 dark:text-indigo-400"
                        iconBgClass="bg-indigo-50 dark:bg-indigo-900/20"
                    />
                </div>

                {/* Chart Section */}
                <div className="mb-8">
                    <MasteryChart />
                </div>

                {/* Bottom Section */}
                <div className="grid md:grid-cols-2 gap-8">
                    {/* Curriculum Review */}
                    <div className="bg-white dark:bg-zinc-900 rounded-xl p-6 shadow-sm ring-1 ring-zinc-200 dark:ring-zinc-800">
                        <div className="flex items-center justify-between mb-6">
                            <div className="flex items-center gap-2">
                                <div className="h-2 w-2 rounded-full bg-indigo-600" />
                                <h3 className="font-semibold text-lg">Curriculum Review</h3>
                            </div>
                            <span className="text-xs font-bold text-muted-foreground uppercase tracking-wider">3 Topics Flagged</span>
                        </div>

                        <div className="space-y-6">
                            <div>
                                <h4 className="font-medium text-sm mb-1">Monetary Policy Neutrality</h4>
                                <p className="text-sm text-zinc-500 mb-3">Minor inconsistencies observed in long-run equilibrium assessments.</p>
                                <Badge variant="secondary" className="text-[10px] bg-zinc-100 text-zinc-600 hover:bg-zinc-200">READING 4.2</Badge>
                            </div>
                            <div className="h-px bg-zinc-100 dark:bg-zinc-800" />
                            <div>
                                <h4 className="font-medium text-sm mb-1">Phillips Curve Shifts</h4>
                                <p className="text-sm text-zinc-500 mb-3">Consider differentiating between supply-side and demand-side shocks.</p>
                                <Badge variant="secondary" className="text-[10px] bg-zinc-100 text-zinc-600 hover:bg-zinc-200">READING 5.1</Badge>
                            </div>

                            <Button variant="ghost" className="w-full text-indigo-600 hover:text-indigo-700 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 text-xs font-bold tracking-wide uppercase mt-2">
                                See Detailed Syllabus
                            </Button>
                        </div>
                    </div>

                    {/* Insight Card */}
                    <div className="bg-[#111827] text-white rounded-xl p-8 relative overflow-hidden flex flex-col justify-between shadow-lg">
                        <div className="relative z-10">
                            <div className="flex items-start gap-4 mb-6">
                                <div className="h-12 w-12 rounded-full bg-indigo-500 flex items-center justify-center text-white shrink-0">
                                    <Sparkles className="h-6 w-6" />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-lg">Mentora Insight</h3>
                                    <p className="text-zinc-400 text-sm">Dr. Aris (Curriculum Persona)</p>
                                </div>
                            </div>

                            <blockquote className="text-zinc-300 text-sm italic leading-relaxed mb-8 pl-4 border-l-2 border-indigo-500/50">
                                "Your grasp of foundational macroeconomic principles remains strong. I've noted a slight divergence in your recent responses regarding long-term fiscal policy. Focusing on the relationship between debt-to-GDP ratios would solidify your current understanding of Chapter 8."
                            </blockquote>

                            <div className="bg-[#1f2937] rounded-lg p-4 mb-8 flex items-center gap-4">
                                <div className="h-10 w-10 bg-indigo-500/10 rounded flex items-center justify-center text-indigo-400 shrink-0">
                                    <TrendingUp className="h-5 w-5" />
                                </div>
                                <div>
                                    <h4 className="font-semibold text-sm">Fiscal Multiplier Effects</h4>
                                    <p className="text-[10px] text-zinc-500 uppercase tracking-wider">Mastery: 74% • 20M Target</p>
                                </div>
                            </div>
                        </div>

                        <Button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-6 relative z-10">
                            Resume Persona Session
                            <ArrowRight className="h-4 w-4 ml-2" />
                        </Button>

                        {/* Background Decoration */}
                        <div className="absolute top-0 right-0 p-32 bg-indigo-600/10 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none" />
                        <div className="absolute bottom-0 left-0 p-24 bg-purple-600/10 rounded-full blur-2xl -ml-12 -mb-12 pointer-events-none" />
                    </div>
                </div>

                {/* Footer info */}
                <div className="mt-12 flex items-center gap-2 text-[10px] text-zinc-400 uppercase tracking-wider font-semibold">
                    <div className="h-4 w-4 bg-zinc-200 dark:bg-zinc-800 rounded flex items-center justify-center">
                        <span className="block h-2 w-2 rounded-full border border-zinc-400" />
                    </div>
                    Mentora Safe Environment • Grounded Curriculum v2.4
                </div>
            </div>
        </div>
    );
}
