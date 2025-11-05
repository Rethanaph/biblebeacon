import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { BookOpen, Heart, Search, CalendarDays, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import Footer from "@/components/Footer";
import ShareVerse from "@/components/ShareVerse";
import LanguageDownload from "@/components/LanguageDownload";

interface DailyVerse {
  text: string;
  reference: string;
  devotional: string;
}

const dailyVerses: DailyVerse[] = [
  {
    text: "For I know the plans I have for you, declares the Lord, plans to prosper you and not to harm you, plans to give you hope and a future.",
    reference: "Jeremiah 29:11",
    devotional: "God's plans for you are always good. Even when life feels uncertain, trust that He is guiding your steps toward a purposeful future filled with hope.",
  },
  {
    text: "Trust in the Lord with all your heart and lean not on your own understanding; in all your ways submit to him, and he will make your paths straight.",
    reference: "Proverbs 3:5-6",
    devotional: "True wisdom comes from trusting God completely. When we surrender our own understanding and lean on Him, He guides us on the right path.",
  },
  {
    text: "I can do all things through Christ who strengthens me.",
    reference: "Philippians 4:13",
    devotional: "In Christ, you have unlimited strength to face any challenge. His power working in you makes all things possible.",
  },
  {
    text: "The Lord is my shepherd; I shall not want.",
    reference: "Psalm 23:1",
    devotional: "God cares for you like a shepherd cares for his sheep. Trust that He will provide everything you need.",
  },
  {
    text: "Be still, and know that I am God.",
    reference: "Psalm 46:10",
    devotional: "In the busyness of life, take time to rest in God's presence. He is in control of all things.",
  },
  {
    text: "For God so loved the world that he gave his one and only Son, that whoever believes in him shall not perish but have eternal life.",
    reference: "John 3:16",
    devotional: "God's love for you is so great that He gave His most precious gift. Believe in Jesus and receive eternal life.",
  },
  {
    text: "Cast all your anxiety on him because he cares for you.",
    reference: "1 Peter 5:7",
    devotional: "Don't carry your worries alone. God invites you to give Him your burdens because He deeply cares about you.",
  },
];

const Home = () => {
  const [dailyVerse, setDailyVerse] = useState<DailyVerse>(dailyVerses[0]);

  useEffect(() => {
    // Get day of year to rotate verses daily
    const now = new Date();
    const start = new Date(now.getFullYear(), 0, 0);
    const diff = now.getTime() - start.getTime();
    const oneDay = 1000 * 60 * 60 * 24;
    const dayOfYear = Math.floor(diff / oneDay);
    const verseIndex = dayOfYear % dailyVerses.length;
    setDailyVerse(dailyVerses[verseIndex]);
  }, []);

  return (
    <div className="min-h-screen pb-20 md:pb-8">
      {/* Hero Section with Daily Verse */}
      <section className="relative overflow-hidden gradient-peaceful py-20 md:py-32">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-64 h-64 bg-accent rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-primary rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-card/50 backdrop-blur-sm border mb-6 animate-fade-in">
              <Sparkles className="h-4 w-4 text-accent" />
              <span className="text-sm font-medium">Daily Verse - {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
            </div>
            
            <Card className="p-8 md:p-12 shadow-soft hover:shadow-glow transition-all duration-500 bg-card/80 backdrop-blur-sm border-2">
              <blockquote className="verse-text text-foreground mb-6 italic" style={{ fontFamily: "'Playfair Display', serif" }}>
                "{dailyVerse.text}"
              </blockquote>
              <cite className="text-accent font-semibold text-xl not-italic">
                — {dailyVerse.reference}
              </cite>
              
              <div className="mt-8 pt-8 border-t">
                <p className="text-muted-foreground leading-relaxed">
                  {dailyVerse.devotional}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3 mt-8">
                <ShareVerse text={dailyVerse.text} reference={dailyVerse.reference} />
                <Button variant="outline" className="hover:bg-primary hover:text-primary-foreground transition-all duration-300">
                  <Heart className="h-4 w-4 mr-2" />
                  Save to Journal
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Quick Access Features */}
      <section className="py-16 container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent" style={{ fontFamily: "'Playfair Display', serif" }}>
          Your Spiritual Journey Starts Here
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <FeatureCard
            icon={BookOpen}
            title="Bible Search"
            description="Search verses by keywords, topics, or scripture reference"
            to="/search"
            gradient="from-blue-500 to-cyan-500"
          />
          <FeatureCard
            icon={CalendarDays}
            title="Reading Plans"
            description="Follow structured plans to read through the Bible"
            to="/reading-plans"
            gradient="from-purple-500 to-pink-500"
          />
          <FeatureCard
            icon={Heart}
            title="Prayer Journal"
            description="Track your prayers and see how God answers"
            to="/prayer-journal"
            gradient="from-rose-500 to-orange-500"
          />
          <FeatureCard
            icon={Search}
            title="Bible Study"
            description="Deep dive into scripture with study guides"
            to="/bible"
            gradient="from-emerald-500 to-teal-500"
          />
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div className="space-y-2">
              <div className="text-4xl md:text-5xl font-bold text-primary">7</div>
              <div className="text-muted-foreground">Days Reading Streak</div>
            </div>
            <div className="space-y-2">
              <div className="text-4xl md:text-5xl font-bold text-accent">23</div>
              <div className="text-muted-foreground">Prayers Journaled</div>
            </div>
            <div className="space-y-2">
              <div className="text-4xl md:text-5xl font-bold text-primary">12</div>
              <div className="text-muted-foreground">Verses Memorized</div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

interface FeatureCardProps {
  icon: React.ElementType;
  title: string;
  description: string;
  to: string;
  gradient: string;
}

const FeatureCard = ({ icon: Icon, title, description, to, gradient }: FeatureCardProps) => {
  return (
    <Link to={to}>
      <Card className="p-6 h-full hover:shadow-glow transition-all duration-300 hover:-translate-y-1 group cursor-pointer">
        <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${gradient} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
          <Icon className="h-6 w-6 text-white" />
        </div>
        <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors duration-300">{title}</h3>
        <p className="text-muted-foreground text-sm leading-relaxed">{description}</p>
      </Card>
    </Link>
  );
};

export default Home;
