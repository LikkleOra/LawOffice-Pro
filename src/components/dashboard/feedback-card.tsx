"use client";

import { useState } from 'react';
import { Sparkles, Loader2, ThumbsUp } from 'lucide-react';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { type Feedback } from '@/lib/placeholder-data';
import { formatDate } from '@/lib/utils';
import { processFeedback, type ProcessedFeedbackOutput } from '@/ai/flows/process-feedback-flow';
import { useToast } from '@/hooks/use-toast';
import { Star } from 'lucide-react';

interface FeedbackCardProps {
  feedbackItem: Feedback;
}

export function FeedbackCard({ feedbackItem }: FeedbackCardProps) {
  const { toast } = useToast();
  const [isProcessing, setIsProcessing] = useState(false);
  const [processedResult, setProcessedResult] = useState<ProcessedFeedbackOutput | null>(null);

  const handleProcessFeedback = async () => {
    setIsProcessing(true);
    setProcessedResult(null);
    try {
      const result = await processFeedback({ feedback: feedbackItem.comment });
      setProcessedResult(result);
    } catch (error) {
      console.error("Error processing feedback:", error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to process feedback.",
      });
    } finally {
      setIsProcessing(false);
    }
  };

  const handlePublish = () => {
    toast({
      title: "Testimonial Published",
      description: "The testimonial has been added to your website.",
    });
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex justify-between items-start">
          <span>{feedbackItem.clientName}</span>
          <div className="flex items-center gap-1 text-sm text-amber-500">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className={`w-4 h-4 ${i < feedbackItem.rating ? 'fill-current' : ''}`}
              />
            ))}
          </div>
        </CardTitle>
        <CardDescription>
          Feedback for case "{feedbackItem.caseTitle}" on {formatDate(feedbackItem.date)}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-muted-foreground italic">"{feedbackItem.comment}"</p>
        
        {isProcessing && <div className="flex items-center gap-2 text-muted-foreground"><Loader2 className="animate-spin h-4 w-4" /> Analyzing feedback...</div>}
        
        {processedResult && (
          <>
            <div className="space-y-4 p-4 border rounded-lg bg-secondary/50">
              <h3 className="font-semibold text-sm">AI Analysis</h3>
              <div className="space-y-2 text-sm">
                <p><strong className="font-medium">Summary:</strong> {processedResult.summary}</p>
                <p><strong className="text-green-600">Positive Highlights:</strong> {processedResult.positiveHighlights}</p>
                <p><strong className="text-amber-600">Improvement Areas:</strong> {processedResult.improvementAreas}</p>
              </div>
            </div>
            <div className="space-y-2 p-4 border rounded-lg bg-primary/5">
              <h3 className="font-semibold text-sm text-primary">Generated Testimonial</h3>
              <blockquote className="text-sm italic text-primary border-l-2 border-primary pl-4">
                {processedResult.testimonial}
              </blockquote>
              <Button size="sm" onClick={handlePublish}>
                <ThumbsUp className="mr-2 h-4 w-4" /> Publish
              </Button>
            </div>
          </>
        )}

      </CardContent>
      <CardFooter className="flex gap-2">
        <Button variant="outline" onClick={handleProcessFeedback} disabled={isProcessing}>
          <Sparkles className="mr-2 h-4 w-4" />
          Process Feedback with AI
        </Button>
      </CardFooter>
    </Card>
  );
}
