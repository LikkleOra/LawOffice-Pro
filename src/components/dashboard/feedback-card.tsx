"use client";

import { useState } from 'react';
import { Star, Sparkles, Loader2, ThumbsUp } from 'lucide-react';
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
import { summarizeClientFeedback, type ClientFeedbackSummarizationOutput } from '@/ai/flows/client-feedback-summarization';
import { generateTestimonial, type GenerateTestimonialOutput } from '@/ai/flows/generate-testimonial-from-feedback';
import { useToast } from '@/hooks/use-toast';

interface FeedbackCardProps {
  feedbackItem: Feedback;
}

export function FeedbackCard({ feedbackItem }: FeedbackCardProps) {
  const { toast } = useToast();
  const [isSummarizing, setIsSummarizing] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [summary, setSummary] = useState<ClientFeedbackSummarizationOutput | null>(null);
  const [testimonial, setTestimonial] = useState<GenerateTestimonialOutput | null>(null);

  const handleSummarize = async () => {
    setIsSummarizing(true);
    setSummary(null);
    try {
      const result = await summarizeClientFeedback({ feedback: feedbackItem.comment });
      setSummary(result);
    } catch (error) {
      console.error("Error summarizing feedback:", error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to summarize feedback.",
      });
    } finally {
      setIsSummarizing(false);
    }
  };
  
  const handleGenerateTestimonial = async () => {
    setIsGenerating(true);
    setTestimonial(null);
    try {
      const result = await generateTestimonial({ feedback: feedbackItem.comment });
      setTestimonial(result);
    } catch (error) {
      console.error("Error generating testimonial:", error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to generate testimonial.",
      });
    } finally {
      setIsGenerating(false);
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
        
        {isSummarizing && <div className="flex items-center gap-2 text-muted-foreground"><Loader2 className="animate-spin h-4 w-4" /> Analyzing feedback...</div>}
        {summary && (
          <div className="space-y-4 p-4 border rounded-lg bg-secondary/50">
            <h3 className="font-semibold text-sm">AI Summary</h3>
            <div className="space-y-2 text-sm">
              <p><strong className="font-medium">Summary:</strong> {summary.summary}</p>
              <p><strong className="text-green-600">Positive Highlights:</strong> {summary.positiveHighlights}</p>
              <p><strong className="text-amber-600">Improvement Areas:</strong> {summary.improvementAreas}</p>
            </div>
          </div>
        )}

        {isGenerating && <div className="flex items-center gap-2 text-muted-foreground"><Loader2 className="animate-spin h-4 w-4" /> Generating testimonial...</div>}
        {testimonial && (
          <div className="space-y-2 p-4 border rounded-lg bg-primary/5">
            <h3 className="font-semibold text-sm text-primary">Generated Testimonial</h3>
            <blockquote className="text-sm italic text-primary border-l-2 border-primary pl-4">
              {testimonial.testimonial}
            </blockquote>
             <Button size="sm" onClick={handlePublish}>
              <ThumbsUp className="mr-2 h-4 w-4" /> Publish
            </Button>
          </div>
        )}

      </CardContent>
      <CardFooter className="flex gap-2">
        <Button variant="outline" onClick={handleSummarize} disabled={isSummarizing}>
          <Sparkles className="mr-2 h-4 w-4" />
          Analyze Feedback
        </Button>
        <Button variant="default" onClick={handleGenerateTestimonial} disabled={isGenerating}>
          <Sparkles className="mr-2 h-4 w-4" />
          Generate Testimonial
        </Button>
      </CardFooter>
    </Card>
  );
}
