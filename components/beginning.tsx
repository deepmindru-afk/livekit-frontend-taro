import { Bot, Moon, Sparkles, Star, Sun } from 'lucide-react';
// import cosmicHeroBg from '@/assets/cosmic-hero-bg.jpg';
import { CosmicStars } from '@/components/CosmicStars';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

type WelcomeProps = {
  startButtonText: string;
  onStartCall: () => void;
};

const BeginComp: React.FC<WelcomeProps> = ({ startButtonText, onStartCall }) => {
  return (
    <div className="relative min-h-screen">
      <CosmicStars />

      {/* Hero Section */}
      <section
        className="relative flex min-h-screen items-center justify-center bg-cover bg-center bg-no-repeat px-4"
        style={{
          backgroundImage: `linear-gradient(rgba(16, 16, 42, 0.8), rgba(40, 20, 80, 0.6))`,
        }}
      >
        <div className="relative z-10 mx-auto w-full max-w-7xl">
          {/* Header */}
          <div className="mb-12 text-center">
            {/* Floating AI Symbol */}
            <div className="floating mb-8">
              <div className="gradient-cosmic pulse-glow mx-auto flex h-24 w-24 items-center justify-center rounded-full">
                <Bot className="text-primary-foreground h-12 w-12" />
              </div>
            </div>

            <h1 className="text-cosmic-stardust mb-6 text-6xl leading-tight font-bold md:text-7xl">
              91 <span className="gradient-cosmic bg-clip-text text-transparent">Astrology</span>
            </h1>

            <p className="text-cosmic-celestial mb-4 text-xl font-light md:text-2xl">
              Video Call with Your AI Astrologer
            </p>

            <p className="text-muted-foreground mx-auto mb-8 max-w-2xl text-lg leading-relaxed">
              Experience face-to-face cosmic guidance through advanced video technology. Connect
              with our AI astrologer for immersive, personalized readings and real-time insights.
            </p>

            <div className="text-cosmic-stardust mb-12 flex justify-center space-x-8 text-sm">
              <div className="flex items-center space-x-2">
                <div className="bg-cosmic-celestial h-2 w-2 animate-pulse rounded-full"></div>
                <span>AI Powered</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="bg-primary h-2 w-2 animate-pulse rounded-full"></div>
                <span>HD Video Calls</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="bg-cosmic-purple h-2 w-2 animate-pulse rounded-full"></div>
                <span>24/7 Available</span>
              </div>
            </div>
          </div>

          {/* Video Conference Interface */}
          <Button variant="primary" size="lg" onClick={onStartCall} className="mt-6 w-64 font-mono">
            {startButtonText}
          </Button>

          {/* Quick Questions */}
          <div className="mt-12 text-center">
            <h3 className="text-cosmic-stardust mb-6 text-xl font-semibold">Quick Actions</h3>
            <div className="flex flex-wrap justify-center gap-3">
              {[
                'Start video consultation',
                'Schedule reading session',
                'Check compatibility',
                'Career guidance call',
                'Future predictions',
              ].map((question, index) => (
                <Button
                  key={index}
                  variant="outline"
                  size="sm"
                  className="cosmic-glass border-cosmic-purple/30 text-cosmic-stardust hover:bg-cosmic-purple/20 transition-cosmic"
                >
                  {question}
                </Button>
              ))}
            </div>
          </div>
        </div>

        {/* Floating cosmic elements */}
        <div className="text-cosmic-stardust rotate-slow absolute top-20 left-10 text-6xl opacity-20">
          <Star />
        </div>
        <div className="text-cosmic-celestial floating absolute top-32 right-16 text-8xl opacity-15">
          <Moon />
        </div>
        <div className="text-primary pulse-glow absolute bottom-32 left-16 text-7xl opacity-20">
          <Sun />
        </div>
        <div className="text-cosmic-nebula twinkle absolute top-1/2 right-8 text-5xl opacity-25">
          ✨
        </div>
        <div className="text-cosmic-blue floating absolute right-1/4 bottom-1/4 text-4xl opacity-20">
          🌙
        </div>
      </section>

      {/* Features Section */}
      <section className="relative px-4 py-16">
        <div className="mx-auto max-w-4xl">
          <Card className="cosmic-glass cosmic-glow p-8">
            <div className="grid grid-cols-1 gap-8 text-center md:grid-cols-3">
              <div>
                <div className="gradient-cosmic mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full">
                  <Bot className="text-primary-foreground h-8 w-8" />
                </div>
                <h3 className="text-cosmic-stardust mb-2 text-xl font-semibold">AI Intelligence</h3>
                <p className="text-muted-foreground">
                  Advanced AI trained on thousands of years of astrological wisdom
                </p>
              </div>
              <div>
                <div className="gradient-cosmic mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full">
                  <Sparkles className="text-primary-foreground h-8 w-8" />
                </div>
                <h3 className="text-cosmic-stardust mb-2 text-xl font-semibold">
                  HD Video Quality
                </h3>
                <p className="text-muted-foreground">
                  Face-to-face consultations with crystal clear video
                </p>
              </div>
              <div>
                <div className="gradient-cosmic mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full">
                  <Star className="text-primary-foreground h-8 w-8" />
                </div>
                <h3 className="text-cosmic-stardust mb-2 text-xl font-semibold">Personalized</h3>
                <p className="text-muted-foreground">
                  Tailored readings based on your unique cosmic profile
                </p>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-cosmic-purple/20 border-t px-4 py-8">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-muted-foreground text-sm">
            © 2024 91 Astrology. Your trusted AI astrologer for cosmic guidance.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default BeginComp;
