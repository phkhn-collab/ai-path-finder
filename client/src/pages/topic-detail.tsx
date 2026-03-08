import { useParams, Link } from "wouter";
import { useTopic, useToggleTopicProgress } from "@/hooks/use-topics";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { ArrowLeft, CheckCircle2, Calendar, Layout, Loader2 } from "lucide-react";
import confetti from "canvas-confetti";
import { motion } from "framer-motion";

export default function TopicDetail() {
  const params = useParams();
  const id = params.id ? parseInt(params.id, 10) : null;
  
  const { data: topic, isLoading } = useTopic(id);
  const toggleMutation = useToggleTopicProgress();

  if (isLoading || !topic) {
    return <TopicDetailSkeleton />;
  }

  const handleToggle = () => {
    if (!topic.completed) {
      // Trigger subtle confetti celebration if marking as completed
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#6366f1', '#14b8a6', '#f8fafc'] // match our primary/accent
      });
    }
    
    toggleMutation.mutate({ 
      id: topic.id, 
      completed: !topic.completed 
    });
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
      <Link href="/roadmap" className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-foreground mb-8 transition-colors group">
        <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
        Back to Roadmap
      </Link>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-6">
            <span className="bg-primary/10 text-primary font-bold text-sm px-4 py-1.5 rounded-full flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              Day {topic.day}
            </span>
            {topic.completed && (
              <span className="bg-accent/10 text-accent font-bold text-sm px-4 py-1.5 rounded-full flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4" />
                Completed
              </span>
            )}
          </div>
          
          <h1 className="text-4xl sm:text-5xl font-display font-extrabold text-foreground mb-6 leading-tight">
            {topic.title}
          </h1>
          
          <p className="text-xl text-muted-foreground leading-relaxed">
            {topic.description}
          </p>
        </div>

        <div className="bg-card border border-border shadow-sm rounded-3xl p-8 sm:p-10 mb-10 prose prose-lg dark:prose-invert max-w-none">
          {/* Simple mock rendering of content. In a real app, this might be Markdown using ReactMarkdown */}
          <div className="text-foreground leading-relaxed whitespace-pre-wrap font-sans">
            {topic.content || "Content coming soon..."}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 p-8 rounded-3xl bg-gradient-to-br from-indigo-50 to-teal-50 dark:from-indigo-950/30 dark:to-teal-950/30 border border-primary/10">
          <div>
            <h3 className="text-xl font-display font-bold text-foreground mb-2">
              Ready to move on?
            </h3>
            <p className="text-muted-foreground">
              Mark this topic as complete to track your progress on the roadmap.
            </p>
          </div>
          
          <Button 
            onClick={handleToggle}
            disabled={toggleMutation.isPending}
            size="lg"
            className={`
              rounded-full px-8 py-6 text-base font-semibold shadow-lg transition-all duration-300 w-full sm:w-auto
              ${topic.completed 
                ? 'bg-secondary text-secondary-foreground hover:bg-secondary/80 shadow-none' 
                : 'bg-primary text-primary-foreground hover:shadow-xl hover:shadow-primary/30 hover:-translate-y-0.5'
              }
            `}
          >
            {toggleMutation.isPending ? (
              <Loader2 className="w-5 h-5 mr-2 animate-spin" />
            ) : topic.completed ? (
              <Layout className="w-5 h-5 mr-2" />
            ) : (
              <CheckCircle2 className="w-5 h-5 mr-2" />
            )}
            {topic.completed ? "Mark as Incomplete" : "Complete Day " + topic.day}
          </Button>
        </div>
      </motion.div>
    </div>
  );
}

function TopicDetailSkeleton() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <Skeleton className="h-5 w-32 mb-8" />
      <Skeleton className="h-8 w-24 rounded-full mb-6" />
      <Skeleton className="h-14 w-full mb-6" />
      <Skeleton className="h-14 w-3/4 mb-10" />
      <Skeleton className="h-96 w-full rounded-3xl mb-10" />
      <Skeleton className="h-32 w-full rounded-3xl" />
    </div>
  );
}
