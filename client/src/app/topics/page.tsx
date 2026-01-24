"use client";

import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ChevronLeft, Lock, Play, Clock, BookOpen } from "lucide-react";
import { useRouter } from "next/navigation";

// Mock Data
const chapters = [
    {
        title: "Chapter 1: Kinematics",
        topics: [
            { id: "1", title: "Introduction to Motion", duration: "5 min", status: "available" },
            { id: "2", title: "Velocity vs Speed", duration: "8 min", status: "available" },
            { id: "3", title: "Acceleration Fundamentals", duration: "12 min", status: "locked" }
        ]
    },
    {
        title: "Chapter 2: Forces & Newton's Laws",
        topics: [
            { id: "4", title: "Newton's First Law", duration: "6 min", status: "locked" },
            { id: "5", title: "Free Body Diagrams", duration: "15 min", status: "locked" }
        ]
    }
];

export default function TopicsPage() {
    const router = useRouter();

    return (
        <div className="min-h-screen bg-background p-6 md:p-12">
            <div className="container mx-auto max-w-4xl">
                <div className="mb-8">
                    <Link href="/personas" className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground mb-4">
                        <ChevronLeft className="h-4 w-4 mr-1" />
                        Back to Personas
                    </Link>
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div>
                            <h1 className="text-3xl font-bold tracking-tight mb-2">Select a Topic</h1>
                            <p className="text-muted-foreground">Physics • High School Curriculum</p>
                        </div>
                        <div className="flex items-center gap-2">
                            <select className="h-10 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
                                <option>Physics</option>
                                <option>Mathematics</option>
                                <option>Chemistry</option>
                            </select>
                        </div>
                    </div>
                </div>

                <div className="space-y-8">
                    {chapters.map((chapter, index) => (
                        <div key={index}>
                            <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                                <BookOpen className="h-5 w-5 text-primary" />
                                {chapter.title}
                            </h2>
                            <div className="grid gap-4">
                                {chapter.topics.map((topic) => (
                                    <Card key={topic.id} className={`transition-all ${topic.status === 'locked' ? 'opacity-60 bg-muted/50' : 'hover:border-primary/50'}`}>
                                        <CardContent className="p-4 flex items-center justify-between">
                                            <div className="flex flex-col gap-1">
                                                <h3 className="font-medium">{topic.title}</h3>
                                                <div className="flex items-center gap-3 text-xs text-muted-foreground">
                                                    <span className="flex items-center gap-1">
                                                        <Clock className="h-3 w-3" />
                                                        {topic.duration} video
                                                    </span>
                                                    {topic.status === 'locked' && (
                                                        <span className="flex items-center gap-1 text-muted-foreground">
                                                            <Lock className="h-3 w-3" />
                                                            Not available
                                                        </span>
                                                    )}
                                                </div>
                                            </div>

                                            {topic.status === 'available' ? (
                                                <Link href={`/lesson?topic=${topic.id}`}>
                                                    <Button size="sm" className="gap-2">
                                                        <Play className="h-3 w-3 fill-current" />
                                                        Start
                                                    </Button>
                                                </Link>
                                            ) : (
                                                <Button size="sm" variant="ghost" disabled>
                                                    <Lock className="h-4 w-4" />
                                                </Button>
                                            )}
                                        </CardContent>
                                    </Card>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
