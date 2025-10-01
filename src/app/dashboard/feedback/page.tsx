import { feedback } from '@/lib/placeholder-data';
import { FeedbackCard } from '@/components/dashboard/feedback-card';

export default function FeedbackPage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center">
        <h1 className="text-lg font-semibold md:text-2xl font-headline">
          Client Feedback
        </h1>
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        {feedback.map((item) => (
          <FeedbackCard key={item.id} feedbackItem={item} />
        ))}
      </div>
    </div>
  );
}
