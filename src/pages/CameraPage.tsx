import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import ImageUpload from '@/components/ImageUpload';
import DiagnosisResult from '@/components/DiagnosisResult';
import { ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useToast } from '@/hooks/use-toast';

// Mock diagnosis database - simulating different crop diseases
const mockDiagnosisDatabase = [
  {
    disease: "Early Blight",
    confidence: 87,
    severity: 'medium' as const,
    description: "Early blight is a common fungal disease that affects tomato and potato plants. It typically appears as dark, circular spots with concentric rings on older leaves.",
    symptoms: [
      "Dark brown to black circular spots on leaves",
      "Concentric rings (target-like pattern) in spots",
      "Yellow halo around spots",
      "Leaves turning yellow and dropping",
      "Stem lesions near soil line"
    ],
    treatment: {
      immediate: [
        "Remove and destroy affected leaves immediately",
        "Improve air circulation around plants",
        "Apply copper-based fungicide spray",
        "Avoid overhead watering"
      ],
      preventive: [
        "Plant resistant varieties when available",
        "Rotate crops annually",
        "Mulch around plants to reduce soil splash",
        "Water at soil level, not on leaves",
        "Maintain proper plant spacing"
      ],
      chemicals: [
        {
          name: "Copper Sulfate",
          dosage: "2-3 grams per liter of water",
          when: "Early morning or evening, every 7-10 days"
        },
        {
          name: "Mancozeb",
          dosage: "2.5 grams per liter of water",
          when: "Spray every 10-14 days during humid conditions"
        }
      ]
    },
    affectedArea: 25,
    timeToRecover: "2-3 weeks with proper treatment"
  },
  {
    disease: "Powdery Mildew",
    confidence: 92,
    severity: 'low' as const,
    description: "Powdery mildew appears as white, powdery fungal growth on leaf surfaces. It's common in warm, humid conditions and affects many crops including cucumbers, tomatoes, and grapes.",
    symptoms: [
      "White powdery coating on leaves and stems",
      "Yellowing of infected leaves",
      "Stunted plant growth",
      "Reduced fruit quality",
      "Leaves curling and dropping prematurely"
    ],
    treatment: {
      immediate: [
        "Apply fungicidal spray immediately",
        "Remove severely affected leaves",
        "Increase air circulation around plants",
        "Avoid watering leaves directly"
      ],
      preventive: [
        "Plant resistant varieties",
        "Ensure proper spacing between plants",
        "Avoid overhead irrigation",
        "Apply preventive fungicide sprays",
        "Remove plant debris regularly"
      ],
      chemicals: [
        {
          name: "Sulfur-based fungicide",
          dosage: "3-4 grams per liter of water",
          when: "Apply weekly in early morning or evening"
        },
        {
          name: "Potassium Bicarbonate",
          dosage: "5 grams per liter of water",
          when: "Spray every 5-7 days as needed"
        }
      ]
    },
    affectedArea: 15,
    timeToRecover: "1-2 weeks with proper treatment"
  },
  {
    disease: "Leaf Spot",
    confidence: 78,
    severity: 'medium' as const,
    description: "Leaf spot diseases cause small, round to irregular spots on leaves. These can be caused by various bacteria or fungi and affect many crops including beans, tomatoes, and peppers.",
    symptoms: [
      "Small brown or black spots on leaves",
      "Spots may have yellow halos",
      "Spots can merge to form larger lesions",
      "Premature leaf drop",
      "Reduced photosynthesis"
    ],
    treatment: {
      immediate: [
        "Remove and destroy infected leaves",
        "Apply copper-based bactericide",
        "Improve drainage around plants",
        "Avoid working with wet plants"
      ],
      preventive: [
        "Use pathogen-free seeds",
        "Rotate crops annually",
        "Avoid overhead watering",
        "Maintain good garden hygiene",
        "Apply preventive copper sprays"
      ],
      chemicals: [
        {
          name: "Copper Hydroxide",
          dosage: "2 grams per liter of water",
          when: "Apply every 10-14 days preventively"
        },
        {
          name: "Streptomycin",
          dosage: "1 gram per liter of water",
          when: "Use only during active infection"
        }
      ]
    },
    affectedArea: 35,
    timeToRecover: "3-4 weeks with proper treatment"
  },
  {
    disease: "Aphid Infestation",
    confidence: 95,
    severity: 'high' as const,
    description: "Aphids are small, soft-bodied insects that feed on plant sap. They can quickly multiply and cause significant damage to crops while also transmitting viral diseases.",
    symptoms: [
      "Clusters of small green, black, or white insects",
      "Curled or distorted leaves",
      "Sticky honeydew on leaves",
      "Yellowing of leaves",
      "Stunted plant growth"
    ],
    treatment: {
      immediate: [
        "Spray with insecticidal soap",
        "Use strong water spray to dislodge aphids",
        "Apply neem oil treatment",
        "Introduce beneficial insects like ladybugs"
      ],
      preventive: [
        "Plant companion crops like marigolds",
        "Regular monitoring and early detection",
        "Maintain proper plant nutrition",
        "Remove weeds that harbor aphids",
        "Use reflective mulches"
      ],
      chemicals: [
        {
          name: "Imidacloprid",
          dosage: "0.5ml per liter of water",
          when: "Apply in evening, avoid blooming period"
        },
        {
          name: "Neem Oil",
          dosage: "5ml per liter of water",
          when: "Spray every 7-10 days as needed"
        }
      ]
    },
    affectedArea: 40,
    timeToRecover: "1-2 weeks with immediate action"
  },
  {
    disease: "Fusarium Wilt",
    confidence: 84,
    severity: 'high' as const,
    description: "Fusarium wilt is a soil-borne fungal disease that affects the vascular system of plants, causing wilting and eventual death. It commonly affects tomatoes, peppers, and other vegetables.",
    symptoms: [
      "Wilting of lower leaves first",
      "Yellowing progressing upward",
      "Brown discoloration in stem when cut",
      "Stunted growth",
      "Plant death in severe cases"
    ],
    treatment: {
      immediate: [
        "Remove and destroy infected plants",
        "Improve soil drainage",
        "Apply beneficial microorganisms",
        "Avoid overwatering"
      ],
      preventive: [
        "Use resistant varieties",
        "Solarize soil before planting",
        "Practice crop rotation",
        "Maintain proper soil pH",
        "Use clean planting materials"
      ],
      chemicals: [
        {
          name: "Carbendazim",
          dosage: "1 gram per liter of water",
          when: "Soil drench every 15 days"
        },
        {
          name: "Trichoderma",
          dosage: "5 grams per liter of water",
          when: "Apply as soil treatment monthly"
        }
      ]
    },
    affectedArea: 60,
    timeToRecover: "4-6 weeks if caught early"
  },
  {
    disease: "Healthy Plant",
    confidence: 96,
    severity: 'low' as const,
    description: "Great news! Your plant appears to be healthy with no visible signs of disease or pest damage. Continue with good care practices to maintain plant health.",
    symptoms: [
      "Vibrant green foliage",
      "No spots or discoloration",
      "Normal growth pattern",
      "No visible pests",
      "Strong stem structure"
    ],
    treatment: {
      immediate: [
        "Continue current care routine",
        "Monitor regularly for any changes",
        "Maintain consistent watering",
        "Ensure adequate nutrition"
      ],
      preventive: [
        "Regular monitoring for early detection",
        "Proper spacing for air circulation",
        "Balanced fertilization program",
        "Integrated pest management",
        "Soil health maintenance"
      ],
      chemicals: [
        {
          name: "Balanced NPK Fertilizer",
          dosage: "Follow package instructions",
          when: "Apply according to crop requirements"
        },
        {
          name: "Micronutrient Spray",
          dosage: "2-3ml per liter of water",
          when: "Monthly foliar application"
        }
      ]
    },
    affectedArea: 0,
    timeToRecover: "Plant is healthy - maintain current practices"
  }
];

// Function to get random diagnosis (simulating AI analysis)
const getRandomDiagnosis = () => {
  const randomIndex = Math.floor(Math.random() * mockDiagnosisDatabase.length);
  const diagnosis = mockDiagnosisDatabase[randomIndex];
  
  // Add some randomness to confidence score (±5%)
  const confidenceVariation = Math.floor(Math.random() * 11) - 5; // -5 to +5
  const adjustedConfidence = Math.max(75, Math.min(99, diagnosis.confidence + confidenceVariation));
  
  return {
    ...diagnosis,
    confidence: adjustedConfidence
  };
};

const CameraPage: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [showDiagnosis, setShowDiagnosis] = useState(false);
  const [currentDiagnosis, setCurrentDiagnosis] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleImageSelect = (file: File) => {
    setSelectedImage(file);
    const reader = new FileReader();
    reader.onload = (e) => {
      setImagePreview(e.target?.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleAnalyze = async (file: File) => {
    setIsAnalyzing(true);
    
    // Show analyzing toast
    toast({
      title: "AI Analysis Started",
      description: "Analyzing your crop image for diseases...",
      variant: "default",
    });

    // Simulate AI analysis with progress
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    // Get random diagnosis from database
    const diagnosis = getRandomDiagnosis();
    setCurrentDiagnosis(diagnosis);
    setShowDiagnosis(true);
    setIsAnalyzing(false);
    
    toast({
      title: "Analysis Complete",
      description: `${diagnosis.disease} identified with ${diagnosis.confidence}% confidence`,
      variant: "default",
    });
  };

  const handleFeedback = (helpful: boolean) => {
    toast({
      title: "Thank you!",
      description: helpful ? "Your feedback helps us improve" : "We'll work on improving our accuracy",
      variant: "default",
    });
  };

  const handleNewAnalysis = () => {
    setShowDiagnosis(false);
    setCurrentDiagnosis(null);
    setSelectedImage(null);
    setImagePreview(null);
    setIsAnalyzing(false);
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
            <h1 className="text-3xl font-bold text-foreground">Disease Detection</h1>
            <p className="text-muted-foreground">Upload or capture images of your crops for AI analysis</p>
          </div>
        </div>

        {isAnalyzing ? (
          <div className="text-center space-y-6">
            <Card className="p-8 bg-gradient-to-br from-primary/5 to-success/5 border-primary/20">
              <div className="flex flex-col items-center space-y-6">
                <div className="relative">
                  <div className="w-20 h-20 border-4 border-primary/20 border-t-primary rounded-full animate-spin"></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-12 h-12 bg-primary/10 rounded-full"></div>
                  </div>
                </div>
                
                <div className="space-y-3 text-center">
                  <h3 className="text-xl font-semibold text-primary">AI Analysis in Progress</h3>
                  <p className="text-muted-foreground">
                    Our advanced AI is analyzing your crop image for diseases and health conditions...
                  </p>
                  
                  <div className="flex items-center justify-center space-x-2 text-sm text-primary">
                    <div className="w-2 h-2 bg-primary rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                    <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                  </div>
                </div>

                {imagePreview && (
                  <div className="mt-4">
                    <img 
                      src={imagePreview} 
                      alt="Analyzing..." 
                      className="w-32 h-32 object-cover rounded-lg border-2 border-primary/20"
                    />
                  </div>
                )}
              </div>
            </Card>
          </div>
        ) : !showDiagnosis ? (
          <div className="space-y-6">
            <Card className="p-6">
              <ImageUpload
                onImageSelect={handleImageSelect}
                onAnalyze={handleAnalyze}
              />
            </Card>

            <Card className="p-6">
              <h3 className="font-semibold mb-4">Photography Tips for Best Results</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <h4 className="font-medium">✅ Do:</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Take photos in natural daylight</li>
                    <li>• Focus on the affected leaf/area</li>
                    <li>• Keep the camera steady</li>
                    <li>• Fill the frame with the leaf</li>
                  </ul>
                </div>
                <div className="space-y-2">
                  <h4 className="font-medium">❌ Avoid:</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Blurry or dark images</li>
                    <li>• Too much background</li>
                    <li>• Extreme close-ups</li>
                    <li>• Multiple diseases in one photo</li>
                  </ul>
                </div>
              </div>
            </Card>
          </div>
        ) : (
          currentDiagnosis && (
            <div className="space-y-6">
              <DiagnosisResult
                diagnosis={currentDiagnosis}
                imageUrl={imagePreview}
                onFeedback={handleFeedback}
              />
              <div className="text-center">
                <Button 
                  onClick={handleNewAnalysis}
                  variant="outline" 
                  size="lg"
                  className="mx-auto"
                >
                  📷 Analyze New Image
                </Button>
              </div>
            </div>
          )
        )}

        {!showDiagnosis && (
          <div className="text-center mt-8">
            <div className="flex gap-4 justify-center">
              <Button 
                onClick={() => navigate('/voice')} 
                variant="voice" 
                size="lg"
              >
                🎙️ Switch to Voice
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
        )}
      </div>
    </div>
  );
};

export default CameraPage;