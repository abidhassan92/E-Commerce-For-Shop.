# B&S E-Commerce Platform

Welcome to the B&S E-Commerce Platform, a futuristic, 3D-animated, and ultra-modern e-commerce frontend. This project is designed to provide a premium, immersive shopping experience by blending a 2D user interface with 3D motion, cinematic transitions, glassmorphism design, and AI-inspired interactions.

## Features

- **Modern UI/UX:** Sleek, responsive design with a dark theme and glassmorphism effects.
- **Interactive Product Displays:** 3D-like hover effects on product cards.
- **Dynamic Pages:** Seamless navigation between Home, Shop, Categories, Deals, and Product Detail pages.
- **Full-featured Shopping Cart:** A flyout cart to add, remove, and update product quantities.
- **Advanced Search:** An elegant, full-screen modal for searching products.
- **Product Sorting & Filtering:** Sort products by price, rating, or newest arrivals, and filter by category on the shop page.
- **Customer Reviews:** View and submit reviews for products.
- **Contextual Features:** "Recently Viewed" and "Related Products" sections for enhanced user engagement.
- **Animated & Responsive:** Built with smooth animations and a fully responsive layout for all screen sizes.

## Tech Stack

- **Frontend:** React, TypeScript
- **Styling:** Tailwind CSS
- **Product Data:** [DummyJSON API](https://dummyjson.com/)

---

## Installation and Setup

Follow these instructions to get the project running on your local machine for development and testing purposes.

### Local Installation

This project is configured to run directly in the browser using ES modules and an import map, so it doesn't require a traditional build step for local development.

**Prerequisites:**

- A modern web browser (e.g., Chrome, Firefox, Edge).
- A local web server to handle module imports correctly. The [Live Server](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer) extension for VS Code is highly recommended.

**Steps:**

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/your-username/bs-ecommerce.git
    ```

2.  **Navigate to the project directory:**
    ```bash
    cd bs-ecommerce
    ```

3.  **Run with a local server:**
    - **Using VS Code Live Server:**
      - Open the project folder in Visual Studio Code.
      - Right-click on the `index.html` file and select "Open with Live Server".
    - **Using Node.js `serve` package:**
      - If you have Node.js installed, you can use the `serve` package.
      - Run the following command in your terminal:
        ```bash
        npx serve
        ```
      - Open your browser and navigate to the local address provided (e.g., `http://localhost:3000`).

The application should now be running in your browser.

---

### cPanel Deployment

Follow these steps to deploy the application to a cPanel hosting environment.

**Prerequisites:**

- Access to a cPanel account.
- Your domain or subdomain pointing to the cPanel server.

**Steps:**

1.  **Prepare Files for Upload:**
    - Since this project doesn't have a build step, you'll be uploading the source files directly.
    - Create a `.zip` archive containing all the project files and folders:
      - `index.html`
      - `index.tsx`
      - `metadata.json`
      - `README.md`
      - `App.tsx`
      - `types.ts`
      - The `components`, `pages`, `contexts`, and `services` directories.

2.  **Log in to cPanel:**
    - Open your web browser and navigate to your cPanel login URL (e.g., `https://yourdomain.com/cpanel`).

3.  **Open File Manager:**
    - In the cPanel dashboard, find and click on the "File Manager" icon under the "Files" section.

4.  **Navigate to the Deployment Directory:**
    - Go to the root directory for your website, which is typically `public_html` for your main domain, or a specific subdirectory if you're using one (e.g., `public_html/shop`).

5.  **Upload the ZIP File:**
    - Click the "Upload" button in the File Manager's toolbar.
    - Drag and drop your `.zip` file or use the "Select File" button to upload it.

6.  **Extract the Files:**
    - Once the upload is complete, go back to the File Manager.
    - Right-click on the uploaded `.zip` file and select "Extract".
    - Confirm the extraction path to ensure files are placed in the correct directory.

7.  **Verify the Deployment:**
    - Open your browser and navigate to your domain (or the specific path where you uploaded the files). The B&S E-Commerce site should now be live.

**Important Note:** This setup relies on modern browsers supporting direct import of `.tsx` files via import maps. For maximum compatibility and performance in a production environment, it is standard practice to use a build tool like Vite or Create React App to compile TypeScript/TSX into plain JavaScript and bundle all assets.
