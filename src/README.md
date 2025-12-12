This project is a front‑end e‑commerce application built with React, React Router, Axios, and React Bootstrap. It connects to the public FakeStoreAPI to demonstrate how to fetch, create, update, and delete products from a REST API in a realistic shopping interface. The goal of this app is to practice modern React patterns such as hooks, client‑side routing, and component‑based UI design while working with an external API in a safe, test‑only environment.

Features
Home page with a short introduction and a clear call‑to‑action to browse products.

Product listing page that loads products from FakeStoreAPI and displays them in a responsive grid using React Bootstrap cards.

Product details page that shows title, image, description, category, and price for a single product, with options to “add to cart” (front‑end only), edit, or delete.

Add product page with a controlled form that sends a POST request to FakeStoreAPI and displays a confirmation message.

Edit product page that pre‑loads the product data, allows changes, and sends a PUT request to the API.

Delete product functionality that sends a DELETE request and then redirects the user back to the product list.

Global navigation bar that works on both desktop and mobile, with links to Home, Products, and Add Product, implemented using React Bootstrap and React Router.

Basic loading indicators and error messages for API requests to give the user clear feedback.

Because FakeStoreAPI is a mock service, POST, PUT, and DELETE requests return successful responses but do not permanently change the underlying data. This behavior is intentional and is explained to the user in the UI.

Tech Stack
React – core library for building the user interface with function components and hooks.

Vite – development tooling and bundler for fast local builds and hot reloading.

React Router DOM – client‑side routing for multi‑page navigation within a single‑page app.

Axios – HTTP client used to interact with FakeStoreAPI (GET, POST, PUT, DELETE).

React Bootstrap + Bootstrap – responsive layout and styled UI components such as Navbar, Cards, Forms, Buttons, Modals, and grid system.

Getting Started
Prerequisites
Node.js and npm installed on your system.

Installation
Clone the repository and move into the project folder:

bash
git clone <your-repo-url>
cd fakestore-app
Install dependencies:

bash
npm install
Start the development server:

bash
npm run dev
Open the local URL shown in the terminal (by default, something like http://localhost:5173) in your browser.

API Usage
This app uses the public FakeStoreAPI at https://fakestoreapi.com as the data source.

Main endpoints used:

GET /products – fetch all products for the listing page.

GET /products/:id – fetch a single product for the details and edit pages.

POST /products – simulate creation of a new product from the Add Product form.

PUT /products/:id – simulate updating a product from the Edit Product page.

DELETE /products/:id – simulate deleting a product from the Product Details page.

The API responds as if writes were successful, but the data resets on future reads. The application uses these responses to demonstrate realistic UI behavior (success messages, redirects, etc.) without needing a custom backend.

Project Structure
High‑level structure:

src/main.jsx – React entry point, sets up BrowserRouter and imports Bootstrap styles.

src/App.jsx – main application shell and route definitions for all pages.

src/components/ – reusable UI components such as the navigation bar and product card.

src/pages/ (or equivalent) – page‑level components: Home, Product List, Product Details, Add Product, and Edit Product.

This separation keeps routing, layout, and reusable components organized and easier to maintain.

Learning Objectives
From building this project, my focus areas were:

Structuring a React application into clear, reusable components.

Managing component state with useState and reacting to lifecycle events with useEffect.

Integrating a third‑party REST API with Axios, including handling loading and error states.

Implementing client‑side routing with React Router DOM for multiple pages and dynamic URL parameters.

Using React Bootstrap to quickly build a responsive, accessible layout with consistent styling.

Notes
This app is intended for learning and demonstration purposes only. FakeStoreAPI is a public testing API, so it should not be used for production systems or real customer data.
