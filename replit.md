# Roomsyy - Progressive Web App

## Overview
Roomsyy is an 18+ semi-anonymous social chat application built as a Progressive Web App. Users can create and join chat rooms, share media (images, videos, voice notes, files), earn XP and level up, and enjoy a safe, moderated environment with privacy at its core.

**Tagline:** "Join. Chat. Share. Stay chill, stay safe."

## Recent Changes
- **2024-10-24**: Initial project setup with Firebase integration
  - Created age verification and user onboarding flow
  - Built all core pages: home, create/join room, chat, profile, settings
  - Implemented dark theme with electric purple (#7B61FF) and aqua blue (#00C4FF) gradients
  - Created reusable components for media upload, voice recording, typing indicators, and animations
  - Set up Firebase configuration for Authentication, Firestore, and Storage

## Project Architecture

### Frontend Stack
- React 18 with TypeScript
- Wouter for routing
- TanStack Query for data fetching
- Tailwind CSS with custom Roomsyy design tokens
- Shadcn/ui component library
- Firebase SDK (Auth, Firestore, Storage)
- Canvas Confetti for level-up animations

### Backend
- Firebase Anonymous Authentication
- Firestore for real-time data
- Firebase Storage for media files
- Express.js server for development

### Design System
- **Primary Colors:**
  - Electric Purple: #7B61FF
  - Aqua Blue: #00C4FF
  - Charcoal Black: #121212 (background)
- **Fonts:**
  - Poppins for headers
  - Inter for body text
- **Theme:** Dark mode by default with gradient accents

## Key Features (MVP)

### ✅ Implemented
1. Age verification gate (18+ requirement)
2. Anonymous profile setup with nickname and avatar
3. Home page with trending rooms
4. Room creation with gender filters and tags
5. Room joining with 6-digit codes
6. Chat interface with gradient message bubbles
7. Profile page with XP/level system
8. Settings page with privacy controls

### 🚧 In Progress (Backend Integration)
- Firebase Authentication setup
- Firestore data structure
- Real-time message listeners
- Media upload to Firebase Storage
- XP calculation and awarding
- Content moderation system

### 📅 Planned (Future Phases)
- Advanced AI content moderation (Google Vision API, Perspective API)
- Secret Mode (random 1-on-1 chats)
- Room leaderboards
- Blur media mode for unknown users
- Push notifications
- Auto-cleanup for old media (15 days)

## Data Models

### User
- id, nickname, avatar, level, xp, bio
- strikes, banned, blockedUsers
- createdAt

### Room
- id, code (6 digits), name, creatorId
- gender (boys/girls/mixed)
- tags (array): random, crush, gaming, study, music, fun, friendship
- isPublic, participants, messageCount
- createdAt

### Message
- id, roomId, senderId, senderNickname, senderAvatar
- text, mediaType (text/image/video/voice/file)
- mediaUrl, mediaName, mediaSize
- flagged, createdAt

## User Flow
1. **Age Verification** → Accept 18+ requirement
2. **Profile Setup** → Choose nickname and avatar
3. **Home** → Browse trending rooms or create/join
4. **Create Room** → Set name, gender, tags, public/private
5. **Join Room** → Enter 6-digit code
6. **Chat** → Send messages, media, voice notes
7. **Earn XP** → Level up with badges at 10, 25, 50
8. **Profile** → View stats, badges, level progress
9. **Settings** → Privacy controls, blocked users, community guidelines

## Firebase Configuration
All Firebase credentials are stored as environment secrets:
- VITE_FIREBASE_API_KEY
- VITE_FIREBASE_AUTH_DOMAIN
- VITE_FIREBASE_PROJECT_ID
- VITE_FIREBASE_STORAGE_BUCKET
- VITE_FIREBASE_MESSAGING_SENDER_ID
- VITE_FIREBASE_APP_ID

## Development Commands
- `npm run dev` - Start development server (Vite + Express)
- Workflow: "Start application" runs the dev server automatically

## Safety & Moderation
- Strict 18+ enforcement with local storage persistence
- 3-strike system for violations
- Report and block user features
- Content moderation hooks ready for AI integration
- Community guidelines displayed in settings

## User Preferences
- Dark theme by default
- Mobile-first responsive design
- Smooth animations and transitions
- Gradient buttons and message bubbles
- Confetti celebration on level-up
