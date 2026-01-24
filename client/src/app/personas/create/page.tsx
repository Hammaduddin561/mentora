"use client";

import React, { useState, useRef } from "react";
import Link from "next/link";
import { ChevronLeft, Camera, Mic, Play, Square, Check, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Input } from "@/components/ui/input";

export default function CreatePersonaPage() {
    const [step, setStep] = useState<1 | 2 | 3>(1);
    const [isRecording, setIsRecording] = useState(false);
    const [isCapturing, setIsCapturing] = useState(false);
    const [capturedImage, setCapturedImage] = useState<string | null>(null);
    const [audioBlob, setAudioBlob] = useState<boolean>(false);
    const videoRef = useRef<HTMLVideoElement>(null);

    const startCamera = async () => {
        setIsCapturing(true);
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ video: true });
            if (videoRef.current) {
                videoRef.current.srcObject = stream;
            }
        } catch (err) {
            console.error("Camera error:", err);
            setIsCapturing(false);
        }
    };

    const capturePhoto = () => {
        // Mock capture
        setCapturedImage("https://images.unsplash.com/photo-1544717305-2782549b5136?w=400&h=400&fit=crop"); // Mock image
        if (videoRef.current && videoRef.current.srcObject) {
            (videoRef.current.srcObject as MediaStream).getTracks().forEach(track => track.stop());
        }
        setIsCapturing(false);
    };

    const toggleRecording = () => {
        if (!isRecording) {
            setIsRecording(true);
            // Mock recording start
        } else {
            setIsRecording(false);
            setAudioBlob(true);
            // Mock recording stop
        }
    };

    return (
        <div className="min-h-screen bg-background p-6 md:p-12">
            <div className="container mx-auto max-w-3xl">
                <Link href="/personas" className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground mb-8">
                    <ChevronLeft className="h-4 w-4 mr-1" />
                    Cancel & Back
                </Link>

                <div className="mb-8">
                    <h1 className="text-3xl font-bold tracking-tight mb-2">Create a New Persona</h1>
                    <p className="text-muted-foreground">
                        Capture your likeness and voice to create a custom AI guide.
                    </p>
                </div>

                {/* Steps Indicator */}
                <div className="flex gap-4 mb-8">
                    <div className={`h-2 flex-1 rounded-full ${step >= 1 ? 'bg-primary' : 'bg-muted'}`} />
                    <div className={`h-2 flex-1 rounded-full ${step >= 2 ? 'bg-primary' : 'bg-muted'}`} />
                    <div className={`h-2 flex-1 rounded-full ${step >= 3 ? 'bg-primary' : 'bg-muted'}`} />
                </div>

                {step === 1 && (
                    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                        <div className="text-center">
                            <h2 className="text-2xl font-semibold mb-2">Capture Face</h2>
                            <p className="text-muted-foreground mb-6">Position your face clearly in the frame.</p>
                        </div>

                        <Card className="overflow-hidden aspect-video bg-black relative flex items-center justify-center">
                            {capturedImage ? (
                                <img src={capturedImage} alt="Captured" className="w-full h-full object-cover" />
                            ) : isCapturing ? (
                                <video ref={videoRef} autoPlay muted className="w-full h-full object-cover" />
                            ) : (
                                <div className="text-zinc-500 flex flex-col items-center">
                                    <Camera className="h-12 w-12 mb-2 opacity-50" />
                                    <span>Camera Preview</span>
                                </div>
                            )}
                        </Card>

                        <div className="flex justify-center gap-4">
                            {!isCapturing && !capturedImage && (
                                <Button onClick={startCamera} size="lg">Enable Camera</Button>
                            )}
                            {isCapturing && (
                                <Button onClick={capturePhoto} size="lg" className="bg-white text-black hover:bg-zinc-200">Capture Photo</Button>
                            )}
                            {capturedImage && (
                                <div className="flex gap-4">
                                    <Button variant="outline" onClick={() => { setCapturedImage(null); startCamera(); }}>Retake</Button>
                                    <Button onClick={() => setStep(2)}>Next: Voice</Button>
                                </div>
                            )}
                        </div>
                    </div>
                )}

                {step === 2 && (
                    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                        <div className="text-center">
                            <h2 className="text-2xl font-semibold mb-2">Voice Calibration</h2>
                            <p className="text-muted-foreground mb-6">Read the sentence below clearly.</p>
                        </div>

                        <Card className="p-8 bg-muted/30 border-2 border-dashed flex flex-col items-center justify-center text-center">
                            <p className="text-xl font-medium mb-8 leading-relaxed font-serif text-foreground/80">
                                "Education is not the filling of a pail, but the lighting of a fire."
                            </p>

                            <div className="relative">
                                {isRecording && (
                                    <span className="absolute -top-12 left-1/2 -translate-x-1/2 text-red-500 flex items-center gap-2 text-sm font-medium animate-pulse">
                                        <div className="h-2 w-2 bg-red-500 rounded-full" /> Recording...
                                    </span>
                                )}
                                <Button
                                    size="lg"
                                    className={`h-16 w-16 rounded-full ${isRecording ? 'bg-red-100 text-red-600 hover:bg-red-200 border-red-200 border-2' : ''}`}
                                    variant={isRecording ? 'outline' : 'default'}
                                    onClick={toggleRecording}
                                >
                                    {isRecording ? <Square className="h-6 w-6 fill-current" /> : <Mic className="h-6 w-6" />}
                                </Button>
                            </div>
                        </Card>

                        <div className="flex justify-center gap-4">
                            <Button variant="outline" onClick={() => setStep(1)}>Back</Button>
                            {audioBlob && <Button onClick={() => setStep(3)}>Next: Review</Button>}
                        </div>
                    </div>
                )}

                {step === 3 && (
                    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                        <div className="text-center">
                            <h2 className="text-2xl font-semibold mb-2">Review & Create</h2>
                            <p className="text-muted-foreground">Give your persona a name and role.</p>
                        </div>

                        <div className="grid md:grid-cols-2 gap-8 items-center cursor-not-allowed opacity-90">
                            <div className="aspect-square rounded-xl overflow-hidden shadow-lg border">
                                <img src={capturedImage!} alt="Preview" className="w-full h-full object-cover" />
                            </div>
                            <div className="space-y-4">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium">Persona Name</label>
                                    <Input placeholder="e.g. Professor Smith" defaultValue="New Persona" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium">Role / Subject</label>
                                    <Input placeholder="e.g. History Tutor" defaultValue="Custom Guide" />
                                </div>
                                <div className="p-4 bg-green-50 dark:bg-green-900/10 rounded-lg border border-green-100 dark:border-green-900/20 text-sm text-green-700 dark:text-green-400 flex gap-2">
                                    <Check className="h-4 w-4 mt-0.5" />
                                    <div>
                                        <strong>Voice Calibrated</strong>
                                        <br />
                                        Sample captured successfully.
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="flex justify-center gap-4">
                            <Button variant="outline" onClick={() => setStep(2)}>Back</Button>
                            <Link href="/personas">
                                <Button size="lg" className="w-40">Create Persona</Button>
                            </Link>
                        </div>
                    </div>
                )}

            </div>
        </div>
    );
}
