# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2025-01-27

### 🎉 Major Release - Component Architecture Overhaul

This is a major release with significant architectural improvements and new features.

### ✨ Added
- **🎛️ Playback Speed Control** - Adjustable playback speed from 0.25x to 2x
- **📱 Enhanced Mobile Experience** - Optimized compact layout for mobile devices
- **🏗️ Modular Component Architecture** - Split into reusable sub-components:
  - `ProgressBar` - Interactive progress bar with slider option
  - `PlayerControls` - Play/pause and navigation controls
  - `TrackInfo` - Album art, title, subtitle, and status display
  - `VolumeControl` - Volume slider with mute functionality
  - `SpeedControl` - Playback speed selector dropdown
- **🎨 Improved Visual Design** - Enhanced glass morphism effects and animations
- **⚡ Better Performance** - Optimized event handling and component splitting
- **📊 Status Indicators** - Real-time playback status and speed display
- **🔧 Better Props API** - More consistent and intuitive prop naming

### 🚀 Enhanced
- **📱 Mobile Responsiveness** - Significantly improved mobile layout and touch interactions
- **🎯 Button Sizing** - Optimized control button sizes for different screen sizes
- **✨ Animations** - Smoother transitions and hover effects
- **🎨 Styling** - More cohesive design system with better spacing and typography
- **🔊 Volume Control** - Enhanced volume slider with better visual feedback
- **🖼️ Album Art** - Improved placeholder and loading states

### 🔧 Technical Improvements
- **📦 Component Exports** - Individual components can now be imported separately
- **🏷️ TypeScript** - Better type definitions for all components
- **🧹 Code Organization** - Cleaner separation of concerns
- **📝 Documentation** - Comprehensive README with examples and API reference
- **⚙️ Build Process** - Optimized build with proper TypeScript declarations

### 🔄 Changed
- **⚠️ BREAKING** - Component API has been streamlined (some props may have changed)
- **⚠️ BREAKING** - Internal structure completely refactored (custom styles may need updates)
- **📦 Bundle Size** - Slightly larger due to new features but better tree-shaking support

### 🐛 Fixed
- Volume control reactivity issues
- Mobile layout overflow problems
- Progress bar click accuracy
- Audio state synchronization

### 🎯 Migration Guide
For users upgrading from 0.x versions:

1. **Basic Usage**: No changes required for basic implementation
2. **Custom Styles**: May need adjustment due to new component structure
3. **Advanced Usage**: Individual components can now be imported for custom layouts
4. **Props**: All existing props are maintained with better defaults

### 📚 New Features Demo
```vue
<!-- Enhanced player with speed control -->
<Soundiocan
  :file="audioFile"
  :show-speed-control="true"
  :slider="true"
  title="My Track"
  subtitle="Artist Name"
  color="primary"
/>

<!-- Import individual components -->
import { 
  Soundiocan, 
  ProgressBar, 
  PlayerControls, 
  TrackInfo, 
  VolumeControl, 
  SpeedControl 
} from 'soundiocan'
```

---

## [0.3.0] - Previous Release
- Basic audio player functionality
- Vuetify integration
- Responsive design foundation

[1.0.0]: https://github.com/yourorg/soundiocan/compare/v0.3.0...v1.0.0
