import { AlertCircle, CheckCircle2, AlertTriangle, ArrowRight, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';

const priorityConfig = {
  high: {
    icon: AlertCircle,
    badgeClass: 'bg-destructive/10 text-destructive border-destructive/20 hover:bg-destructive/15',
    label: 'High Priority'
  },
  medium: {
    icon: AlertTriangle,
    badgeClass: 'bg-yellow-500/10 text-yellow-700 dark:text-yellow-500 border-yellow-500/20 hover:bg-yellow-500/15',
    label: 'Medium Priority'
  },
  low: {
    icon: CheckCircle2,
    badgeClass: 'bg-primary/10 text-primary border-primary/20 hover:bg-primary/15',
    label: 'Low Priority'
  }
};

export const SuggestionsSection = ({ suggestions, onGetFullResume }) => {
  const highPriority = suggestions.filter(s => s.priority === 'high');
  const mediumPriority = suggestions.filter(s => s.priority === 'medium');
  const lowPriority = suggestions.filter(s => s.priority === 'low');

  const renderSuggestionCard = (suggestion) => {
    const config = priorityConfig[suggestion.priority];
    const Icon = config.icon;

    return (
      <Card key={suggestion.id} className="group border-2 border-border hover:border-primary/30 transition-all duration-300 hover:shadow-lg">
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-start gap-3 flex-1">
              <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-primary/10">
                <Icon className="h-5 w-5 text-primary" />
              </div>
              <div className="flex-1">
                <CardTitle className="text-lg font-semibold text-foreground mb-2">
                  {suggestion.title}
                </CardTitle>
                <div className="flex flex-wrap gap-2">
                  <Badge className={config.badgeClass}>
                    {config.label}
                  </Badge>
                  <Badge variant="outline" className="text-xs">
                    {suggestion.category}
                  </Badge>
                </div>
              </div>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-3">
          <p className="text-sm text-muted-foreground leading-relaxed">
            {suggestion.description}
          </p>
          
          <Separator />
          
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-md bg-accent/10">
                <Sparkles className="h-4 w-4 text-accent" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Impact</p>
                <p className="text-sm font-medium text-foreground">{suggestion.impact}</p>
              </div>
            </div>
            <Badge variant="secondary" className="text-xs font-medium">
              {suggestion.section}
            </Badge>
          </div>
        </CardContent>
      </Card>
    );
  };

  return (
    <section className="py-12 sm:py-16 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          {/* Header */}
          <div className="mb-10 text-center">
            <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 mb-4">
              <Sparkles className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium text-primary">Analysis Complete</span>
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl mb-3">
              {suggestions.length} Suggestions to Improve Your Resume
            </h2>
            <p className="text-base text-muted-foreground max-w-2xl mx-auto">
              Implement these changes to significantly increase your chances of landing an interview
            </p>
          </div>

          {/* High Priority Suggestions */}
          {highPriority.length > 0 && (
            <div className="mb-10">
              <div className="mb-5 flex items-center gap-2">
                <h3 className="text-xl font-semibold text-foreground">
                  Critical Improvements
                </h3>
                <Badge className="bg-destructive/10 text-destructive border-destructive/20">
                  {highPriority.length}
                </Badge>
              </div>
              <div className="grid gap-5 md:grid-cols-2">
                {highPriority.map(renderSuggestionCard)}
              </div>
            </div>
          )}

          {/* Medium Priority Suggestions */}
          {mediumPriority.length > 0 && (
            <div className="mb-10">
              <div className="mb-5 flex items-center gap-2">
                <h3 className="text-xl font-semibold text-foreground">
                  Recommended Changes
                </h3>
                <Badge className="bg-yellow-500/10 text-yellow-700 dark:text-yellow-500 border-yellow-500/20">
                  {mediumPriority.length}
                </Badge>
              </div>
              <div className="grid gap-5 md:grid-cols-2">
                {mediumPriority.map(renderSuggestionCard)}
              </div>
            </div>
          )}

          {/* Low Priority Suggestions */}
          {lowPriority.length > 0 && (
            <div className="mb-10">
              <div className="mb-5 flex items-center gap-2">
                <h3 className="text-xl font-semibold text-foreground">
                  Nice to Have
                </h3>
                <Badge className="bg-primary/10 text-primary border-primary/20">
                  {lowPriority.length}
                </Badge>
              </div>
              <div className="grid gap-5 md:grid-cols-2">
                {lowPriority.map(renderSuggestionCard)}
              </div>
            </div>
          )}

          {/* CTA Section */}
          <div className="mt-12">
            <Card className="border-2 border-primary/20 bg-gradient-to-br from-primary/5 via-background to-accent/5">
              <CardContent className="p-8 sm:p-10">
                <div className="flex flex-col items-center text-center">
                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
                    <Sparkles className="h-8 w-8" />
                  </div>
                  <h3 className="mb-3 text-2xl font-bold text-foreground">
                    Want the Full Edited Resume?
                  </h3>
                  <p className="mb-6 max-w-md text-base text-muted-foreground">
                    Get a professionally edited resume with all these suggestions implemented, ready to impress employers.
                  </p>
                  <Button
                    onClick={onGetFullResume}
                    size="lg"
                    className="bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 text-white font-semibold px-8 py-6 text-lg shadow-lg hover:shadow-xl transition-all duration-300"
                  >
                    Get Full Edited Resume
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SuggestionsSection;