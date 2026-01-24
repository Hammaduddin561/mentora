"use client";

import React from "react";
import Link from "next/link";
import { ChevronLeft, Shield, Lock, Eye, FileText } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function SafetyPage() {
    return (
        <div className="min-h-screen bg-background p-6 md:p-12">
            <div className="container mx-auto max-w-4xl">
                <div className="mb-8">
                    <Link href="/" className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground mb-4">
                        <ChevronLeft className="h-4 w-4 mr-1" />
                        Back to Home
                    </Link>
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-green-100 dark:bg-green-900/20 rounded-lg text-green-600 dark:text-green-500">
                            <Shield className="h-6 w-6" />
                        </div>
                        <h1 className="text-3xl font-bold tracking-tight">Safety & Ethics</h1>
                    </div>
                    <p className="text-xl text-muted-foreground mt-4 max-w-2xl">
                        Our commitment to Responsible AI is not an afterthought—it's the foundation of Mentora.
                    </p>
                </div>

                <div className="space-y-8">
                    <section className="grid md:grid-cols-2 gap-6">
                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2 text-lg">
                                    <Lock className="h-5 w-5 text-primary" />
                                    Curriculum Grounding
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="text-sm text-muted-foreground leading-relaxed">
                                Unlike generic chatbots, Mentora's AI is strictly "grounded" in verified educational texts (such as NCERT, Oxford Cambridge, and approved textbooks). It will refuse to answer questions outside this educational scope, preventing off-topic or harmful discussions.
                            </CardContent>
                        </Card>

                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2 text-lg">
                                    <FileText className="h-5 w-5 text-primary" />
                                    Consented Personas
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="text-sm text-muted-foreground leading-relaxed">
                                We do not use deepfakes of unauthorized individuals. Every AI persona on our platform is created with the explicit, written consent of the human educator it represents. They retain rights and receive compensation for their likeness interaction.
                            </CardContent>
                        </Card>

                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2 text-lg">
                                    <Eye className="h-5 w-5 text-primary" />
                                    Transparency & Auditing
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="text-sm text-muted-foreground leading-relaxed">
                                Complete transparency is key. Students and parents can access "Audit Logs" of all AI interactions. We clearly label AI-generated content to ensure no user is ever misled about who (or what) they are interacting with.
                            </CardContent>
                        </Card>

                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2 text-lg">
                                    <Shield className="h-5 w-5 text-primary" />
                                    Data Privacy
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="text-sm text-muted-foreground leading-relaxed">
                                Student data is never used to train our foundation models. Your learning patterns are private and used solely to personalize your current session. We adhere to strict data minimization principles.
                            </CardContent>
                        </Card>
                    </section>

                    <section className="bg-muted/30 p-8 rounded-xl border text-center">
                        <h2 className="text-2xl font-bold mb-4">Have specific concerns?</h2>
                        <p className="text-muted-foreground mb-6 max-w-lg mx-auto">
                            Our safety team reviews all flagged interactions within 24 hours. You can also revoke consent for data usage at any time.
                        </p>
                        <div className="flex justify-center gap-4">
                            <Link href="/consent">
                                <Button variant="outline">View Consent Settings</Button>
                            </Link>
                            <Button>Contact Trust & Safety</Button>
                        </div>
                    </section>
                </div>
            </div>
        </div>
    );
}
