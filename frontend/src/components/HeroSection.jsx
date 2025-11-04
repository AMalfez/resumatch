import { Sparkles, TrendingUp, Target } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

export const HeroSection = () => {
  return (
    <section className="relative overflow-hidden py-20 sm:py-24 lg:py-28">
      {/* Decorative background elements */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-1/4 top-0 h-96 w-96 rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute right-1/4 bottom-0 h-96 w-96 rounded-full bg-accent/5 blur-3xl" />
      </div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          {/* Badge */}
          <div className="mb-6 inline-flex animate-fade-in-up">
            <Badge className="bg-primary/10 text-primary border-primary/20 hover:bg-primary/15 px-4 py-1.5 text-sm font-medium">
              <Sparkles className="mr-1.5 h-3.5 w-3.5" />
              AI-Powered Resume Optimization
            </Badge>
          </div>
          
          {/* Main heading */}
          <h1 className="mb-6 text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
            Land Your Dream Job with a
            <span className="block mt-2 bg-gradient-to-r from-primary via-primary-light to-accent bg-clip-text text-transparent">
              Perfect Resume Match
            </span>
          </h1>
          
          {/* Subheading */}
          <p className="mx-auto mb-8 max-w-2xl text-base sm:text-lg text-muted-foreground leading-relaxed animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            Upload your resume and job description. Our AI analyzes both and provides tailored suggestions to make employers think: <span className="font-semibold text-foreground">"This is exactly who we need!"</span>
          </p>
          
          {/* Feature highlights */}
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-6 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
            <div className="flex items-center justify-center gap-3 rounded-xl bg-card p-4 shadow-sm border border-border/50">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <Target className="h-5 w-5 text-primary" />
              </div>
              <div className="text-left">
                <p className="text-sm font-semibold text-foreground">ATS Optimized</p>
                <p className="text-xs text-muted-foreground">Beat the bots</p>
              </div>
            </div>
            
            <div className="flex items-center justify-center gap-3 rounded-xl bg-card p-4 shadow-sm border border-border/50">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10">
                <TrendingUp className="h-5 w-5 text-accent" />
              </div>
              <div className="text-left">
                <p className="text-sm font-semibold text-foreground">35% More Interviews</p>
                <p className="text-xs text-muted-foreground">Proven results</p>
              </div>
            </div>
            
            <div className="flex items-center justify-center gap-3 rounded-xl bg-card p-4 shadow-sm border border-border/50">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <Sparkles className="h-5 w-5 text-primary" />
              </div>
              <div className="text-left">
                <p className="text-sm font-semibold text-foreground">AI-Powered</p>
                <p className="text-xs text-muted-foreground">Smart analysis</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;