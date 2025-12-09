# Premium Real Estate Portfolio Website

A modern, fully functional real estate portfolio website built with HTML, CSS, JavaScript, and Three.js.

## 🌟 Features

### Pages Included
1. **Home Page** - Hero banner with 3D background, featured projects, amenities, testimonials
2. **About Us** - Company intro, core values, timeline, team overview
3. **Our Projects** - Grid view of all available projects
4. **Project Detail Page** - Dynamic page showing all plots with inquiry form
5. **Vision & Mission** - Company vision, mission, and core values
6. **Work With Us** - Agent registration page with benefits
7. **Contact Us** - Contact form, info, and Google Maps integration

### Key Features
- ✅ Fully responsive design (mobile & desktop)
- ✅ 3D animated background using Three.js
- ✅ Smooth scroll animations
- ✅ Interactive testimonial slider
- ✅ Dynamic project and plot loading from JSON
- ✅ Inquiry form popup for plots
- ✅ Agent registration form
- ✅ Contact form with validation
- ✅ Modern UI with premium color scheme
- ✅ Clean, commented code

## 🎨 Color Palette

- **Dark Blue**: #0F172A
- **Gray-Blue**: #1E293B
- **Sky Blue Accent**: #38BDF8
- **White**: #FFFFFF
- **Light Gray**: #F8FAFC

## 📁 Project Structure

```
portfoliyo/
├── index.html              # Home page
├── about.html              # About us page
├── projects.html           # All projects page
├── project-detail.html     # Individual project details
├── vision-mission.html     # Vision & mission page
├── work-with-us.html       # Agent registration page
├── contact.html            # Contact page
├── css/
│   └── style.css          # Main stylesheet
├── js/
│   ├── main.js            # Main JavaScript functionality
│   └── threejs-background.js  # Three.js 3D animations
├── data/
│   ├── projects.json      # Projects data
│   └── plots.json         # Plots data
└── README.md              # This file
```

## 🚀 How to Run

1. **Simple Method**: 
   - Open `index.html` in any modern web browser
   - Navigate through the website using the menu

2. **Using Live Server** (Recommended):
   - Install Live Server extension in VS Code
   - Right-click on `index.html`
   - Select "Open with Live Server"

3. **Using Python**:
   ```bash
   # Python 3
   python -m http.server 8000
   
   # Then open http://localhost:8000 in browser
   ```

## 🔧 Technologies Used

- **HTML5** - Structure and content
- **CSS3** - Styling and animations
- **JavaScript (ES6)** - Interactivity and functionality
- **Three.js** - 3D graphics and animations
- **Google Fonts** - Inter font family
- **Unsplash** - High-quality images

## 📱 Responsive Design

The website is fully responsive and works perfectly on:
- Desktop (1920px and above)
- Laptop (1366px - 1920px)
- Tablet (768px - 1366px)
- Mobile (320px - 768px)

## 🎯 Key Functionalities

### Home Page
- 3D animated background with floating geometric shapes
- Featured projects preview (6 projects)
- Amenities/facilities grid
- Auto-rotating testimonials slider
- Smooth scroll navigation

### Projects Page
- Displays all available projects
- Click any project to view details
- Responsive grid layout

### Project Detail Page
- Dynamic loading based on project ID
- Table view of all plots
- Plot status (Available/Sold)
- "Inquire Now" button for available plots
- Modal popup with inquiry form

### Work With Us Page
- Benefits of working with the company
- Agent registration form with validation
- Professional layout

### Contact Page
- Contact information with icons
- Contact form with validation
- Google Maps integration
- Social media links

## 📝 Data Structure

### Projects JSON
```json
{
  "id": 1,
  "name": "Project Name",
  "location": "Location",
  "description": "Short description",
  "fullDescription": "Detailed description",
  "image": "Image URL"
}
```

### Plots JSON
```json
{
  "projectId": 1,
  "plotNo": "A-101",
  "dimensions": "30x40",
  "area": "1200",
  "facing": "East",
  "price": 2400000,
  "status": "Available"
}
```

## 🎨 Customization

### To Add New Projects:
1. Open `data/projects.json`
2. Add new project object with unique ID
3. Add corresponding plots in `data/plots.json`

### To Change Colors:
1. Open `css/style.css`
2. Modify CSS variables in `:root` section

### To Modify 3D Effects:
1. Open `js/threejs-background.js`
2. Adjust particle count, shapes, or animations

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Opera (latest)

## 📄 Forms Included

1. **Inquiry Form** - For plot inquiries
2. **Agent Registration Form** - For becoming a partner
3. **Contact Form** - For general queries

All forms include:
- Client-side validation
- Required field checks
- Phone number pattern validation
- Success messages

## 🔗 External Dependencies

- Three.js CDN: `https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js`
- Google Fonts: Inter font family
- Unsplash Images: For project photos

## 💡 Tips

- Forms currently show alert messages. Connect to backend for actual submission.
- Replace Google Maps embed URL with your actual location.
- Update social media links in footer.
- Replace Unsplash images with actual project photos.
- Add your company logo in the navbar.

## 📞 Support

For any questions or issues, please contact:
- Email: info@premiumestates.com
- Phone: +91 98765 43210

## 📜 License

This project is created for portfolio purposes. Feel free to use and modify as needed.

---

**Designed with ❤️ for Premium Real Estate**
