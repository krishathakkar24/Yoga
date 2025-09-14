'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import { analyzeUserPoseAndProvideFeedback } from '@/ai/flows/analyze-user-pose-and-provide-feedback';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { yogaPoses } from '@/lib/data';
import { Loader, Camera, Sparkles, VideoOff, AlertTriangle } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

type Feedback = {
  feedback: string;
};

export default function PoseAnalysisPage() {
  const [selectedPose, setSelectedPose] = useState<string>(yogaPoses[0].name);
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isCameraReady, setIsCameraReady] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const { toast } = useToast();

  const startCamera = useCallback(async () => {
    try {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop());
      }
      const stream = await navigator.mediaDevices.getUserMedia({ video: { width: 1280, height: 720 } });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        setIsCameraReady(true);
      }
      setError(null);
    } catch (err) {
      console.error('Error accessing camera:', err);
      setError('Could not access the camera. Please check your browser permissions.');
      setIsCameraReady(false);
    }
  }, []);

  useEffect(() => {
    startCamera();
    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop());
      }
    };
  }, [startCamera]);

  const handleAnalyze = async () => {
    if (!videoRef.current || !canvasRef.current || !isCameraReady) {
      toast({
        title: 'Camera not ready',
        description: 'Please wait for the camera to initialize.',
        variant: 'destructive',
      });
      return;
    }

    setIsLoading(true);
    setFeedback(null);
    setError(null);

    const video = videoRef.current;
    const canvas = canvasRef.current;
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const context = canvas.getContext('2d');
    context?.drawImage(video, 0, 0, video.videoWidth, video.videoHeight);
    const photoDataUri = canvas.toDataURL('image/jpeg');

    try {
      const result = await analyzeUserPoseAndProvideFeedback({
        photoDataUri,
        poseName: selectedPose,
      });
      setFeedback(result);
    } catch (e) {
      console.error(e);
      setError('An error occurred while analyzing the pose. Please try again.');
      toast({
        title: 'Analysis Failed',
        description: 'Could not get feedback from the AI. Please try again later.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="font-headline text-4xl md:text-5xl font-bold">Pose Analysis</h1>
        <p className="text-lg text-muted-foreground mt-2 max-w-2xl mx-auto">
          Get instant feedback from our AI yoga instructor. Perfect your form and deepen your practice.
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle>Your Camera</CardTitle>
            <CardDescription>Position yourself clearly in the frame.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="aspect-video bg-muted rounded-md overflow-hidden relative flex items-center justify-center">
              <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                className={`w-full h-full object-cover ${isCameraReady ? '' : 'hidden'}`}
              />
              {!isCameraReady && (
                <div className="flex flex-col items-center gap-4 text-muted-foreground">
                  {error ? (
                    <>
                      <AlertTriangle className="w-12 h-12 text-destructive" />
                      <p className="text-center max-w-xs">{error}</p>
                      <Button onClick={startCamera}>Retry Camera</Button>
                    </>
                  ) : (
                    <>
                      <VideoOff className="w-12 h-12" />
                      <p>Camera is starting...</p>
                    </>
                  )}
                </div>
              )}
            </div>
            <canvas ref={canvasRef} className="hidden"></canvas>
            
            <div className="space-y-4 mt-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                 <div>
                    <Label htmlFor="weight">Weight (kg)</Label>
                    <Input id="weight" type="number" placeholder="e.g., 65" />
                  </div>
                  <div>
                    <Label htmlFor="height">Height (cm)</Label>
                    <Input id="height" type="number" placeholder="e.g., 170" />
                  </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <Select value={selectedPose} onValueChange={setSelectedPose}>
                  <SelectTrigger className="w-full sm:w-auto sm:flex-grow">
                    <SelectValue placeholder="Select a pose" />
                  </SelectTrigger>
                  <SelectContent>
                    {yogaPoses.map((pose) => (
                      <SelectItem key={pose.id} value={pose.name}>
                        {pose.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Button onClick={handleAnalyze} disabled={isLoading || !isCameraReady} className="w-full sm:flex-1">
                  {isLoading ? (
                    <Loader className="animate-spin mr-2" />
                  ) : (
                    <Camera className="mr-2" />
                  )}
                  Analyze Pose
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle>AI Feedback</CardTitle>
            <CardDescription>Here's how you can improve your form.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="prose prose-sm md:prose-base max-w-none min-h-[200px] bg-muted p-4 rounded-md">
              {isLoading && (
                <div className="flex flex-col items-center justify-center h-full text-muted-foreground">
                  <Loader className="animate-spin w-8 h-8 mb-4" />
                  <p>Analyzing your pose...</p>
                </div>
              )}
              {!isLoading && feedback && (
                <div>
                  <h3 className="flex items-center gap-2 font-bold text-lg mb-4 text-primary">
                    <Sparkles className="w-5 h-5" />
                    Feedback for {selectedPose}
                  </h3>
                  <p>{feedback.feedback}</p>
                </div>
              )}
              {!isLoading && !feedback && (
                <div className="flex flex-col items-center justify-center h-full text-muted-foreground">
                   <p>Your feedback will appear here after analysis.</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
