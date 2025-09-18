import React, { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Mic, MicOff, Volume2, AlertCircle, Wifi } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface VoiceInputProps {
  onTranscription: (text: string) => void;
  isListening: boolean;
  onToggleListening: () => void;
}

// Sound wave visualization component
const SoundWave: React.FC<{ isActive: boolean }> = ({ isActive }) => {
  return (
    <div className="flex items-center justify-center space-x-1 h-8">
      {[...Array(5)].map((_, i) => (
        <div
          key={i}
          className={`w-1 bg-success rounded-full transition-all duration-300 ${
            isActive ? 'sound-wave h-4' : 'h-2'
          }`}
          style={{
            animationDelay: `${i * 0.1}s`,
          }}
        />
      ))}
    </div>
  );
};

const VoiceInput: React.FC<VoiceInputProps> = ({
  onTranscription,
  isListening,
  onToggleListening,
}) => {
  const [transcript, setTranscript] = useState('');
  const [isSupported, setIsSupported] = useState(true);
  const [isProcessing, setIsProcessing] = useState(false);
  const [lastError, setLastError] = useState<string | null>(null);
  const [connectionStatus, setConnectionStatus] = useState<'connected' | 'connecting' | 'disconnected'>('disconnected');
  const recognition = useRef<any>(null);
  const { toast } = useToast();

  useEffect(() => {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      setIsSupported(false);
      return;
    }

    const SpeechRecognitionClass = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    recognition.current = new SpeechRecognitionClass();
    
    recognition.current.continuous = true;
    recognition.current.interimResults = true;
    recognition.current.lang = 'en-US';

    recognition.current.onstart = () => {
      setConnectionStatus('connected');
      setLastError(null);
      setIsProcessing(false);
    };

    recognition.current.onresult = (event) => {
      let finalTranscript = '';
      let interimTranscript = '';

      for (let i = event.resultIndex; i < event.results.length; i++) {
        if (event.results[i].isFinal) {
          finalTranscript += event.results[i][0].transcript;
          setIsProcessing(true);
        } else {
          interimTranscript += event.results[i][0].transcript;
        }
      }

      const fullTranscript = finalTranscript + interimTranscript;
      setTranscript(fullTranscript);
      onTranscription(fullTranscript);

      // Simulate processing delay for better UX
      if (finalTranscript) {
        setTimeout(() => setIsProcessing(false), 1000);
      }
    };

    recognition.current.onerror = (event) => {
      console.error('Speech recognition error:', event.error);
      setConnectionStatus('disconnected');
      
      let errorMessage = "There was an issue with voice recognition. Please try again.";
      let errorTitle = "Voice Input Error";

      switch (event.error) {
        case 'no-speech':
          errorMessage = "No speech was detected. Please speak louder or check your microphone.";
          errorTitle = "No Speech Detected";
          break;
        case 'audio-capture':
          errorMessage = "Audio capture failed. Please check your microphone connection.";
          errorTitle = "Microphone Error";
          break;
        case 'not-allowed':
          errorMessage = "Microphone permission denied. Please allow microphone access.";
          errorTitle = "Permission Denied";
          break;
        case 'network':
          errorMessage = "Network error occurred. Please check your internet connection.";
          errorTitle = "Network Error";
          break;
        case 'aborted':
          errorMessage = "Speech recognition was aborted.";
          errorTitle = "Recognition Aborted";
          break;
      }

      setLastError(errorMessage);
      toast({
        title: errorTitle,
        description: errorMessage,
        variant: "destructive",
      });
    };

    recognition.current.onend = () => {
      setConnectionStatus('disconnected');
      if (isListening) {
        // Attempt to restart if still supposed to be listening
        setTimeout(() => {
          if (recognition.current && isListening) {
            try {
              recognition.current.start();
              setConnectionStatus('connecting');
            } catch (error) {
              console.error('Failed to restart recognition:', error);
            }
          }
        }, 100);
      }
    };

    return () => {
      recognition.current?.stop();
    };
  }, [onTranscription, isListening, toast]);

  useEffect(() => {
    if (isListening && recognition.current) {
      setConnectionStatus('connecting');
      try {
        recognition.current.start();
      } catch (error) {
        console.error('Failed to start recognition:', error);
        setConnectionStatus('disconnected');
      }
    } else if (!isListening && recognition.current) {
      recognition.current.stop();
      setConnectionStatus('disconnected');
    }
  }, [isListening]);

  const handleToggleListening = async () => {
    if (!isSupported) {
      toast({
        title: "Not Supported",
        description: "Speech recognition is not supported in this browser. Please use Chrome or Edge.",
        variant: "destructive",
      });
      return;
    }

    try {
      await navigator.mediaDevices.getUserMedia({ audio: true });
      setLastError(null);
      onToggleListening();
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "Unknown error occurred";
      
      let userMessage = "Please allow microphone access to use voice input.";
      if (errorMessage.includes('NotAllowedError')) {
        userMessage = "Microphone access was denied. Please check your browser settings.";
      } else if (errorMessage.includes('NotFoundError')) {
        userMessage = "No microphone found. Please connect a microphone and try again.";
      } else if (errorMessage.includes('NotSupportedError')) {
        userMessage = "Your browser doesn't support microphone access.";
      }

      setLastError(userMessage);
      toast({
        title: "Microphone Access Required",
        description: userMessage,
        variant: "destructive",
      });
    }
  };

  const getConnectionIcon = () => {
    switch (connectionStatus) {
      case 'connected':
        return <Wifi className="h-4 w-4 text-success" />;
      case 'connecting':
        return <Wifi className="h-4 w-4 text-warning animate-pulse" />;
      default:
        return <Wifi className="h-4 w-4 text-muted-foreground" />;
    }
  };

  if (!isSupported) {
    return (
      <Card className="p-6 text-center border-destructive/20">
        <AlertCircle className="mx-auto mb-4 h-12 w-12 text-destructive" />
        <h3 className="text-lg font-semibold mb-2 text-destructive">Browser Not Supported</h3>
        <p className="text-muted-foreground mb-4">
          Voice input is not supported in this browser. Please use a modern browser like Chrome or Edge.
        </p>
        <Button variant="outline" onClick={() => window.location.reload()}>
          Refresh Page
        </Button>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      {/* Connection Status */}
      <div className="flex items-center justify-center space-x-2 text-sm">
        {getConnectionIcon()}
        <span className={`font-medium ${
          connectionStatus === 'connected' ? 'text-success' : 
          connectionStatus === 'connecting' ? 'text-warning' : 
          'text-muted-foreground'
        }`}>
          {connectionStatus === 'connected' ? 'Connected' : 
           connectionStatus === 'connecting' ? 'Connecting...' : 
           'Disconnected'}
        </span>
      </div>

      {/* Voice Input Button with enhanced animations */}
      <div className="text-center relative">
        <div className={`absolute inset-0 rounded-full ${isListening ? 'voice-recording' : ''}`} />
        <Button
          onClick={handleToggleListening}
          variant={isListening ? "destructive" : "voice"}
          size="hero"
          className={`relative z-10 transition-all duration-300 ${
            isListening 
              ? 'voice-pulse microphone-glow scale-110' 
              : 'hover:scale-105'
          }`}
          disabled={isProcessing}
        >
          {isListening ? (
            <>
              <MicOff className={`h-8 w-8 ${isListening ? 'animate-pulse' : ''}`} />
              Stop Listening
            </>
          ) : (
            <>
              <Mic className="h-8 w-8" />
              {isProcessing ? 'Processing...' : 'Start Voice Input'}
            </>
          )}
        </Button>
      </div>

      {/* Sound Wave Visualization */}
      {isListening && (
        <div className="flex justify-center">
          <Card className="p-4 bg-success/5 border-success/20">
            <div className="flex items-center space-x-3">
              <Mic className="h-5 w-5 text-success" />
              <SoundWave isActive={isListening} />
              <span className="text-sm text-success font-medium">Listening...</span>
            </div>
          </Card>
        </div>
      )}

      {/* Processing Indicator */}
      {isProcessing && (
        <div className="flex justify-center">
          <Card className="p-3 bg-primary/5 border-primary/20">
            <div className="flex items-center space-x-2">
              <div className="animate-spin rounded-full h-4 w-4 border-2 border-primary border-t-transparent" />
              <span className="text-sm text-primary font-medium">Processing speech...</span>
            </div>
          </Card>
        </div>
      )}

      {/* Live Transcription */}
      {transcript && (
        <Card className="p-6 bg-gradient-card border-primary/20">
          <div className="flex items-start space-x-3">
            <Volume2 className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
            <div className="flex-1">
              <h3 className="text-lg font-semibold mb-3 text-foreground">Live Transcription:</h3>
              <p className="text-muted-foreground leading-relaxed">{transcript}</p>
            </div>
          </div>
        </Card>
      )}

      {/* Error Display */}
      {lastError && (
        <Card className="p-4 border-destructive/20 bg-destructive/5">
          <div className="flex items-center space-x-2">
            <AlertCircle className="h-5 w-5 text-destructive flex-shrink-0" />
            <p className="text-sm text-destructive">{lastError}</p>
          </div>
        </Card>
      )}

      {/* Instructions */}
      <div className="text-center text-sm text-muted-foreground">
        <p>🎙️ Currently optimized for English. Multilingual support coming soon!</p>
        <p className="mt-1">Ask about crop diseases, market prices, or farming advice.</p>
      </div>
    </div>
  );
};

export default VoiceInput;