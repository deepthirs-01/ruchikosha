# 🍽️ Ruchikosha - Ancient Fusion Food Recipes

A beautiful, responsive food recipe website that celebrates traditional Indian cuisine with modern twists. Built with vanilla HTML, CSS, and JavaScript, featuring an ancient-fusion inspired design with dark mode support.

## ✨ Features

### 🏠 Homepage
- **Hero Section**: Eye-catching gradient background with search functionality
- **Recipe Categories**: Clickable cards for South Indian, North Indian, Desserts, and Beverages
- **Sample Recipes**: 3 pre-loaded recipes (Masala Dosa, Gulab Jamun, Mango Lassi)
- **Search Bar**: Real-time recipe search by name and description
- **Favorite System**: Heart buttons to save recipes to favorites

### 📖 Recipe Pages
- **Detailed View**: Complete recipe information with ingredients and step-by-step instructions
- **Cooking Time**: Display of preparation and cooking duration
- **Beautiful Layout**: Responsive design with high-quality images

### ❤️ Favorites
- **Saved Recipes**: View all your favorite recipes in one place
- **Remove Functionality**: Easy removal from favorites
- **Empty State**: Friendly message when no favorites are added

### 📝 Recipe Submission
- **User Contributions**: Submit your own recipes to the collection
- **Form Validation**: Ensures all required fields are completed
- **Dynamic Loading**: User-submitted recipes appear on homepage immediately

### 📞 Contact & About
- **Contact Form**: Send feedback with validation
- **About Page**: Learn about Ruchikosha's mission and story
- **Themed Images**: Beautiful food photography from Unsplash

### 🌙 Dark Mode
- **Theme Toggle**: Switch between light and dark themes
- **Persistent Preference**: Saves user's theme choice
- **Smooth Transitions**: Elegant theme switching animations

## 🎨 Design Features

- **Ancient-Fusion Theme**: Warm earthy tones, oranges, browns, and golds
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile
- **Modern Typography**: Clean, readable Poppins font family
- **Hover Effects**: Interactive elements with smooth animations
- **Card-Based Layout**: Clean, organized recipe presentation

## 🚀 Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- No additional software or dependencies required

### Installation
1. Download or clone the project files
2. Open `index.html` in your web browser
3. That's it! The website is ready to use

### File Structure
```
ruchikosha/
├── index.html          # Homepage
├── recipe.html         # Individual recipe page
├── favorites.html      # Favorites page
├── about.html          # About page
├── contact.html        # Contact form
├── submit.html         # Recipe submission
├── style.css           # All styling
├── script.js           # JavaScript functionality
├── images/             # Image assets folder
└── README.md           # This file
```

## 🛠️ How to Use

### Browsing Recipes
1. Visit the homepage to see all available recipes
2. Use the search bar to find specific recipes
3. Click on category cards to filter by type
4. Click "View Recipe" to see detailed instructions

### Adding Favorites
1. Click the heart icon (🤍) on any recipe card
2. The heart will turn red (❤️) to indicate it's saved
3. Visit the Favorites page to see all saved recipes
4. Click "❌ Remove" to remove from favorites

### Submitting Your Recipe
1. Navigate to "Submit Recipe" page
2. Fill in all required fields:
   - Recipe name
   - Category selection
   - Description
   - Ingredients (one per line)
   - Cooking instructions (one step per line)
   - Cooking time
   - Image URL (optional)
3. Click "Submit Recipe"
4. Your recipe will appear on the homepage immediately

### Dark Mode
1. Click the sun/moon toggle in the navigation bar
2. The theme will switch instantly
3. Your preference is saved for future visits

## 🎯 Sample Recipes Included

### 1. Masala Dosa (South Indian)
- Crispy fermented rice and lentil crepe
- Served with potato filling and chutney
- Cooking time: 30 minutes

### 2. Gulab Jamun (Dessert)
- Soft milk-solid balls in sugar syrup
- Classic Indian dessert
- Cooking time: 45 minutes

### 3. Mango Lassi (Beverage)
- Refreshing yogurt-based mango drink
- Perfect for hot summer days
- Cooking time: 10 minutes

## 💾 Data Storage

The website uses **localStorage** to save:
- User's favorite recipes
- User-submitted recipes
- Dark/light theme preference

All data is stored locally in your browser and persists between sessions.

## 🎨 Color Palette

### Light Theme
- Primary Background: `#fdf6e3` (Warm cream)
- Secondary Background: `#fef9e7` (Light yellow)
- Card Background: `#ffffff` (White)
- Text Primary: `#2c1810` (Dark brown)
- Text Secondary: `#5d4037` (Medium brown)
- Accent Orange: `#ff6b35` (Vibrant orange)
- Accent Gold: `#ffd54f` (Golden yellow)

### Dark Theme
- Primary Background: `#2c1810` (Deep brown)
- Secondary Background: `#3e2723` (Dark brown)
- Card Background: `#4e342e` (Medium dark brown)
- Text Primary: `#fdf6e3` (Light cream)
- Text Secondary: `#d7ccc8` (Light gray)

## 🔧 Customization

### Adding More Sample Recipes
Edit the `sampleRecipes` array in `script.js` to add more pre-loaded recipes.

### Changing Colors
Modify the CSS variables in `style.css` to customize the color scheme.

### Adding Categories
Update the category options in both the HTML and JavaScript files.

## 🌐 Browser Support

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## 📱 Mobile Responsiveness

The website is fully responsive and optimized for:
- Desktop (1200px+)
- Tablet (768px - 1199px)
- Mobile (320px - 767px)

## 🤝 Contributing

Feel free to contribute to this project by:
- Adding more sample recipes
- Improving the design
- Adding new features
- Fixing bugs

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- **Images**: Courtesy of [Unsplash](https://unsplash.com)
- **Fonts**: [Google Fonts](https://fonts.google.com) - Poppins
- **Icons**: Unicode emoji characters

---

**Enjoy exploring the rich flavors of traditional Indian cuisine with Ruchikosha!** 🍛✨
