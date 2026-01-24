"use client";

import React from "react";
import Link from "next/link";
import { ChevronLeft, Users, Zap, BookOpen, ShieldCheck } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function AboutPage() {
    return (
        <div className="min-h-screen bg-background p-6 md:p-12">
            <div className="container mx-auto max-w-4xl">
                <div className="mb-8">
                    <Link href="/" className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground mb-4">
                        <ChevronLeft className="h-4 w-4 mr-1" />
                        Back to Home
                    </Link>
                    <h1 className="text-3xl font-bold tracking-tight mb-4">About Mentora AI</h1>
                    <p className="text-xl text-muted-foreground leading-relaxed max-w-2xl">
                        We are reimagining education by combining the warmth of familiar mentors with the precision of responsible AI.
                    </p>
                </div>

                <div className="grid gap-8 my-12">
                    {/* Mission Section */}
                    <section className="space-y-4">
                        <h2 className="text-2xl font-semibold tracking-tight">Our Mission</h2>
                        <p className="leading-7 text-muted-foreground">
                            Education shouldn't feel robotic. Our goal is to make AI-driven learning feel human, safe, and deeply personalized.
                            By partnering with real educators to create "Consented Personas," we ensure that learners get the best of both worlds:
                            the availability of an AI and the teaching style of a trusted expert.
                        </p>
                    </section>

                    {/* How it Works */}
                    <section className="space-y-6">
                        <h2 className="text-2xl font-semibold tracking-tight">How It Works</h2>
                        <div className="grid md:grid-cols-2 gap-6">
                            <Card>
                                <CardContent className="pt-6">
                                    <Users className="h-8 w-8 text-primary mb-4" />
                                    <h3 className="font-semibold mb-2">1. Choose a Guide</h3>
                                    <p className="text-sm text-muted-foreground">
                                        Select an AI tutor based on their teaching style—whether you need the patience of Mr. Sharma or the rigorous logic of Dr. Chen.
                                    </p>
                                </CardContent>
                            </Card>
                            <Card>
                                <CardContent className="pt-6">
                                    <BookOpen className="h-8 w-8 text-primary mb-4" />
                                    <h3 className="font-semibold mb-2">2. Pick a Topic</h3>
                                    <p className="text-sm text-muted-foreground">
                                        Navigate through our structured, curriculum-aligned chapters. No random browsing—just focused learning paths.
                                    </p>
                                </CardContent>
                            </Card>
                            <Card>
                                <CardContent className="pt-6">
                                    <Zap className="h-8 w-8 text-primary mb-4" />
                                    <h3 className="font-semibold mb-2">3. Interactive Lessons</h3>
                                    <p className="text-sm text-muted-foreground">
                                        Watch video lessons generated in real-time. Pause to ask questions, request examples, or get simplifications instantly.
                                    </p>
                                </CardContent>
                            </Card>
                            <Card>
                                <CardContent className="pt-6">
                                    <ShieldCheck className="h-8 w-8 text-primary mb-4" />
                                    <h3 className="font-semibold mb-2">4. Learn Safely</h3>
                                    <p className="text-sm text-muted-foreground">
                                        Rest easy knowing every response is grounded in verified educational sources, with zero tolerance for hallucinations or unsafe content.
                                    </p>
                                </CardContent>
                            </Card>
                        </div>
                    </section>

                    <div className="flex justify-center pt-8">
                        <Link href="/personas">
                            <Button size="lg" className="px-8">Start Your Journey</Button>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
