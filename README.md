# 🌍 Cascading Location Selector

A beautiful and intuitive React Native application built with Expo that allows users to select their location through cascading dropdowns for Country, State, and City.

## 📱 Demo

![App Demo](./assets/demo/cascading-dropdown.webm)

## ✨ Features

- 🌐 **Country Selection** - Browse and select from all countries worldwide
- 🗺️ **State/Province Selection** - Dynamically loads states based on selected country
- 🏙️ **City Selection** - Displays cities based on selected state
- 🔍 **Search Functionality** - Search through countries, states, and cities
- 🎨 **Beautiful UI** - Modern, clean interface with smooth animations
- ⚡ **Real-time Data** - Fetches location data from Country State City API
- 📱 **Responsive Design** - Works seamlessly on different screen sizes
- ♿ **Accessibility** - Disabled states for dependent dropdowns

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Expo CLI
- Android Studio (for Android) or Xcode (for iOS)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/GudwinNayak-9284/cascading-dropdown.git
   cd cascading-dropdown
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npx expo start
   ```

4. **Run on your device**
   - **Android**: Press `a` or run `npm run android`
   - **iOS**: Press `i` or run `npm run ios`
   - **Web**: Press `w` or run `npm run web`
   - **Expo Go**: Scan the QR code with Expo Go app

## 🏗️ Project Structure

```
cascading-location-selector/
├── app/
│   ├── screens/
│   │   ├── Country.tsx      # Main location selection screen
│   │   └── Results.tsx      # Results display screen
│   └── _layout.tsx          # Root layout
├── components/
│   └── Dropdown.tsx         # Reusable dropdown component
├── services/
│   └── api.ts              # API service for location data
├── assets/
│   └── images/
│       └── location.png    # Location icon
└── package.json
```

## 🔧 Technologies Used

- **[Expo](https://expo.dev/)** - React Native framework
- **[React Native](https://reactnative.dev/)** - Mobile app framework
- **[TypeScript](https://www.typescriptlang.org/)** - Type safety
- **[Expo Router](https://docs.expo.dev/router/introduction/)** - File-based routing
- **[Country State City API](https://countrystatecity.in/)** - Location data provider
- **[@expo/vector-icons](https://icons.expo.fyi/)** - Icon library

## 📡 API Integration

This app uses the [Country State City API](https://countrystatecity.in/) to fetch location data.

### API Endpoints Used:
- `GET /countries` - Fetch all countries
- `GET /countries/{countryIso2}/states` - Fetch states by country
- `GET /countries/{countryIso2}/states/{stateIso2}/cities` - Fetch cities by state

### Authentication:
The API requires an API key passed in the `X-CSCAPI-KEY` header.

## 🎨 UI Components

### Dropdown Component
A custom, reusable dropdown component with:
- Search functionality
- Modal-based selection
- Smooth animations
- Disabled state support
- Loading indicators

### Country Selection Screen
Features:
- Cascading dropdown logic
- Form validation
- Loading states
- Error handling
- Beautiful card-based layout
- Pro tip section

## 📝 Usage

1. **Launch the app** - You'll see the location selection screen
2. **Select Country** - Tap the country dropdown and search/select your country
3. **Select State** - Once country is selected, the state dropdown becomes active
4. **Select City** - After selecting state, choose your city
5. **Continue** - Tap the "Continue" button to see your selections
6. **View Results** - See your selected location details on the results screen

## 🛠️ Development

### Available Scripts

```bash
# Start development server
npm start

# Run on Android
npm run android

# Run on iOS
npm run ios

# Run on Web
npm run web

# Lint code
npm run lint

# Reset project
npm run reset-project
```

### Code Style

This project uses:
- ESLint for code linting
- TypeScript for type checking
- Expo's recommended configuration

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👤 Author

**Gudwin Nayak**
- GitHub: [@GudwinNayak-9284](https://github.com/GudwinNayak-9284)

## 🙏 Acknowledgments

- [Country State City API](https://countrystatecity.in/) for providing the location data
- [Expo](https://expo.dev/) for the amazing development platform
- All contributors and supporters of this project

## 📞 Support

If you have any questions or need help, please:
- Open an issue on GitHub
- Contact via GitHub profile

---

Made with ❤️ using React Native and Expo
