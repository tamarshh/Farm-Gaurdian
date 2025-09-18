import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import VoiceInput from '@/components/VoiceInput';
import { ArrowLeft, MessageCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const VoicePage: React.FC = () => {
  const [isListening, setIsListening] = useState(false);
  const [transcription, setTranscription] = useState('');
  const [response, setResponse] = useState('');
  const navigate = useNavigate();

  const handleTranscription = (text: string) => {
    setTranscription(text);
    
    // Enhanced demo responses for presentation
    if (text.toLowerCase().includes('disease') || text.toLowerCase().includes('problem') || text.toLowerCase().includes('sick')) {
      setResponse('🔬 Demo Response: I detected you\'re asking about crop diseases. In the full system, this would connect to our AI disease detection model. For now, try our camera feature to see the disease detection demo!');
    } else if (text.toLowerCase().includes('price') || text.toLowerCase().includes('market') || text.toLowerCase().includes('sell')) {
      setResponse('📊 Demo Response: I heard your market price inquiry. In production, this would provide real-time mandi prices. Check out our Markets section to see current price demonstrations!');
    } else if (text.toLowerCase().includes('weather') || text.toLowerCase().includes('rain') || text.toLowerCase().includes('water')) {
      setResponse('🌦️ Demo Response: Weather-related query detected. The full system would integrate with meteorological APIs to provide farming weather advice and irrigation recommendations.');
    } else if (text.toLowerCase().includes('fertilizer') || text.toLowerCase().includes('nutrient')) {
      setResponse('🌱 Demo Response: Fertilizer/nutrition query recognized. In production, this would analyze soil conditions and crop requirements to suggest optimal fertilization schedules.');
    } else if (text.length > 10) {
      setResponse('🎓 Academic Demo: Voice recognition working successfully! Your speech was: "' + text + '". In the full system, this would be processed by our agricultural AI to provide expert farming advice.');
    }
  };

  const toggleListening = () => {
    setIsListening(!isListening);
  };

  return (
    <div className="min-h-screen bg-background p-4">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center mb-6">
          <Button 
            onClick={() => navigate('/')} 
            variant="ghost" 
            size="sm"
            className="mr-4"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-foreground">Voice Assistant</h1>
            <p className="text-muted-foreground">Ask questions about your crops in natural language</p>
          </div>
        </div>

        <div className="grid gap-6">
          <Card className="p-6">
            <VoiceInput
              onTranscription={handleTranscription}
              isListening={isListening}
              onToggleListening={toggleListening}
            />
          </Card>

          {response && (
            <Card className="p-6 bg-accent/10 border-accent/30">
              <div className="flex items-start gap-3">
                <div className="p-2 rounded-full bg-accent/20">
                  <MessageCircle className="h-5 w-5 text-accent" />
                </div>
                <div>
                  <h3 className="font-semibold mb-2">AI Response</h3>
                  <p className="text-muted-foreground">{response}</p>
                </div>
              </div>
            </Card>
          )}

          <Card className="p-6">
            <h3 className="font-semibold mb-4">Quick Commands</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 bg-muted/50 rounded-lg">
                <h4 className="font-medium mb-2">🌱 Crop Health</h4>
                <p className="text-sm text-muted-foreground">
                  "My wheat leaves have brown spots"
                </p>
              </div>
              <div className="p-4 bg-muted/50 rounded-lg">
                <h4 className="font-medium mb-2">💰 Market Prices</h4>
                <p className="text-sm text-muted-foreground">
                  "What's the price of rice today?"
                </p>
              </div>
              <div className="p-4 bg-muted/50 rounded-lg">
                <h4 className="font-medium mb-2">🌾 Farming Tips</h4>
                <p className="text-sm text-muted-foreground">
                  "When should I harvest my corn?"
                </p>
              </div>
              <div className="p-4 bg-muted/50 rounded-lg">
                <h4 className="font-medium mb-2">🌧️ Weather Advice</h4>
                <p className="text-sm text-muted-foreground">
                  "Should I water my crops today?"
                </p>
              </div>
            </div>
          </Card>

          <div className="text-center">
            <div className="flex gap-4 justify-center">
              <Button 
                onClick={() => navigate('/camera')} 
                variant="camera" 
                size="lg"
              >
                📷 Switch to Camera
              </Button>
              <Button 
                onClick={() => navigate('/markets')} 
                variant="outline" 
                size="lg"
              >
                📊 View Market Prices
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VoicePage;