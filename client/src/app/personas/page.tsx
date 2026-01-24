"use client";

import React from "react";
import Link from "next/link";
import { PersonaCard, Persona } from "@/components/PersonaCard";
import { Button } from "@/components/ui/button";
import { ChevronLeft } from "lucide-react";
import { useRouter } from "next/navigation";

// Mock Data
const personas: Persona[] = [
    {
        id: "1",
        name: "Mr. Sharma",
        role: "Physics Teacher",
        imageUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop",
        tone: "Patient, encouraging, uses real-world analogies",
        subjects: ["Physics", "Mathematics", "Mechanics"]
    },
    {
        id: "2",
        name: "Mrs. Al-Fayed",
        role: "Literature Professor",
        imageUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop",
        tone: "Inquisitive, analytical, focused on critical thinking",
        subjects: ["Literature", "History", "Writing"]
    },
    {
        id: "3",
        name: "Dr. Chen",
        role: "Coding Mentor",
        imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
        tone: "Precise, structured, practical coding focus",
        subjects: ["Computer Science", "Algorithms", "Web Dev"]
    },
    {
        id: "4",
        name: "Sarah Jenkins",
        role: "Biology Tutor",
        imageUrl: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop",
        tone: "Enthusiastic, visual, connects concepts to life",
        subjects: ["Biology", "Chemistry", "Ecology"]
    }
];

export default function PersonasPage() {
    const router = useRouter();

    const handleSelect = (id: string) => {
        // Navigate to topics selection
        router.push(`/topics?persona=${id}`);
    };

    return (
        <div className="min-h-screen bg-background p-6 md:p-12">
            <div className="container mx-auto max-w-5xl">
                <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
                    <div>
                        <Link href="/" className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground mb-4">
                            <ChevronLeft className="h-4 w-4 mr-1" />
                            Back to Home
                        </Link>
                        <h1 className="text-3xl font-bold tracking-tight mb-2">Choose your Guide</h1>
                        <p className="text-muted-foreground max-w-2xl">
                            Select a consented AI persona to guide you through your learning journey.
                            All voices and likenesses are used with explicit permission.
                        </p>
                    </div>
                    <Link href="/personas/create">
                        <Button variant="outline" className="gap-2">
                            <span className="text-xl leading-none mb-0.5">+</span> Create Your Own
                        </Button>
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {personas.map((persona) => (
                        <PersonaCard
                            key={persona.id}
                            persona={persona}
                            onSelect={handleSelect}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
}
