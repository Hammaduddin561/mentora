"use client";

import React from "react";
import Link from "next/link";
import { ChevronLeft, Book, Check, Download } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

// Mock Data
const subjects = [
    {
        name: "Physics (Class 11-12)",
        board: "CBSE / NCERT",
        topics: ["Kinematics", "Laws of Motion", "Thermodynamics", "Oscillations"],
        status: "Live"
    },
    {
        name: "Mathematics (Class 10-12)",
        board: "Common Core / IB",
        topics: ["Calculus", "Algebra", "Probability", "Vectors"],
        status: "Beta"
    },
    {
        name: "English Literature",
        board: "Universal",
        topics: ["Shakespearean Drama", "Modern Poetry", "Essay Writing Structure"],
        status: "Live"
    }
];

export default function CurriculumPage() {
    return (
        <div className="min-h-screen bg-background p-6 md:p-12">
            <div className="container mx-auto max-w-4xl">
                <div className="mb-8">
                    <Link href="/" className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground mb-4">
                        <ChevronLeft className="h-4 w-4 mr-1" />
                        Back to Home
                    </Link>
                    <h1 className="text-3xl font-bold tracking-tight mb-4">Curriculum Overview</h1>
                    <p className="text-xl text-muted-foreground leading-relaxed max-w-2xl">
                        Mentora covers a wide range of standard academic subjects, strictly aligned with recognized educational boards.
                    </p>
                </div>

                <div className="space-y-8">
                    {subjects.map((subject, idx) => (
                        <Card key={idx} className="overflow-hidden">
                            <div className="border-l-4 border-primary h-full">
                                <CardHeader className="bg-muted/20 pb-4">
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <div className="flex items-center gap-3 mb-2">
                                                <CardTitle className="text-xl">{subject.name}</CardTitle>
                                                <Badge variant={subject.status === 'Live' ? 'default' : 'secondary'}>{subject.status}</Badge>
                                            </div>
                                            <p className="text-sm text-muted-foreground flex items-center gap-2">
                                                <Book className="h-4 w-4" />
                                                Aligned with: <span className="font-medium text-foreground">{subject.board}</span>
                                            </p>
                                        </div>
                                    </div>
                                </CardHeader>
                                <CardContent className="pt-6">
                                    <h4 className="text-sm font-semibold mb-3">Key Modules:</h4>
                                    <div className="grid sm:grid-cols-2 gap-2">
                                        {subject.topics.map((topic, i) => (
                                            <div key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                                                <Check className="h-3 w-3 text-green-600" />
                                                {topic}
                                            </div>
                                        ))}
                                        <div className="text-sm text-muted-foreground italic pl-5">+ 14 more modules</div>
                                    </div>
                                </CardContent>
                            </div>
                        </Card>
                    ))}

                    <section className="border rounded-xl p-8 bg-zinc-50 dark:bg-zinc-900/50 flex flex-col md:flex-row items-center justify-between gap-6">
                        <div>
                            <h3 className="text-lg font-semibold mb-2">Download Syllabus Guide</h3>
                            <p className="text-muted-foreground text-sm max-w-md">
                                Get the detailed breakdown of every topic and sub-topic covered by our AI personas for the current academic year.
                            </p>
                        </div>
                        <Button variant="outline" className="gap-2">
                            <Download className="h-4 w-4" />
                            Download PDF
                        </Button>
                    </section>
                </div>
            </div>
        </div>
    );
}
