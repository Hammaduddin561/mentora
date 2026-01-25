"use client";

import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ChevronLeft, Upload, Wand2, PlayCircle } from "lucide-react";

export default function PersonasPage() {
  return (
    <div className="min-h-screen bg-background p-6 md:p-12">
      <div className="container mx-auto max-w-4xl space-y-10">
        <Link
          href="/"
          className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground"
        >
          <ChevronLeft className="h-4 w-4 mr-1" />
          Back to Home
        </Link>

        <div className="space-y-4">
          <h1 className="text-3xl font-bold tracking-tight">Create Your Avatar</h1>
          <p className="text-muted-foreground max-w-2xl">
            This experience uses a consented photo to generate a single talking-photo
            lesson video. Upload an avatar photo, enter a topic, add your HeyGen API
            key, and we will build a voice-synced explanation.
          </p>
          <Link href="/personas/create">
            <Button size="lg" className="gap-2">
              <span className="text-xl leading-none mb-0.5">+</span> Create Your Own
            </Button>
          </Link>
        </div>

        <Card className="p-6">
          <div className="grid gap-4 md:grid-cols-3">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm font-semibold">
                <Upload className="h-4 w-4 text-primary" />
                Upload photo
              </div>
              <p className="text-sm text-muted-foreground">
                Provide a clear, consented portrait to create a photo avatar look.
              </p>
            </div>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm font-semibold">
                <Wand2 className="h-4 w-4 text-primary" />
                Generate script
              </div>
              <p className="text-sm text-muted-foreground">
                We build a structured lesson script based on your topic.
              </p>
            </div>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm font-semibold">
                <PlayCircle className="h-4 w-4 text-primary" />
                Get video
              </div>
              <p className="text-sm text-muted-foreground">
                The final video is rendered by HeyGen and appears when ready.
              </p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
