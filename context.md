# Airbnb Clone – Project Context

## 1. Project Overview

This project recreates three main views of Airbnb's vacation rental platform using Next.js 16, React, TypeScript, and Tailwind CSS.

The application follows a mobile-first approach starting at a **375px** viewport and adapting to desktop screens starting at **768px**.

## 2. Pages to Build

### Home (`/`)

The homepage allows users to discover vacation rentals.

Main elements:
- Navigation bar with logo, search field, and user menu.
- Horizontal category filters (Beach, Mansions, Trending, etc.).
- Responsive accommodation card grid (single column on mobile, multi-column on desktop).
- Each card displays an image placeholder, property title, nightly price, and star rating.
- Search functionality that filters properties in real time.
- Loading state while accommodation data is simulated.

### Catalog (`/catalog`)

The catalog displays search results and allows users to organize available accommodations.

Main elements:
- Results header showing the number of properties.
- Price sorting control (ascending and descending).
- Reusable accommodation cards from the homepage.
- Map placeholder displayed beside the results on desktop and below the cards on mobile.

### Room Detail (`/rooms/[id]`)

The detail page displays information about a selected accommodation.

Main elements:
- Photo gallery with previous and next navigation buttons.
- Property title, rating, reviews, and location.
- Host information with avatar placeholder, name, and hosting experience.
- Amenities grid with icons and labels.
- Booking card with nightly price.
- Guest counter with increase and decrease buttons.
- Call-to-action booking button.
- Loading state while property information is simulated.

## 3. Main Components (Vision-to-Spec Breakdown)

Derived from mobile (375px) reference captures and adapted for desktop (768px+):

### Shared Components
- `Navbar`: Top bar with brand link, search input, and user actions; compact/stacked at 375px, horizontal row from 768px.
- `SearchBar`: Search input state and controls above/within the browsing flow.
- `CategoryFilter`: Horizontal scrollable category strip with active state highlight.
- `PropertyCard`: Reusable card linking to `/rooms/[id]` with photo, title, price, and rating.
- `PropertyGrid`: Responsive grid container (`1` col on 375px mobile, expanding on 768px+ desktop).
- `LoadingIndicator`: Loading feedback shown while simulated data resolves.

### Catalog Components
- `ResultsHeader`: Displays result count and sorting controls above the catalog list.
- `SortControl`: Ascending/descending price selector (`useState`).
- `MapPlaceholder`: Map area positioned below cards on mobile and alongside results on desktop.

### Detail Components
- `PhotoGallery`: Image viewer with current index state (`useState`) and previous/next controls.
- `PropertyHeader`: Title, star rating, review count, and location summary.
- `HostInformation`: Host avatar, name, and years of hosting experience.
- `AmenitiesGrid`: Grid of amenity icon + label pairs.
- `BookingCard`: Nightly rate, guest counter integration, and booking CTA button.
- `GuestCounter`: Guest count state (`useState`) bounded within min/max limits.

## 4. Target User

The target user is someone looking for vacation accommodation who wants to discover properties, compare prices and ratings, explore property details, and decide which accommodation best fits their travel needs.

The platform should make browsing and comparing properties simple, intuitive, and accessible on both mobile and desktop devices.

## 5. Technical Requirements

- Next.js 16 with App Router.
- React functional components using `const` (no class components).
- TypeScript for component props and data interfaces.
- Tailwind CSS for all styling (no inline `style={{}}` objects).
- React `useState` for interactive elements.
- React `useEffect` for simulated data loading.
- Next.js `Link` component for internal navigation (no plain `<a href="...">` for internal routes).
- Mobile-first responsive design (375px base, 768px+ desktop adaptation).
- Reusable components organized into separate files under `/components` (with routes in `/app` and types in `/types`).
- Simulated property data without requiring a backend.
- No prebuilt component libraries (shadcn, MUI, Ant Design, or Chakra UI).

## 6. Project Goal

Build a responsive Airbnb-inspired frontend with three connected views, reusable React components, simulated data, and functional interactions while following clean code and component architecture principles.