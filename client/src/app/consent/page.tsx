"use client";

import React from "react";
import Link from "next/link";
import { ChevronLeft, FileCheck, ShieldAlert, History, UserX } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function ConsentPage() {
    return (
        <div className="min-h-screen bg-background p-6 md:p-12">
            <div className="container mx-auto max-w-4xl">
                <div className="mb-8">
                    <Link href="/" className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground mb-4">
                        <ChevronLeft className="h-4 w-4 mr-1" />
                        Back to Home
                    </Link>
                    <div className="flex items-center gap-3 mb-2">
                        <h1 className="text-3xl font-bold tracking-tight">Transparency & Consent</h1>
                        <Badge variant="outline" className="border-green-600 text-green-600">Active</Badge>
                    </div>
                    <p className="text-muted-foreground max-w-2xl">
                        Understand how our AI works, where the data comes from, and your rights.
                    </p>
                </div>

                <div className="space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <FileCheck className="h-5 w-5 text-primary" />
                                Persona Consent Status
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <p className="text-sm text-muted-foreground">
                                All AI personas on Mentora are generated based on real educators who have signed formal consent agreements (Consent ID: #MEN-2024-88A).
                                They receive royalties for their likeness usage.
                            </p>
                            <div className="grid sm:grid-cols-2 gap-4">
                                <div className="p-3 bg-muted rounded-md text-sm border flex justify-between items-center">
                                    <span>Mr. Sharma (Physics)</span>
                                    <Badge className="bg-green-600">Verified</Badge>
                                </div>
                                <div className="p-3 bg-muted rounded-md text-sm border flex justify-between items-center">
                                    <span>Mrs. Al-Fayed (Literature)</span>
                                    <Badge className="bg-green-600">Verified</Badge>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <ShieldAlert className="h-5 w-5 text-primary" />
                                Data Handling & AI Safety
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4 text-sm text-muted-foreground">
                            <p>
                                <strong>No Training on Student Data:</strong> Your interactions and queries are NOT used to train the underlying foundation models.
                            </p>
                            <p>
                                <strong>Curriculum Boundary:</strong> The AI is constrained to answer only within the scope of Grade 11-12 curriculum sources (NCERT, CIE).
                            </p>
                            <p>
                                <strong>Audit Logs:</strong> Every conversation is logged for safety review and is accessible to you below.
                            </p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <History className="h-5 w-5 text-primary" />
                                Audit Log (Preview)
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="border rounded-md divide-y">
                                <div className="p-3 text-xs flex justify-between">
                                    <span className="font-mono text-muted-foreground">2024-01-24 10:45:12</span>
                                    <span>Lesson Interaction: Newton's Laws</span>
                                    <Badge variant="outline">Safe</Badge>
                                </div>
                                <div className="p-3 text-xs flex justify-between">
                                    <span className="font-mono text-muted-foreground">2024-01-24 10:32:05</span>
                                    <span>Persona Selection: Mr. Sharma</span>
                                    <Badge variant="outline">Logged</Badge>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <div className="pt-4 border-t flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">
                            You have control over how you interact with the platform.
                        </span>
                        <Button variant="destructive" size="sm" className="gap-2">
                            <UserX className="h-4 w-4" />
                            Revoke My Consent
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
}
