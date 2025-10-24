# Roomsyy Design Guidelines

## Design Approach
**Dark Modern Social Chat App** - Drawing inspiration from Telegram's functionality with Discord's community vibes and Snapchat's playful anonymity. The design emphasizes safety, anonymity, and vibrant social interaction through a distinctive purple-aqua gradient system.

## Color System
- **Primary:** Electric Purple `#7B61FF`
- **Accent:** Aqua Blue `#00C4FF`
- **Background:** Charcoal Black `#121212`
- **Self Chat Bubbles:** Gradient from Purple to Aqua `#7B61FF → #00C4FF`
- **Others' Chat Bubbles:** Dark Gray `#2C2C38`
- **Buttons:** Neon Blue Glow `#00FFFF`
- **Text Primary:** White/Light gray for readability
- **Text Secondary:** Muted gray for metadata

## Typography
- **Headers:** Poppins (bold, medium weights)
- **Body Text:** Inter (regular, medium weights)
- **Font Sizes:**
  - Page titles: 2xl to 3xl
  - Section headers: xl to 2xl
  - Body text: base to lg
  - Metadata/timestamps: sm to xs

## Layout System
**Spacing Units:** Tailwind units of 2, 4, 6, 8, 12, 16 for consistent rhythm
- Mobile-first responsive design
- Single column layouts for mobile
- Max-width containers: `max-w-7xl` for wide sections, `max-w-4xl` for chat/content areas
- Generous padding: `p-4` to `p-8` on mobile, `p-8` to `p-16` on desktop

## Core UI Elements

### Chat Bubbles
- **Rounded corners:** `rounded-2xl` or `rounded-3xl` for soft, friendly feel
- **Self messages:** Gradient background (purple to aqua), align right
- **Others' messages:** Solid dark gray, align left
- **Message spacing:** `gap-3` to `gap-4` between messages
- **Padding:** `p-3` to `p-4` inside bubbles
- **Max width:** `max-w-xs` to `max-w-md` on desktop to prevent stretching

### Buttons
- **Primary Action Buttons:** Neon blue glow effect with rounded edges (`rounded-full`)
- **Floating Action Button (FAB):** Fixed bottom-right position with gradient background
- **Secondary Buttons:** Outlined style with purple/aqua borders
- **Padding:** `px-6 py-3` for standard buttons, `p-4` for icon buttons

### Input Fields
- **Background:** Dark gray `#2C2C38` with subtle border
- **Rounded:** `rounded-xl` to `rounded-2xl`
- **Padding:** `p-3` to `p-4`
- **Focus state:** Neon blue or purple glow/border

### Cards (Rooms, Profiles)
- **Background:** Dark gray with subtle gradient overlay
- **Rounded:** `rounded-2xl`
- **Shadow:** Subtle glow effect using box-shadow
- **Padding:** `p-4` to `p-6`
- **Spacing:** `gap-4` between card elements

## Screen-Specific Layouts

### Home Screen
- **Top Section:** Gradient background (purple to aqua diagonal)
- **"Your Rooms" Carousel:** Horizontal scrolling cards with snap-scroll
- **Trending Rooms:** Grid layout (1 column mobile, 2-3 columns desktop)
- **Create Room FAB:** Bottom-right floating button with gradient + glow

### Chat Room Screen
- **Header:** Fixed top with room name, participant count, and menu
- **Messages Area:** Scrollable flex column, reverse order (newest at bottom)
- **Input Bar:** Fixed bottom with media attachment icons, text input, send button
- **Media Preview:** Inline cards with rounded corners and play/download controls

### Create/Join Room
- **Form Layout:** Centered card with max-width
- **Input Groups:** Stacked with labels, using dark input backgrounds
- **Tag Selection:** Pill-style toggles with gradient when active
- **Gender Filter:** Radio buttons styled as large rounded cards

### Profile Page
- **Avatar:** Large circular avatar at top center
- **Stats Bar:** XP, Level, Badges in horizontal layout
- **Bio Section:** Card with editable text area
- **Settings:** List of options with icons and chevrons

## Media Components

### Image/Video Preview
- **Container:** Rounded corners `rounded-xl`, max-height constraints
- **Overlay Controls:** Play button centered for videos, download icon top-right
- **Loading State:** Shimmer effect or skeleton loader

### Voice Note Player
- **Waveform:** Animated visualization using gradient colors
- **Controls:** Play/pause button, progress bar, duration display
- **Styling:** Horizontal layout, rounded container with dark background

### File Upload Cards
- **Icon:** Large file type icon (PDF, DOC, etc.)
- **Filename:** Truncated with ellipsis if too long
- **Size:** Small gray text below filename
- **Download Button:** Outlined button style

## Navigation

### Bottom Tab Bar (Mobile)
- **Items:** Home, Trending, Create, Profile
- **Active State:** Icon and label in gradient color
- **Inactive State:** Gray icons
- **Background:** Dark with subtle blur effect

### Top Navigation
- **Back Button:** Left-aligned with arrow icon
- **Title:** Centered or left-aligned
- **Action Icons:** Right-aligned (search, menu, settings)

## Animations & Interactions
- **Slide Transitions:** Smooth page transitions with slight fade
- **Confetti on Level-Up:** Particle animation with purple and aqua colors
- **Glow Effects:** Pulsing glow on new message notification
- **Typing Indicator:** Animated dots in sender's bubble style
- **Button Hover:** Slight scale up (1.05) with brightness increase
- **Media Load:** Fade-in animation when content loads

## Safety & Moderation UI
- **Report Button:** Subtle icon in message options menu
- **Block Confirmation:** Modal overlay with dark background
- **Flagged Content:** Blurred with "View" button overlay
- **Blur Mode Toggle:** Switch in settings with icon indicator

## Badges & Gamification
- **Level Badge:** Circular badge with gradient border next to username
- **Achievement Badges:** Small icons displayed in profile grid
- **Leaderboard:** List view with rank number, avatar, nickname, and XP count

## Images
No hero images required. The app uses gradient backgrounds and user-generated media as primary visuals. Avatar images are user-selected cartoons/emojis (small, circular). Room thumbnails may show recent media or icon representations.

## Accessibility
- Maintain WCAG AA contrast ratios for text on dark backgrounds
- Clear focus states with visible outlines
- Touch targets minimum 44x44px for mobile
- Screen reader labels for icon-only buttons
- Keyboard navigation support for all interactive elements