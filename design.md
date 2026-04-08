# Unicorn Orb Agent - Design Plan

## Overview
A delightful AI agent app featuring a cute anime-style unicorn orb with infinite animations, voice mode, and no limits on agent capabilities.

## Screen List
1. **Home Screen** - Main agent interface with animated unicorn orb
2. **Voice Mode Screen** - Voice input/output interface
3. **Settings Screen** - App configuration and preferences

## Primary Content and Functionality

### Home Screen
- **Animated Unicorn Orb**: Center-stage, cute anime-style orb with continuous micro-animations (floating, rotating, pulsing, sparkling)
- **Text Input Area**: Bottom input field for user prompts
- **Chat History**: Scrollable message thread above the orb
- **Voice Button**: Quick access to voice mode
- **Agent Response**: Real-time text display from AI agent

### Voice Mode Screen
- **Large Animated Orb**: Bigger, more prominent with sound wave animations during listening/speaking
- **Waveform Visualization**: Audio input visualization
- **Transcript Display**: Real-time speech-to-text
- **Agent Voice Output**: Cute voice responses with lip-sync animation on orb
- **Back Button**: Return to home

### Settings Screen
- **Voice Selection**: Choose from cute voice options
- **Animation Speed**: Adjust orb animation intensity
- **Theme**: Light/dark mode toggle
- **About**: App information

## Key User Flows

### Text Chat Flow
1. User sees home screen with animated orb
2. User types message in input field
3. User taps send
4. Message appears in chat history
5. Orb performs "thinking" animation
6. Agent response appears in chat
7. Orb performs "happy" animation

### Voice Mode Flow
1. User taps voice button
2. Navigate to voice screen
3. Orb shows listening animation with waveform
4. User speaks prompt
5. Speech-to-text displays transcript
6. Orb performs thinking animation
7. Agent responds with voice
8. Orb performs speaking animation with lip-sync

## Color Choices
- **Primary**: Vibrant Purple (#8B5CF6) - magical, mystical
- **Secondary**: Soft Pink (#EC4899) - cute, friendly
- **Accent**: Cyan (#06B6D4) - sparkle/magic effects
- **Background**: Soft Lavender (#F3E8FF) - light mode
- **Background Dark**: Deep Purple (#2D1B4E) - dark mode
- **Orb Gradient**: Purple to Pink gradient with cyan sparkles

## Animation Concepts
- **Idle Animation**: Gentle floating up/down with subtle rotation
- **Thinking Animation**: Faster rotation with pulsing glow
- **Happy Animation**: Bounce and sparkle burst
- **Listening Animation**: Waveform pulse synchronized with audio
- **Speaking Animation**: Lip-sync mouth movement with voice
- **Sparkle Effects**: Continuous twinkling around orb
- **Micro-interactions**: Button press feedback, message slide-in

## Technical Notes
- Voice mode uses Expo Audio + Speech-to-Text
- Animations powered by React Native Reanimated
- Agent powered by backend LLM
- Cute voice synthesis via text-to-speech
- No external API keys required (uses server's built-in LLM)
