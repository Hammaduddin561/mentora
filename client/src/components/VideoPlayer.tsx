import React from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Play, Pause, RotateCcw } from "lucide-react";

export const VideoPlayer = () => {
    return (
        <Card className="relative overflow-hidden bg-black aspect-video flex items-center justify-center group">
            <div className="absolute top-4 left-4 z-10 bg-black/60 text-white px-2 py-1 rounded text-xs font-medium">
                AI-generated video using a consented persona
            </div>

            {/* Mock Video Content */}
            <div className="w-full h-full bg-zinc-900 flex items-center justify-center">
                <div className="text-zinc-600">Video Player Placeholder</div>
            </div>

            {/* Controls Overlay */}
            <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent flex items-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity">
                <Button variant="ghost" size="icon" className="text-white hover:text-white hover:bg-white/20">
                    <Play className="h-6 w-6 fill-current" />
                </Button>
                <div className="h-1 flex-1 bg-white/30 rounded-full overflow-hidden">
                    <div className="h-full w-1/3 bg-white" />
                </div>
                <span className="text-white text-xs">03:12 / 08:45</span>
            </div>
        </Card>
    );
};
