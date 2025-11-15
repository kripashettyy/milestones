# Mangalore Travel Guide

A modern, responsive travel guide website for Mangalore (Kudla) featuring blog posts, destination guides, local expert profiles, and user-submitted travel stories.

## Features

- **Homepage** – Featured posts and popular destinations
- **Blog** – Curated travel articles with categories and filtering
- **Destinations** – Detailed guides to local attractions with expert recommendations
- **Guides** – Local expert profiles with specialties, reviews, and contact options
- **Travel Stories** – User-submitted stories and experiences from other travelers
- **Dashboard** – Overview of site content and statistics
- **Responsive Design** – Mobile-friendly layout with adaptive navigation

## Tech Stack

- **Frontend:** HTML5, CSS3, Vanilla JavaScript
- **Icons:** [Lucide Icons](https://lucide.dev) (CDN)
- **Images:** [Unsplash Source](https://source.unsplash.com) API for dynamic, query-based imagery
- **Color Scheme:** Orange/Yellow/Red palette for a warm, travel-inspired aesthetic

## Project Structure

```
c:\nammkudla15\
├── index.html          # Main HTML markup
├── style.css           # Styling (custom CSS utilities, no Tailwind)
├── script.js           # Client-side logic, renderers, and mock data
└── README.md           # This file
```

## Getting Started

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari, Edge)
- A local or remote web server (required to serve static files)

### Installation & Running Locally

1. **Navigate to the project directory:**
   ```powershell
   cd c:\nammkudla15
   ```

2. **Start a local web server:**

   **Option A: Using Python (if installed)**
   ```powershell
   python -m http.server 8000
   ```

   **Option B: Using Node.js (if installed)**
   ```powershell
   npx http-server -p 8000
   ```

   **Option C: Using Node's built-in http server**
   ```powershell
   node -e "require('http').createServer((req,res)=>{const fs=require('fs');const file=req.url==='/'?'index.html':req.url;fs.readFile(file,(e,d)=>res.end(e?'404':d));}).listen(8000)" ; Start-Process http://localhost:8000
   ```

3. **Open your browser and visit:**
   ```
   http://localhost:8000
   ```

## File Overview

### `index.html`
- Main HTML structure with semantic markup
- Navigation bar with mobile menu toggle
- View sections for different pages (home, blog, destinations, guides, stories, dashboard)
- Footer with social media links (Instagram, LinkedIn)
- Lucide Icons CDN integration

### `style.css`
- Custom CSS utility classes (replaces Tailwind CSS)
- CSS variables for consistent colors, spacing, and typography
- Responsive breakpoints (mobile-first design)
- Button, card, shadow, and grid utilities
- Base styles for typography and layout

### `script.js`
- Mock data arrays:
  - `mockPosts` – Blog articles with content, metadata, and tags
  - `mockDestinations` – Tourist attractions with descriptions and guide assignments
  - `mockGuides` – Expert profiles with bio, expertise, social links, and reviews
  - `mockStories` – User-submitted travel experiences
- Render functions for each view and content card type
- Client-side logic for story submission and deletion
- Event handlers for navigation and mobile menu
- `getImageUrl(query, width, height)` – Helper to fetch dynamic images from Unsplash

## Key Functions

### View Navigation
- `showView(viewId, itemId)` – Switch between different page views

### Rendering
- `renderPostCard(post)` – Render a single blog post card
- `renderDestinationCard(dest)` – Render a destination card
- `renderHomePage()` – Render the homepage with featured content
- `renderBlogList(posts)` – Render a list of blog posts with filters
- `renderGuidesList()` – Render a grid of local guides
- `renderTravelStories()` – Render the travel stories feed

### Utilities
- `getImageUrl(query, width, height)` – Fetch a relevant image from Unsplash based on search query
- `toggleMobileMenu()` – Show/hide mobile navigation

## Color Palette

- **Primary:** Orange (`#ff9800`, `#fb923c`, `#f97316`)
- **Secondary:** Yellow (`#fcd34d`, `#facc15`)
- **Accent:** Red (`#dc2626`, `#ef4444`, `#f87171`)
- **Neutral:** Gray shades for text and backgrounds

## Image Sourcing

Images are dynamically fetched from **Unsplash Source** using the card's title, destination name, or guide name as the search query. This ensures:
- No hardcoded placeholder colors or text
- Relevant, high-quality imagery
- No API keys or authentication required
- Automatic image updates based on content changes

### To use Google Custom Search API instead:
If you prefer images from Google Search results, you'll need:
1. A Google Custom Search Engine (CSE) ID
2. A Google API Key (with CSE enabled)
3. A server-side proxy to securely handle API calls (optional scaffolding available)

Contact for setup details or to add this feature.

## Mobile Responsiveness

The site uses a mobile-first responsive design with breakpoints at:
- `sm`: 640px
- `md`: 768px
- `lg`: 1024px
- `xl`: 1280px

Navigation adapts automatically on smaller screens with a collapsible hamburger menu.

## Customization

### Adding New Blog Posts
Edit `mockPosts` in `script.js` and add an object with:
```javascript
{
  id: 5,
  title: "Your Post Title",
  author: "Author Name",
  date: "Nov 15, 2025",
  category: "New Category",
  summary: "Brief summary...",
  tags: ["tag1", "tag2"],
  content: `<p>HTML content here...</p>`
}
```

### Adding New Destinations
Edit `mockDestinations` in `script.js`:
```javascript
{
  id: 105,
  name: "Location Name",
  overview: "Brief description...",
  mapUrl: "https://maps.google.com/?q=location",
  guide: "Guide Name"
}
```

### Adding New Guides
Edit `mockGuides` in `script.js`:
```javascript
{
  id: 204,
  name: "Guide Name",
  expertise: "Specialization",
  bio: "Biography...",
  posts: [mockPosts[0]],
  social: { twitter: "@handle", instagram: "@handle" },
  photoUrl: "https://image-url.com/photo.jpg",
  reviews: ["Review text"]
}
```

## Troubleshooting

### Images not loading
- Check your internet connection (Unsplash images require external access)
- Verify the browser's developer console for CORS or network errors
- Try a different browser
- Refresh the page

### Mobile menu not working
- Ensure JavaScript is enabled
- Clear browser cache and reload
- Check the browser console for JavaScript errors

### Styling looks broken
- Clear browser cache (Ctrl+Shift+Delete)
- Reload the page
- Verify `style.css` is being loaded (check Network tab in DevTools)

## Future Enhancements

- [ ] Backend API for persistent data storage
- [ ] User authentication and accounts
- [ ] Image upload for travel stories
- [ ] Advanced filtering and search
- [ ] Email notifications for new stories
- [ ] Integration with Google Maps for interactive location exploration
- [ ] Booking system for guide services
- [ ] Social media sharing buttons

## License

This project is open-source and available for personal and educational use.

## Contact & Support

For questions or feedback, reach out via:
- **Email:** kripashetty1982@gmail.com
- **Instagram:** [@kripashetty__](https://www.instagram.com/kripashetty__/)
- **LinkedIn:** [Kripa Shetty](https://www.linkedin.com/in/kripa-shetty-a2511237b/)

---

**Last Updated:** November 15, 2025  
**Version:** 1.0