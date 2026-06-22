# Legacy Store

Legacy Store is a premium, modern e-commerce web application built for high-end furniture retail. It features a stunning, fully-responsive UI with smooth scroll animations, a cohesive design language, and an intuitive shopping cart experience.

## Features

- **Premium Aesthetic**: Clean layouts, editorial typography, and high-quality imagery.
- **Fluid Animations**: Scroll-triggered staggered entrances and micro-interactions using Framer Motion.
- **Shopping Cart**: Fully functional client-side shopping cart with adjustable quantities and local storage persistence.
- **Responsive Design**: Perfect viewing experience across mobile, tablet, and desktop devices.

## Technologies Used

- **Framework**
- **Build Tool**
- **Routing**
- **Animations**
- **Icons**

## Project Setup Instructions

Follow these steps to run the project locally:

### 1. Clone the repository

```bash
git clone git@github.com:mdrifatul/Legacy_Store.git
cd Legacy_Store
```

### 2. Install dependencies

Ensure you have Node.js installed, then run:

```bash
npm install
```

### 3. Start the development server

```bash
npm run dev
```

This will start the local server, typically available at `http://localhost:5173`.

### 4. Build for production

To create a production-ready bundle:

```bash
npm run build
```

## Additional Notes

- **Local Storage**: The shopping cart state is persisted in your browser's `localStorage`, ensuring items remain in the cart even if you refresh the page.
- **Checkout**: The "Checkout" process is currently a UI demonstration (frontend only) and does not connect to a real payment processing backend.
