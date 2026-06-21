import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { User } from "@supabase/supabase-js";
import { FinancialAdvisorForm } from "@/components/FinancialAdvisorForm";
import { SIPCalculator } from "@/components/SIPCalculator";
import { SWPCalculator } from "@/components/SWPCalculator";
import financialBg from "@/assets/financial-bg.jpg";
import { Coins, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

const Index = () => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
      setLoading(false);
    });

    // Check initial session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      setLoading(false);
    });

    return () => subscription.unsubscribe();
  }, [navigate]);

  const handleLogout = async () => {
    try {
      await supabase.auth.signOut();
      toast.success("Logged out successfully");
      navigate("/auth");
    } catch (error) {
      toast.error("Failed to logout");
    }
  };

  // Show loading state
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen relative">
      {/* Background Image with Overlay */}
      <div 
        className="fixed inset-0 z-0"
        style={{
          backgroundImage: `url(${financialBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      >
        <div className="absolute inset-0 bg-background/85 backdrop-blur-sm"></div>
      </div>

      {/* Content */}
      <div className="relative z-10">
        {/* Header */}
        <header className="py-6 px-4 border-b border-primary/20 bg-card/50 backdrop-blur-sm">
          <div className="container mx-auto">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-gradient-hero rounded-lg">
                  <Coins className="h-8 w-8 text-primary-foreground" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold bg-gradient-hero bg-clip-text text-transparent">
                    FinFreeBD
                  </h1>
                  <p className="text-sm text-muted-foreground">
                    Your AI guide to financial freedom in Bangladesh
                  </p>
                </div>
              </div>
              {user && (
                <div className="flex items-center gap-3">
                  <div className="text-right mr-2 hidden sm:block">
                    <p className="text-sm font-medium text-foreground">{user.email}</p>
                    <p className="text-xs text-muted-foreground">Logged in</p>
                  </div>
                  <Button
                    onClick={handleLogout}
                    variant="outline"
                    size="sm"
                    className="gap-2 border-primary/20 hover:bg-primary/10"
                  >
                    <LogOut className="h-4 w-4" />
                    <span className="hidden sm:inline">Logout</span>
                  </Button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Hero Section */}
        <section className="py-12 px-4">
          <div className="container mx-auto text-center max-w-4xl">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 animate-fade-in">
              <span className="bg-gradient-hero bg-clip-text text-transparent">
                Financial Freedom
              </span>
              <br />
              <span className="text-foreground">
                and Retire Early
              </span>
            </h2>
            <p className="text-xl md:text-2xl text-muted-foreground mb-2 animate-fade-in">
              আপনার আর্থিক ভবিষ্যত পরিকল্পনা করুন
            </p>
            <p className="text-lg text-muted-foreground/80 animate-fade-in">
              Plan Your Path to Financial Freedom
            </p>
          </div>
        </section>

        {/* Main Form Section */}
        <section className="py-8 px-4">
          <FinancialAdvisorForm />
        </section>

        {/* SIP Calculator Section */}
        <section className="py-12 px-4">
          <div className="container mx-auto text-center mb-8">
            <h2 className="text-3xl md:text-4xl font-bold mb-3 bg-gradient-accent bg-clip-text text-transparent">
              SIP ক্যালকুলেটর
            </h2>
            <p className="text-lg text-muted-foreground">
              Calculate your systematic investment plan returns
            </p>
          </div>
          <SIPCalculator />
        </section>

        {/* SWP Calculator Section */}
        <section className="py-12 px-4">
          <div className="container mx-auto text-center mb-8">
            <h2 className="text-3xl md:text-4xl font-bold mb-3 bg-gradient-accent bg-clip-text text-transparent">
              SWP ক্যালকুলেটর
            </h2>
            <p className="text-lg text-muted-foreground">
              Plan your systematic withdrawal for retirement
            </p>
          </div>
          <SWPCalculator />
        </section>

        {/* Footer */}
        <footer className="py-8 px-4 border-t border-primary/20 bg-card/50 backdrop-blur-sm mt-12">
          <div className="container mx-auto text-center">
            <p className="text-muted-foreground">
              © 2025 FinFreeBD. Your AI guide to ethical financial freedom in Bangladesh.
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default Index;