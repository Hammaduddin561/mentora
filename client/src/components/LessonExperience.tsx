"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { HeygenPhotoVideo } from "@/components/HeygenPhotoVideo";
import {
  BookOpen,
  ChevronLeft,
  RotateCcw,
  Send,
  Shield,
  Sparkles,
} from "lucide-react";

type LessonExperienceProps = {
  backHref: string;
  backLabel: string;
  title: string;
  badgeText: string;
};

export function LessonExperience({
  backHref,
  backLabel,
  title,
  badgeText,
}: LessonExperienceProps) {
  const [query, setQuery] = useState("");
  const [messages, setMessages] = useState<
    { role: "user" | "ai"; content: string }[]
  >([
    {
      role: "ai",
      content:
        "Hello! I'm your AI tutor. Ask me to simplify, add examples, or connect concepts to the curriculum.",
    },
  ]);

  const handleAsk = () => {
    if (!query.trim()) return;
    setMessages((prev) => [...prev, { role: "user", content: query }]);
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          role: "ai",
          content:
            "Great question. I can break it down step-by-step or give a real-world example. Which would you prefer?",
        },
      ]);
    }, 800);
    setQuery("");
  };

  return (
    <div className="h-screen bg-background flex flex-col overflow-hidden">
      <header className="border-b h-14 flex items-center px-4 shrink-0 bg-background z-20">
        <Link
          href={backHref}
          className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground mr-4"
        >
          <ChevronLeft className="h-4 w-4" />
          {backLabel}
        </Link>
        <div className="flex items-center gap-2">
          <span className="font-semibold">{title}</span>
          <Badge variant="outline" className="text-xs font-normal text-muted-foreground">
            {badgeText}
          </Badge>
        </div>
      </header>

      <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
        <main className="flex-1 p-4 md:p-6 overflow-y-auto flex flex-col gap-6 bg-zinc-50/50 dark:bg-zinc-900/20">
          <div className="max-w-4xl mx-auto w-full space-y-4">
            <HeygenPhotoVideo />

            <div className="grid md:grid-cols-2 gap-4">
              <Card className="p-4 bg-background">
                <h3 className="font-semibold mb-2 flex items-center gap-2">
                  <BookOpen className="h-4 w-4 text-primary" /> Key Concepts
                </h3>
                <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                  <li>Focus on the core idea and the steps that make it work.</li>
                  <li>Connect the concept to real-world outcomes and examples.</li>
                  <li>Explain why the topic matters in practice.</li>
                </ul>
              </Card>
              <Card className="p-4 bg-background">
                <h3 className="font-semibold mb-2 flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-primary" /> Sources
                </h3>
                <p className="text-xs text-muted-foreground">
                  Curriculum-aligned explanations and grounded summaries.
                  <br />
                  Ask for citations or a simplified breakdown in chat.
                </p>
              </Card>
            </div>
          </div>
        </main>

        <aside className="w-full md:w-80 lg:w-96 border-l bg-background flex flex-col h-1/2 md:h-full">
          <div className="p-3 border-b bg-muted/20 flex items-center justify-between">
            <span className="text-sm font-medium">Classroom Chat</span>
            <Button variant="ghost" size="icon" className="h-8 w-8">
              <RotateCcw className="h-4 w-4" />
            </Button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] rounded-lg p-3 text-sm ${
                    msg.role === "user"
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted border"
                  }`}
                >
                  {msg.content}
                </div>
              </div>
            ))}
            <div className="flex gap-2 flex-wrap">
              <Button
                variant="outline"
                size="sm"
                className="text-xs h-7"
                onClick={() => setQuery("Simplify this explanation")}
              >
                Simplify
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="text-xs h-7"
                onClick={() => setQuery("Give another example")}
              >
                Give example
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="text-xs h-7"
                onClick={() => setQuery("Why does this matter?")}
              >
                Why it matters
              </Button>
            </div>
          </div>

          <div className="p-4 border-t mt-auto">
            <div className="flex items-center gap-2 text-[10px] text-muted-foreground mb-2 justify-center">
              <Shield className="h-3 w-3" /> Responses are grounded in curriculum sources
            </div>
            <div className="flex gap-2">
              <Input
                placeholder="Ask about this lesson..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleAsk()}
              />
              <Button size="icon" onClick={handleAsk}>
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
