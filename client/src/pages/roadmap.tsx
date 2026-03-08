import { useTopics } from "@/hooks/use-topics";
import { Link } from "wouter";
import { CheckCircle2, Circle, Lock, ArrowRight } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { motion } from "framer-motion";

export default function Roadmap() {
  const { data: topics, isLoading } = useTopics();

  if (isLoading) {
    return <RoadmapSkeleton />;
  }

  const sortedTopics = [...(topics || [])].sort((a, b) => a.day - b.day);

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.05 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.95, y: 10 },
    show: { opacity: 1, scale: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
      <div className="mb-10 text-center max-w-2xl mx-auto">
        <h1 className="text-4xl font-display font-extrabold text-foreground mb-4">
          Your 30-Day <span className="text-gradient">Roadmap</span>
        </h1>
        <p className="text-lg text-muted-foreground">
          Follow this structured daily plan to transform from a non-engineer to an AI-empowered vibe coder.
        </p>
      </div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6"
      >
        {sortedTopics.map((topic) => {
          const isCompleted = topic.completed;
          
          return (
            <motion.div key={topic.id} variants={itemVariants}>
              <Link href={`/topic/${topic.id}`} className="block h-full group">
                <div className={`
                  h-full flex flex-col p-6 rounded-2xl border transition-all duration-300 relative overflow-hidden
                  ${isCompleted 
                    ? 'bg-muted/30 border-border/50 shadow-sm hover:shadow-md' 
                    : 'bg-card border-border shadow-sm shadow-primary/5 hover:shadow-xl hover:shadow-primary/10 hover:-translate-y-1 hover:border-primary/30'
                  }
                `}>
                  
                  {isCompleted && (
                    <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-accent/20 to-transparent -z-10 rounded-bl-full" />
                  )}

                  <div className="flex items-center justify-between mb-4">
                    <span className={`
                      text-sm font-bold uppercase tracking-wider px-3 py-1 rounded-full
                      ${isCompleted ? 'bg-muted text-muted-foreground' : 'bg-primary/10 text-primary'}
                    `}>
                      Day {topic.day}
                    </span>
                    
                    {isCompleted ? (
                      <CheckCircle2 className="w-6 h-6 text-accent" />
                    ) : (
                      <Circle className="w-6 h-6 text-muted-foreground/30 group-hover:text-primary/40 transition-colors" />
                    )}
                  </div>

                  <h3 className={`text-lg font-display font-bold mb-2 line-clamp-2 ${isCompleted ? 'text-muted-foreground' : 'text-foreground'}`}>
                    {topic.title}
                  </h3>
                  
                  <p className={`text-sm mb-6 line-clamp-3 flex-grow ${isCompleted ? 'text-muted-foreground/70' : 'text-muted-foreground'}`}>
                    {topic.description}
                  </p>

                  <div className={`
                    flex items-center text-sm font-semibold mt-auto
                    ${isCompleted ? 'text-muted-foreground' : 'text-primary group-hover:translate-x-1 transition-transform'}
                  `}>
                    {isCompleted ? "Review lesson" : "Start learning"}
                    {!isCompleted && <ArrowRight className="w-4 h-4 ml-1" />}
                  </div>
                </div>
              </Link>
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
}

function RoadmapSkeleton() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <div className="mb-10 text-center">
        <Skeleton className="h-12 w-64 mx-auto mb-4" />
        <Skeleton className="h-6 w-96 mx-auto" />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {Array.from({ length: 12 }).map((_, i) => (
          <Skeleton key={i} className="h-56 rounded-2xl" />
        ))}
      </div>
    </div>
  );
}
