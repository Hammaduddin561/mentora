import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Shield, BookOpen, UserCheck, PlayCircle } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Navigation */}
      <header className="border-b">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-primary/10 p-2 rounded-lg">
              <BookOpen className="h-6 w-6 text-primary" />
            </div>
            <span className="text-xl font-bold tracking-tight">Mentora AI</span>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-muted-foreground">
            <Link href="/about" className="hover:text-foreground transition-colors">How it works</Link>
            <Link href="/safety" className="hover:text-foreground transition-colors">Safety & Consent</Link>
            <Link href="/curriculum" className="hover:text-foreground transition-colors">Curriculum</Link>
          </nav>
          <div className="flex items-center gap-4">
            <div className="text-xs text-muted-foreground border px-2 py-1 rounded bg-muted/50 hidden sm:block">
              AI-Powered • Consented Content
            </div>
            <Button variant="outline" size="sm">Sign In</Button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-24 md:py-32 bg-gradient-to-b from-background to-muted/30">
          <div className="container mx-auto px-4 text-center max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-8">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              Responsible AI Learning
            </div>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
              Learn with a familiar voice.
              <br />
              <span className="text-muted-foreground">Built responsibly.</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
              Experience curriculum-grounded lessons delivered by consented AI personas.
              Safe, trusted, and designed for focus purely on education.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/personas">
                <Button size="lg" className="h-12 px-8 text-base">
                  Start Learning
                </Button>
              </Link>
              <Link href="/about">
                <Button size="lg" variant="outline" className="h-12 px-8 text-base">
                  How this works
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Feature Grid */}
        <section className="py-24 bg-background">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {/* Feature 1 */}
              <Card className="border-0 shadow-none bg-muted/30 hover:bg-muted/50 transition-colors">
                <CardContent className="pt-6">
                  <div className="h-10 w-10 rounded-lg bg-blue-100 dark:bg-blue-900/20 flex items-center justify-center mb-4 text-blue-600 dark:text-blue-400">
                    <UserCheck className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">Familiar Personas</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Learn from AI avatars based on real educators who have explicitly consented to their likeness being used.
                  </p>
                </CardContent>
              </Card>

              {/* Feature 2 */}
              <Card className="border-0 shadow-none bg-muted/30 hover:bg-muted/50 transition-colors">
                <CardContent className="pt-6">
                  <div className="h-10 w-10 rounded-lg bg-green-100 dark:bg-green-900/20 flex items-center justify-center mb-4 text-green-600 dark:text-green-400">
                    <Shield className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">Curriculum-Bound</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Every explanation is grounded in verified educational sources. No hallucinations or off-topic discussions.
                  </p>
                </CardContent>
              </Card>

              {/* Feature 3 */}
              <Card className="border-0 shadow-none bg-muted/30 hover:bg-muted/50 transition-colors">
                <CardContent className="pt-6">
                  <div className="h-10 w-10 rounded-lg bg-purple-100 dark:bg-purple-900/20 flex items-center justify-center mb-4 text-purple-600 dark:text-purple-400">
                    <PlayCircle className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">Interactive Video</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Pause anytime to ask questions. The AI teacher responds instantly with context-aware explanations.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t py-12 bg-muted/20">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p className="mb-4">© 2026 Mentora AI. All rights reserved.</p>
          <div className="flex justify-center gap-6">
            <Link href="/privacy" className="hover:underline">Privacy Policy</Link>
            <Link href="/terms" className="hover:underline">Terms of Service</Link>
            <Link href="/consent" className="hover:underline">AI Ethics & Consent</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

