import { useState } from 'react';
import { BookOpen, Calendar, Clock, Hand, HelpCircle, MapPin, Sparkles } from 'lucide-react';
import { CosmicStars } from '@/components/CosmicStars';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import type { UserData } from '@/lib/types';

interface WelcomeProps {
  disabled: boolean;
  startButtonText: string;
  onStartCall: (initialPrompt?: string, userData?: UserData) => void;
}

export const Welcome = ({
  disabled,
  startButtonText,
  onStartCall,
  ref,
}: React.ComponentProps<'div'> & WelcomeProps) => {
  const [selectedFeature, setSelectedFeature] = useState<string | null>(null);
  const [kundliForm, setKundliForm] = useState({
    dateOfBirth: '',
    timeOfBirth: '',
    placeOfBirth: '',
  });
  const [tarotForm, setTarotForm] = useState({
    question: '',
    selectedCards: [] as number[],
  });

  const handleKundliFormChange = (field: string, value: string) => {
    setKundliForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleTarotFormChange = (field: string, value: string | number[]) => {
    setTarotForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleCardSelection = (cardIndex: number) => {
    setTarotForm((prev) => {
      const newSelectedCards = prev.selectedCards.includes(cardIndex)
        ? prev.selectedCards.filter((index) => index !== cardIndex)
        : prev.selectedCards.length < 3
          ? [...prev.selectedCards, cardIndex]
          : prev.selectedCards;
      return { ...prev, selectedCards: newSelectedCards };
    });
  };

  const getFeatureSpecificPrompt = () => {
    switch (selectedFeature) {
      case 'kundli':
        return `You are now conducting a personalized kundli (birth chart) reading. The user has provided their birth details. 

Please provide a comprehensive astrological analysis including:
- Planetary positions and their significance
- Life path and destiny insights
- Career and relationship guidance
- Health and wellness recommendations
- Personalized remedies and solutions

Use the birth details provided to create an accurate and detailed kundli analysis. Be specific about planetary influences and their effects on the user's life.`;

      case 'tarot':
        return `You are now conducting a tarot card reading. The user has selected 3 cards and provided their question.

Please provide a detailed tarot interpretation including:
- Meaning of each selected card in relation to their question
- Past, present, and future aspects (if 3 cards were selected)
- How the cards relate to their specific question
- Practical guidance and advice based on the reading
- Spiritual insights and messages from the cards

Interpret the cards with depth and provide meaningful guidance that addresses their specific concerns.`;

      case 'palm':
        return `You are now conducting a palm reading session. This feature is coming soon, but you can provide general palmistry insights and guidance.

Please provide:
- General palm reading information
- What users can expect from this feature
- Alternative guidance methods available
- Information about the upcoming palm reading feature

Maintain the mystical atmosphere while explaining the development status.`;

      default:
        return undefined;
    }
  };

  const getUserData = (): UserData | undefined => {
    switch (selectedFeature) {
      case 'kundli':
        return {
          feature: 'kundli',
          kundliData: {
            dateOfBirth: kundliForm.dateOfBirth,
            timeOfBirth: kundliForm.timeOfBirth,
            placeOfBirth: kundliForm.placeOfBirth,
          },
        };
      case 'tarot':
        return {
          feature: 'tarot',
          tarotData: {
            question: tarotForm.question,
            selectedCards: tarotForm.selectedCards,
          },
        };
      case 'palm':
        return {
          feature: 'palm',
        };
      default:
        return undefined;
    }
  };

  const handleStartCall = () => {
    if (selectedFeature) {
      onStartCall(getFeatureSpecificPrompt(), getUserData());
    } else {
      onStartCall();
    }
  };

  return (
    <div
      ref={ref}
      inert={disabled}
      className="fixed inset-0 z-10 flex h-svh flex-col items-center justify-center overflow-auto bg-gradient-to-br from-indigo-900 via-purple-900 to-amber-200 text-center"
    >
      <CosmicStars />
      <div className="relative z-10 flex flex-col items-center px-4 py-6 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-col items-center sm:mb-8">
          <svg
            width="60"
            height="60"
            viewBox="0 0 64 64"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="h-20 w-20 text-amber-400 drop-shadow-lg sm:h-20 sm:w-20"
          >
            <path
              d="M15 24V40C15 40.7957 14.6839 41.5587 14.1213 42.1213C13.5587 42.6839 12.7956 43 12 43C11.2044 43 10.4413 42.6839 9.87868 42.1213C9.31607 41.5587 9 40.7957 9 40V24C9 23.2044 9.31607 22.4413 9.87868 21.8787C10.4413 21.3161 11.2044 21 12 21C12.7956 21 13.5587 21.3161 14.1213 21.8787C14.6839 22.4413 15 23.2044 15 24ZM22 5C21.2044 5 20.4413 5.31607 19.8787 5.87868C19.3161 6.44129 19 7.20435 19 8V56C19 56.7957 19.3161 57.5587 19.8787 58.1213C20.4413 58.6839 21.2044 59 22 59C22.7956 59 23.5587 58.6839 24.1213 58.1213C24.6839 57.5587 25 56.7957 25 56V8C25 7.20435 24.6839 6.44129 24.1213 5.87868C23.5587 5.31607 22.7956 5 22 5ZM32 13C31.2044 13 30.4413 13.3161 29.8787 13.8787C29.3161 14.4413 29 15.2044 29 16V48C29 48.7957 29.3161 49.5587 29.8787 50.1213C30.4413 50.6839 31.2044 51 32 51C32.7956 51 33.5587 50.6839 34.1213 50.1213C34.6839 49.5587 35 48.7957 35 48V16C35 15.2044 34.6839 14.4413 34.1213 13.8787C33.5587 13.3161 32.7956 13 32 13ZM42 21C41.2043 21 40.4413 21.3161 39.8787 21.8787C39.3161 22.4413 39 23.2044 39 24V40C39 40.7957 39.3161 41.5587 39.8787 42.1213C40.4413 42.6839 41.2043 43 42 43C42.7957 43 43.5587 42.6839 44.1213 42.1213C44.6839 41.5587 45 40.7957 45 40V24C45 23.2044 44.6839 22.4413 44.1213 21.8787C43.5587 21.3161 42.7957 21 42 21ZM52 17C51.2043 17 50.4413 17.3161 49.8787 17.8787C49.3161 18.4413 49 19.2044 49 20V44C49 44.7957 49.3161 45.5587 49.8787 46.1213C50.4413 46.6839 51.2043 47 52 47C52.7957 47 53.5587 46.6839 54.1213 46.1213C54.6839 45.5587 55 44.7957 55 44V20C55 19.2044 54.6839 18.4413 54.1213 17.8787C53.5587 17.3161 52.7957 17 52 17Z"
              fill="currentColor"
            />
          </svg>
          <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-white drop-shadow-xl sm:mt-4 sm:text-3xl md:text-4xl">
            Welcome to <span className="text-amber-400">91astro AI</span>
          </h1>
          <p className="mt-2 max-w-xl text-sm font-medium text-indigo-100 sm:text-base lg:text-lg">
            Your personal AI astrologer. Ask anything, get cosmic insights instantly.
          </p>
        </div>

        {/* Features Section */}
        <section className="relative w-full py-4 sm:py-8">
          <div className="mx-auto max-w-5xl">
            <Card className="cosmic-glass cosmic-glow rounded-2xl border-2 border-amber-400 bg-gradient-to-br from-black/80 via-indigo-900/80 to-amber-900/80 p-4 shadow-2xl sm:rounded-3xl sm:p-6 lg:p-10">
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-10">
                <ClickableFeature
                  icon={<BookOpen className="h-8 w-8 text-amber-400 sm:h-10 sm:w-10" />}
                  title="Personalised Kundli Report"
                  description="Get your detailed birth chart analysis and cosmic insights."
                  onClick={handleStartCall}
                />
                <ClickableFeature
                  icon={<Sparkles className="h-8 w-8 text-purple-400 sm:h-10 sm:w-10" />}
                  title="Tarot Card Reading"
                  description="Divine guidance through ancient tarot wisdom."
                  onClick={handleStartCall}
                />
                <ClickableFeature
                  icon={<Hand className="h-8 w-8 text-indigo-300 sm:h-10 sm:w-10" />}
                  title="Palm Reading"
                  description="Coming Soon - Your destiny in your hands."
                  onClick={handleStartCall}
                />
              </div>
            </Card>
          </div>
        </section>

        <Button
          variant="primary"
          size="lg"
          onClick={handleStartCall}
          className="mt-8 w-full max-w-sm bg-gradient-to-r from-amber-400 via-indigo-500 to-purple-600 font-mono text-base text-white shadow-xl transition-transform hover:scale-105 active:scale-95 touch-manipulation sm:mt-10 sm:w-72 sm:text-lg"
          disabled={
            selectedFeature === 'kundli' &&
            (!kundliForm.dateOfBirth || !kundliForm.timeOfBirth || !kundliForm.placeOfBirth)
          }
        >
          {selectedFeature
            ? `Start ${selectedFeature === 'kundli' ? 'Kundli' : selectedFeature === 'tarot' ? 'Tarot' : 'Palm'} Reading`
            : startButtonText}
        </Button>
      </div>
    </div>
  );
};

const ClickableFeature = ({
  icon,
  title,
  description,
  onClick,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  onClick: () => void;
}) => (
  <button
    onClick={onClick}
    className="group flex flex-col items-center text-center transition-all duration-300 hover:scale-105 active:scale-95 touch-manipulation"
  >
    <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-amber-400 via-indigo-500 to-purple-600 shadow-lg transition-all duration-300 group-hover:shadow-xl group-hover:shadow-amber-400/25 sm:mb-4 sm:h-16 sm:w-16">
      {icon}
    </div>
    <h3 className="mb-2 text-lg font-bold text-amber-300 drop-shadow transition-colors group-hover:text-amber-200 sm:text-xl">
      {title}
    </h3>
    <p className="text-sm text-indigo-100 transition-colors group-hover:text-indigo-50 sm:text-base">{description}</p>
  </button>
);
