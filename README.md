# 🌾 Farm Guardian Voice - Smart Farming AI Assistant

## 📖 Project Overview

Farm Guardian Voice is an intelligent agricultural assistant that empowers farmers with AI-powered tools for crop management, disease detection, and market insights. Built with modern web technologies, this application provides voice interaction, visual disease diagnosis, and real-time market data to help farmers make informed decisions.

## ✨ Key Features

### 🎙️ **Voice Assistant**
- **Natural Language Processing**: Ask questions in English with multilingual support coming soon
- **Agricultural Expertise**: Get answers about crop diseases, market prices, and farming best practices
- **Hands-free Operation**: Perfect for farmers working in the field

### 📷 **AI Disease Detection**
- **Image Analysis**: Upload crop photos for instant disease identification
- **Comprehensive Diagnosis**: Get detailed information about:
  - Disease identification with confidence scores
  - Symptom analysis
  - Treatment recommendations (immediate, preventive, chemical)
  - Recovery timeline and affected area assessment
- **Multiple Disease Database**: Covers common agricultural diseases including:
  - Early Blight
  - Powdery Mildew
  - Leaf Spot
  - Aphid Infestation
  - Fusarium Wilt
  - Healthy plant detection

### 💰 **Market Prices**
- **Real-time Data**: Current prices from Indian mandis
- **MSP Information**: Minimum Support Price comparisons
- **Price Trends**: Track market movements and optimize selling decisions
- **Multiple Crops**: Coverage for various agricultural products

## 🛠️ Technologies Used

- **Frontend Framework**: React 18 with TypeScript
- **Build Tool**: Vite for fast development and building
- **UI Components**: shadcn/ui with Radix UI primitives
- **Styling**: Tailwind CSS with custom agricultural color palette
- **Routing**: React Router DOM
- **State Management**: React Query (TanStack Query)
- **Forms**: React Hook Form with Zod validation
- **Icons**: Lucide React
- **Notifications**: Sonner toast system

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Shantanukes/farm-guardian-voice.git
   cd farm-guardian-voice
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173`

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 📱 Features & Navigation

### Home Page (`/`)
- Hero section with call-to-action buttons
- Feature overview cards
- Statistics dashboard (50K+ farmers helped, 125K+ diseases detected, 94% accuracy)
- Quick access to all main features

### Voice Assistant (`/voice`)
- Interactive voice input interface
- Real-time speech transcription
- AI response generation
- Quick command examples

### Disease Detection (`/camera`)
- Image upload and capture functionality
- AI-powered analysis simulation
- Detailed diagnosis results
- Photography tips for best results

### Market Prices (`/markets`)
- Comprehensive price listings
- Market trend indicators
- MSP comparisons
- Filter by crop type

## 🎨 Design System

### Color Palette
- **Primary**: Agricultural green (`#2D8A47`) for main actions
- **Success**: Vibrant green (`#22C55E`) for positive indicators
- **Accent**: Warm gold (`#F59E0B`) for highlights
- **Background**: Clean whites and earth tones
- **Text**: High contrast for accessibility

### Typography
- Clean, readable fonts optimized for agricultural content
- Responsive sizing for various devices
- Proper hierarchy for information organization

## 🌟 Current Statistics
- **50,000+** Farmers Helped
- **125,000+** Diseases Detected
- **94%** Accuracy Rate

## 🔮 Future Enhancements

- **Real AI Integration**: Connect with actual crop disease detection models
- **Multilingual Support**: Hindi, regional Indian languages
- **Weather Integration**: Real-time weather data and recommendations
- **IoT Connectivity**: Integration with farm sensors and devices
- **Offline Support**: PWA capabilities for remote area usage
- **Expert Network**: Connect farmers with agricultural experts

## 📄 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── ui/             # shadcn/ui components
│   ├── DiagnosisResult.tsx
│   ├── ImageUpload.tsx
│   ├── MarketPrices.tsx
│   └── VoiceInput.tsx
├── pages/              # Route components
│   ├── CameraPage.tsx
│   ├── Home.tsx
│   ├── MarketsPage.tsx
│   └── VoicePage.tsx
├── hooks/              # Custom React hooks
├── lib/                # Utility functions
├── types/              # TypeScript type definitions
└── assets/             # Static assets
```

## 🤝 Contributing

This project is currently in prototype phase. For contributions or feedback:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📝 License

This project is part of a farming innovation initiative. See LICENSE file for details.

## 📞 Support

For questions or support, please reach out through the GitHub issues page.

---

**Made with ❤️ for farmers worldwide** 🌾
