import React from 'react'
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Play, Bookmark, Film, Sparkles, Command } from "lucide-react";
const Hero = () => {
  return (
      <main className="relative">
        {/* Modern Background: Dot pattern + Radial glow */}
        <div className="absolute inset-0 -z-10 h-full w-full bg-white bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] bg-size-[16px_16px] mask-[radial-gradient(ellipse_50%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_right,var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent blur-3xl" />

        <section className="container relative pt-20 pb-32 lg:pt-32">
          <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-16 space-y-8">

            {/* 1. Animated Badge */}
            <Badge variant="outline" className="rounded-full px-4 py-1.5 bg-background/50 backdrop-blur-sm border-primary/20 text-primary animate-in fade-in slide-in-from-bottom-3 duration-1000">
              <Sparkles className="w-3.5 h-3.5 mr-2 fill-primary/20" />
              Stop sounding like a textbook
            </Badge>

            {/* 2. High-Impact Typography */}
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-balance leading-[1.05]">
              Master the English <br />
              <span className="bg-linear-to-r from-primary to-primary/60 bg-clip-text text-transparent italic">
                Natives Actually Use
              </span>
            </h1>

            {/* 3. Social Proof & Clarity */}
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl text-balance leading-relaxed">
              We extract real phrasal verbs from your favorite movies. No more "looking forward to"—start "catching up" and "bailing on" like a local.
            </p>

            {/* 4. Action Group */}
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <Button asChild size="lg" className="h-12 px-8 rounded-xl shadow-lg shadow-primary/20 transition-all hover:scale-105 active:scale-95">
                <Link href="/topics">
                  Explore 500+ Verbs
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </Button>
              <Button asChild variant="ghost" size="lg" className="h-12 px-8 rounded-xl">
                <Link href="/demo">
                  <Play className="mr-2 w-4 h-4 fill-current" />
                  Watch Demo
                </Link>
              </Button>
            </div>

            <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground pt-4">
              <Command className="w-3 h-3" />
              <span>Built for intermediate learners • Free Forever</span>
            </div>
          </div>

          {/* 5. The "Cool" App Preview (Glassmorphism) */}
          <div className="relative max-w-5xl mx-auto group">
            {/* Glow effect behind the card */}
            <div className="absolute -inset-1 bg-gradient-to-r from-primary/30 to-purple-500/30 rounded-[2.5rem] blur-2xl opacity-20 group-hover:opacity-40 transition duration-1000" />

            <div className="relative bg-card/80 backdrop-blur-xl rounded-3xl shadow-2xl border border-border/50 overflow-hidden">
              <div className="grid lg:grid-cols-5 h-full">

                {/* Visual Side (60%) */}
                <div className="lg:col-span-3 p-6 border-r border-border/50">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex gap-1.5">
                      <div className="w-3 h-3 rounded-full bg-red-500/20 border border-red-500/50" />
                      <div className="w-3 h-3 rounded-full bg-yellow-500/20 border border-yellow-500/50" />
                      <div className="w-3 h-3 rounded-full bg-green-500/20 border border-green-500/50" />
                    </div>
                    <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-muted/50 border text-[10px] uppercase tracking-widest font-bold">
                      <Film className="w-3 h-3" />
                      Breaking Bad • S03E09
                    </div>
                  </div>

                  <div className="aspect-video bg-zinc-950 rounded-xl relative group overflow-hidden shadow-inner">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-14 h-14 rounded-full bg-primary/20 backdrop-blur-md flex items-center justify-center border border-primary/30 group-hover:scale-110 transition-transform">
                        <Play className="w-6 h-6 text-primary fill-primary" />
                      </div>
                    </div>
                    <div className="absolute bottom-6 left-6 right-6 p-4 bg-black/60 backdrop-blur-md rounded-lg border border-white/10">
                      <p className="text-white text-base">"I need to <span className="text-primary font-bold underline underline-offset-4">catch up</span> on sleep."</p>
                    </div>
                  </div>
                </div>

                {/* Info Side (40%) */}
                <div className="lg:col-span-2 p-8 bg-muted/30 flex flex-col justify-center space-y-6">
                  <div>
                    <h3 className="text-3xl font-bold mb-2">catch up</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      To do something you didn't have time for earlier.
                    </p>
                  </div>

                  <div className="space-y-3">
                    <div className="p-4 rounded-xl bg-background/50 border border-border/50 italic text-sm text-muted-foreground">
                      "Let's catch up over coffee tomorrow."
                    </div>
                    <div className="flex gap-2">
                      <Badge variant="secondary" className="bg-primary/10 text-primary border-none">Daily Life</Badge>
                      <Badge variant="secondary" className="bg-blue-500/10 text-blue-500 border-none">B1 Level</Badge>
                    </div>
                  </div>

                  <Button className="w-full rounded-xl h-12" variant="outline">
                    <Bookmark className="w-4 h-4 mr-2" />
                    Save to My Deck
                  </Button>
                </div>

              </div>
            </div>
          </div>
        </section>
      </main>
  )
}

export default Hero