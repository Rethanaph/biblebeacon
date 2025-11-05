import { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar, BookOpen, Clock, CheckCircle2, Play, Loader2 } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import Footer from "@/components/Footer";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";
import { useNavigate } from "react-router-dom";

interface ReadingPlan {
  id: string;
  title: string;
  description: string | null;
  duration_days: number;
}

interface ReadingProgress {
  id: string;
  plan_id: string;
  current_day: number;
  completed_days: number[];
}

const ReadingPlans = () => {
  const [plans, setPlans] = useState<ReadingPlan[]>([]);
  const [progress, setProgress] = useState<ReadingProgress[]>([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();

  useEffect(() => {
    fetchPlans();
    if (user) {
      fetchProgress();
    }
  }, [user]);

  const fetchPlans = async () => {
    try {
      const { data, error } = await supabase
        .from("reading_plans")
        .select("*")
        .eq("is_active", true);

      if (error) throw error;
      setPlans(data || []);
    } catch (error: any) {
      toast({
        title: "Error loading plans",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const fetchProgress = async () => {
    if (!user) return;

    try {
      const { data, error } = await supabase
        .from("reading_progress")
        .select("*")
        .eq("user_id", user.id);

      if (error) throw error;
      setProgress(data || []);
    } catch (error: any) {
      console.error("Error fetching progress:", error);
    }
  };

  const startPlan = async (planId: string) => {
    if (!user) {
      navigate("/login");
      return;
    }

    try {
      const { error } = await supabase.from("reading_progress").insert({
        user_id: user.id,
        plan_id: planId,
        current_day: 1,
        completed_days: [],
      });

      if (error) throw error;

      toast({
        title: "Plan started!",
        description: "Your reading journey begins now.",
      });
      fetchProgress();
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    }
  };

  const getPlanProgress = (planId: string) => {
    return progress.find((p) => p.plan_id === planId);
  };

  const activePlans = plans.filter((plan) => getPlanProgress(plan.id));
  const availablePlans = plans.filter((plan) => !getPlanProgress(plan.id));

  if (loading) {
    return (
      <div className="min-h-screen pt-24 pb-20 md:pb-8 flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-20 md:pb-8">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-12">
          <div className="w-16 h-16 rounded-full gradient-divine mx-auto mb-4 flex items-center justify-center shadow-glow">
            <BookOpen className="h-8 w-8 text-primary-foreground" />
          </div>
          <h1
            className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Reading Plans
          </h1>
          <p className="text-muted-foreground text-lg">
            Build a consistent Bible reading habit
          </p>
        </div>

        {user && activePlans.length > 0 && (
          <div className="mb-12">
            <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2">
              <CheckCircle2 className="h-6 w-6 text-primary" />
              Your Active Plans
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              {activePlans.map((plan) => {
                const planProgress = getPlanProgress(plan.id)!;
                const progressPercent = Math.round(
                  (planProgress.current_day / plan.duration_days) * 100
                );

                return (
                  <Card key={plan.id} className="p-6 shadow-soft hover:shadow-glow transition-shadow">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-xl font-semibold mb-2">{plan.title}</h3>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Clock className="h-4 w-4" />
                          <span>{plan.duration_days} days</span>
                        </div>
                      </div>
                      <Badge variant="secondary">Active</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mb-4">{plan.description}</p>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Progress</span>
                        <span className="font-medium">{progressPercent}%</span>
                      </div>
                      <Progress value={progressPercent} />
                      <p className="text-xs text-muted-foreground">
                        Day {planProgress.current_day} of {plan.duration_days}
                      </p>
                    </div>
                    <Button className="w-full mt-4">
                      <BookOpen className="mr-2 h-4 w-4" />
                      Continue Reading
                    </Button>
                  </Card>
                );
              })}
            </div>
          </div>
        )}

        <div className="mb-12">
          <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2">
            <Calendar className="h-6 w-6 text-primary" />
            Available Plans
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {availablePlans.map((plan) => (
              <Card key={plan.id} className="p-6 hover:shadow-glow transition-shadow">
                <div className="mb-4">
                  <h3 className="text-xl font-semibold mb-2">{plan.title}</h3>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Clock className="h-4 w-4" />
                    <span>{plan.duration_days} days</span>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground mb-4 min-h-[3rem]">
                  {plan.description}
                </p>
                <Button
                  className="w-full"
                  variant="outline"
                  onClick={() => startPlan(plan.id)}
                >
                  <Play className="mr-2 h-4 w-4" />
                  Start Plan
                </Button>
              </Card>
            ))}
          </div>
        </div>

        <Card className="p-6 bg-muted/50 mb-12">
          <h3 className="text-xl font-semibold mb-4">Reading Tips</h3>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
              <span>Set aside a specific time each day for reading</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
              <span>Find a quiet place free from distractions</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
              <span>Pray before reading for understanding and wisdom</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
              <span>Take notes or journal about what you learn</span>
            </li>
          </ul>
        </Card>

        <Footer />
      </div>
    </div>
  );
};

export default ReadingPlans;
