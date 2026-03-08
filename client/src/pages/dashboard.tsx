import { useTopics } from "@/hooks/use-topics";
import { Link } from "wouter";
import { 
  Trophy, 
  ArrowRight, 
  Flame, 
  BookOpen,
  Sparkles
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { motion } from "framer-motion";

export default function Dashboard() {
  const { data: topics, isLoading } = useTopics();

  if (isLoading) {
    return <DashboardSkeleton />;
  }

  const sortedTopics = [...(topics || [])].sort((a, b) => a.day - b.day);
  const completedCount = sortedTopics.filter((t) => t.completed).length;
  const totalCount = sortedTopics.length || 30;
  const progressPercent = sortedTopics.length > 0 ? Math.round((completedCount / totalCount) * 100) : 0;
  
  const nextTopic = sortedTopics.find((t) => !t.completed) || sortedTopics[0];

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
      <motion.div 
        variants={containerVariants} 
        initial="hidden" 
        animate="show"
        className="space-y-8"
      >
        
        {/* Hero Section */}
        <motion.div variants={itemVariants} className="relative rounded-3xl overflow-hidden glass-panel p-8 sm:p-10 border-0 bg-gradient-to-br from-indigo-50 via-white to-teal-50 shadow-xl shadow-indigo-900/5">
          <div className="relative z-10 grid md:grid-cols-2 gap-8 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/60 text-primary text-sm font-semibold mb-6 shadow-sm border border-white/80">
                <Sparkles size={16} />
                Welcome Back
              </div>
              <h1 className="text-4xl sm:text-5xl font-display font-extrabold text-foreground leading-tight mb-4">
                Ready to master <br/>
                <span className="text-gradient">Vibe Coding?</span>
              </h1>
              <p className="text-lg text-muted-foreground mb-8 max-w-md">
                You're on your way to becoming an AI-empowered tech professional. Continue your 30-day journey today.
              </p>
              
              {nextTopic && (
                <Button 
                  asChild 
                  size="lg" 
                  className="rounded-full px-8 py-6 text-base font-semibold shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 hover:-translate-y-0.5 transition-all duration-300"
                >
                  <Link href={`/topic/${nextTopic.id}`}>
                    Continue Day {nextTopic.day}: {nextTopic.title}
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Link>
                </Button>
              )}
            </div>
            
            {/* Progress Circle */}
            <div className="flex justify-center md:justify-end">
              <div className="relative w-48 h-48 sm:w-64 sm:h-64 flex items-center justify-center">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                  <circle 
                    cx="50" cy="50" r="40" 
                    fill="transparent" 
                    stroke="currentColor" 
                    strokeWidth="8" 
                    className="text-primary/10"
                  />
                  <motion.circle 
                    cx="50" cy="50" r="40" 
                    fill="transparent" 
                    stroke="url(#gradient)" 
                    strokeWidth="8" 
                    strokeLinecap="round"
                    initial={{ strokeDasharray: "251.2", strokeDashoffset: "251.2" }}
                    animate={{ strokeDashoffset: 251.2 - (251.2 * progressPercent) / 100 }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                  />
                  <defs>
                    <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="hsl(var(--primary))" />
                      <stop offset="100%" stopColor="hsl(var(--accent))" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-4xl sm:text-5xl font-display font-bold text-foreground">
                    {progressPercent}%
                  </span>
                  <span className="text-sm font-medium text-muted-foreground mt-1">Completed</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Stats Grid */}
        <motion.div variants={itemVariants} className="grid sm:grid-cols-3 gap-6">
          <StatCard 
            icon={<Trophy className="w-6 h-6 text-yellow-500" />}
            title="Days Completed"
            value={completedCount.toString()}
            subtitle={`Out of ${totalCount} days`}
            bg="bg-yellow-50"
          />
          <StatCard 
            icon={<Flame className="w-6 h-6 text-orange-500" />}
            title="Current Streak"
            value="3" // Placeholder for streak logic
            subtitle="Keep it up!"
            bg="bg-orange-50"
          />
          <StatCard 
            icon={<BookOpen className="w-6 h-6 text-blue-500" />}
            title="Remaining"
            value={(totalCount - completedCount).toString()}
            subtitle="Topics to master"
            bg="bg-blue-50"
          />
        </motion.div>

      </motion.div>
    </div>
  );
}

function StatCard({ icon, title, value, subtitle, bg }: { icon: React.ReactNode, title: string, value: string, subtitle: string, bg: string }) {
  return (
    <div className="bg-card rounded-2xl p-6 border border-border shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-center gap-4 mb-4">
        <div className={`p-3 rounded-xl ${bg}`}>
          {icon}
        </div>
        <h3 className="font-semibold text-muted-foreground">{title}</h3>
      </div>
      <div>
        <div className="text-3xl font-display font-bold text-foreground mb-1">{value}</div>
        <p className="text-sm text-muted-foreground">{subtitle}</p>
      </div>
    </div>
  );
}

function DashboardSkeleton() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-12 space-y-8">
      <Skeleton className="h-96 w-full rounded-3xl" />
      <div className="grid sm:grid-cols-3 gap-6">
        <Skeleton className="h-40 rounded-2xl" />
        <Skeleton className="h-40 rounded-2xl" />
        <Skeleton className="h-40 rounded-2xl" />
      </div>
    </div>
  );
}
