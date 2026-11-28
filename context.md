# Airbnb Clone – Project Context

## 1. Project Overview

This project recreates three main views of Airbnb's vacation rental platform using Next.js 16, React, TypeScript, and Tailwind CSS.

The application will be mobile-first and responsive, adapting to both mobile devices and desktop screens.

## 2. Pages to Build

### Home (`/`)

The homepage allows users to discover vacation rentals.

Main elements:
- Navigation bar with logo, search field, and user menu.
- Horizontal category filters (Beach, Mansions, Trending, etc.).
- Responsive accommodation card grid.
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

## 3. Main Components

### Shared Components
- Navbar
- SearchBar
- CategoryFilter
- PropertyCard
- PropertyGrid
- LoadingIndicator

### Catalog Components
- ResultsHeader
- SortControl
- MapPlaceholder

### Detail Components
- PhotoGallery
- PropertyHeader
- HostInformation
- AmenitiesGrid
- BookingCard
- GuestCounter

## 4. Target User

The target user is someone looking for vacation accommodation who wants to discover properties, compare prices and ratings, explore property details, and decide which accommodation best fits their travel needs.

The platform should make browsing and comparing properties simple, intuitive, and accessible on both mobile and desktop devices.

## 5. Technical Requirements

- Next.js 16 with App Router.
- React functional components using const.
- TypeScript for component props and data interfaces.
- Tailwind CSS for all styling.
- React useState for interactive elements.
- React useEffect for simulated data loading.
- Next.js Link component for internal navigation.
- Mobile-first responsive design.
- Reusable components organized into separate files.
- Simulated property data without requiring a backend.
- No prebuilt component libraries (shadcn, MUI, Ant Design, or Chakra UI).

## 6. Project Goal

Build a responsive Airbnb-inspired frontend with three connected views, reusable React components, simulated data, and functional interactions while following clean code and component architecture principles.