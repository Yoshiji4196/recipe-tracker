# Macro Tracker

A modern web application for tracking macros across multiple profiles in the same day. Perfect for couples or families who want to manage their nutrition together.

## Features

- **Multi-Profile Support**: Track macros for multiple people (you and your wife) in one app
- **Daily Tracking**: Switch between different dates to track historical data
- **Visual Progress**: See your macro progress with beautiful progress bars
- **Easy Meal Management**: Add, edit, and delete meals with detailed macro breakdowns
- **Smart Calculations**: Automatic calorie calculation from macros (4-4-9 rule)
- **Local Storage**: All data is saved locally in your browser
- **Responsive Design**: Works great on desktop, tablet, and mobile

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. Clone or download this project
2. Navigate to the project directory
3. Install dependencies:

```bash
npm install
```

4. Start the development server:

```bash
npm start
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## How to Use

### Setting Up Profiles

1. Click "Create Your First Profile" on the welcome screen
2. Enter your name and set your daily macro targets:
   - **Calories**: Your daily calorie goal
   - **Protein**: Target protein in grams
   - **Carbs**: Target carbohydrates in grams  
   - **Fat**: Target fat in grams

3. Add additional profiles for your wife or family members

### Adding Meals

1. Select a profile from the profile selector
2. Choose the date you want to track
3. Click "Add Meal" 
4. Fill in the meal details:
   - Meal name
   - Meal type (breakfast, lunch, dinner, snack)
   - Macro values (protein, carbs, fat, calories)

### Tracking Progress

- View your daily progress in the sidebar
- See visual progress bars for each macro
- Track remaining calories and macros needed
- Switch between profiles to manage everyone's data

## Macro Guidelines

The app includes helpful tips for setting up your macro targets:

- **Protein**: 0.8-1.2g per pound of body weight
- **Fat**: 20-35% of total calories
- **Carbs**: Remaining calories after protein and fat

## Data Storage

All data is stored locally in your browser's localStorage. This means:
- Your data stays private and on your device
- No account creation required
- Data persists between browser sessions
- No internet connection needed after initial setup

## Technology Stack

- **React 18** with TypeScript
- **Tailwind CSS** for styling
- **Lucide React** for icons
- **date-fns** for date handling
- **Local Storage** for data persistence

## Development

### Available Scripts

- `npm start` - Runs the app in development mode
- `npm run build` - Builds the app for production
- `npm test` - Launches the test runner
- `npm run eject` - Ejects from Create React App (not recommended)

### Project Structure

```
src/
├── components/          # React components
│   ├── ProfileSelector.tsx
│   ├── MacroProgress.tsx
│   ├── MealList.tsx
│   ├── MealForm.tsx
│   └── ProfileForm.tsx
├── utils/              # Utility functions
│   ├── storage.ts      # Local storage management
│   └── calculations.ts # Macro calculations
├── types.ts            # TypeScript type definitions
├── App.tsx             # Main application component
└── index.tsx           # Application entry point
```

## Contributing

Feel free to submit issues and enhancement requests!

## License

This project is open source and available under the [MIT License](LICENSE).
