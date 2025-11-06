# PocketList 📱

A modern, feature-rich mobile task management and shopping list application built with React Native and Expo.

## 🌟 Features

### Task Management
- ✅ Create, complete, and delete tasks
- 🎯 Priority levels (High, Medium, Low) with color coding
- 📅 Due date assignment for tasks
- 🔍 Filter tasks by status (All, Pending, Completed)
- 📊 Real-time task completion tracking
- ⏰ Timestamps for task creation

### Shopping List
- 🛒 Add and remove shopping items
- ✓ Check off purchased items
- 📈 Track shopping progress (items bought vs. total)
- 🗑️ Easy item deletion

### Dashboard
- 📊 Visual overview of all tasks and shopping items
- 📈 Progress bar showing task completion rate
- 🎯 Quick stats: completed tasks, pending tasks, shopping items
- 🚀 Quick access cards for navigation

### Customization
- 🎨 Multiple theme colors (Green, Blue, Purple, Orange, Pink)
- 🌓 Automatic dark/light mode support
- 💾 Persistent data using React Context

### Data Management
- 🧹 Clear completed tasks
- 🗑️ Clear shopping list
- 🔄 Reset all data
- 📊 Usage statistics and insights

## 🛠️ Tech Stack

- **Framework**: React Native 0.81.5
- **Platform**: Expo ~54.0
- **Navigation**: Expo Router + React Navigation
- **Language**: JavaScript (JSX)
- **State Management**: React Context API
- **UI Components**: React Native core components + Expo Vector Icons
- **Date Handling**: @react-native-community/datetimepicker

## 📋 Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Expo CLI
- iOS Simulator (for macOS) or Android Emulator

## 🚀 Getting Started

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd PocketList
```

2. Install dependencies:
```bash
npm install
```

### Running the App

Start the development server:
```bash
npm start
```

Run on specific platforms:
```bash
# iOS
npm run ios

# Android
npm run android

# Web
npm run web
```

### Development Options

Once the development server starts, you can open the app in:
- [Expo Go](https://expo.dev/go) app on your physical device
- iOS Simulator (macOS only)
- Android Emulator
- Web browser

## 📁 Project Structure

```
PocketList/
├── app/                      # Main application screens
│   ├── (tabs)/              # Tab navigation screens
│   │   ├── index.jsx        # Dashboard/Home screen
│   │   ├── todo.jsx         # Task management screen
│   │   ├── shopping.jsx     # Shopping list screen
│   │   └── settings.jsx     # Settings and customization
│   └── _layout.jsx          # Root layout configuration
├── components/              # Reusable UI components
├── context/                 # React Context providers
│   └── DataContext.jsx      # Global state management
├── constants/               # App constants and configurations
├── hooks/                   # Custom React hooks
├── assets/                  # Images, icons, and static files
└── app.json                # Expo configuration
```

## 🎨 Key Components

### DataContext
Global state management for:
- Tasks list with completion status
- Shopping list items
- Theme color preferences

### Home Screen
- Overview dashboard with statistics
- Progress visualization
- Quick access to main features

### Todo Screen
- Task creation with priority and date
- Task filtering and sorting
- Interactive task cards
- Modal-based task input

### Shopping Screen
- Simple item addition
- Check/uncheck functionality
- Item deletion
- Empty state handling

### Settings Screen
- Theme color selection
- Data management tools
- Usage statistics
- App information

## 🔧 Available Scripts

```bash
# Start development server
npm start

# Run on iOS simulator
npm run ios

# Run on Android emulator
npm run android

# Run on web browser
npm run web

# Run linter
npm run lint

# Reset project to blank state
npm run reset-project
```

## 📱 Supported Platforms

- ✅ iOS (iPhone and iPad)
- ✅ Android
- ✅ Web (limited functionality)

## 🎯 Features Breakdown

### Priority System
- **High**: Red color (#ff6b6b) - Urgent tasks
- **Medium**: Yellow color (#ffd93d) - Normal tasks
- **Low**: Green color (#6bcf7f) - Low priority tasks

### Task Sorting
Tasks are automatically sorted by:
1. Due date (closest date first)
2. Priority (High → Medium → Low)

### Theme Colors
- **Green** (#6bcf7f) - Default, nature-inspired
- **Blue** (#4a9eff) - Calm and professional
- **Purple** (#a855f7) - Creative and vibrant
- **Orange** (#ff6b35) - Energetic and warm
- **Pink** (#ec4899) - Playful and modern

## 🔐 Data Persistence

The app uses React Context for state management. Data is stored in-memory and will reset when the app is closed. For production use, consider implementing:
- AsyncStorage for local persistence
- Cloud storage integration
- SQLite database

## 🤝 Contributing

This is an academic project for ISTEC - Computação Móvel course.

## 📄 License

This project is part of ISTEC's Mobile Computing curriculum.

## 👨‍💻 Developer

Created for ISTEC - Computação Móvel (CM) course

## 🐛 Known Issues

- Data doesn't persist between app restarts (in-memory storage only)
- Web version has limited functionality
- Date picker styling may vary across platforms

## 🚧 Future Enhancements

- [ ] AsyncStorage integration for data persistence
- [ ] Push notifications for task reminders
- [ ] Task categories and tags
- [ ] Recurring tasks support
- [ ] Export/import data functionality
- [ ] Dark/light theme toggle
- [ ] Multi-language support
- [ ] Task sharing functionality

## 📞 Support

For questions or issues related to this academic project, please contact the course instructor or teaching staff.

---

**PocketList** © 2025 - Made with ❤️ for Computação Móvel
