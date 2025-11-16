<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
</head>
<body>
  <h1>Dream Product Frontend</h1>

  <div class="section">
    <h2>Overview</h2>
    <p>
      This is a React frontend for a mini eCommerce admin dashboard. It allows admins to:
    </p>
    <ul>
      <li>Login securely using admin credentials</li>
      <li>View a product table with sorting, filtering, and pagination</li>
      <li>Add new products using a toggleable form</li>
      <li>Logout securely, invalidating the session</li>
      <li>Receive real-time notifications using <code>react-hot-toast</code></li>
    </ul>
  </div>

  <div class="section">
    <h2>Tech Stack</h2>
    <ul>
      <li><strong>Frontend:</strong> React.js, Tailwind CSS</li>
      <li><strong>State Management:</strong> React Hooks</li>
      <li><strong>Routing:</strong> react-router-dom</li>
      <li><strong>Notifications:</strong> react-hot-toast</li>
      <li><strong>Environment Variables:</strong> .env for API URL</li>
    </ul>
  </div>


  <div class="section">
    <h2>Setup Instructions</h2>
    <pre>
# Clone the repository
git clone &lt;https://github.com/adhham16/dream-product-frontend.git&gt;
cd dream-product-frontend

# Install dependencies
npm install

# Create .env file in the root folder
REACT_APP_API_URL=http://localhost/api

# Start the development server
npm start
</pre>
<p>
Replace <code>http://localhost/api</code> with your backend API URL in production.
</p>
  </div>

  <div class="section">
    <h2>Usage</h2>
    <ul>
      <li>Open <code>http://localhost:3000</code> in your browser</li>
      <li>Login using admin credentials</li>
      <li>Toggle between <strong>Add Product</strong> form and <strong>Product List</strong> table</li>
      <li>Use filters, sorting, and pagination to view products</li>
      <li>Logout securely using the button on the top-right</li>
    </ul>
  </div>

  <div class="section">
    <h2>Environment Variables (.env)</h2>
    <pre>
# Example .env file
REACT_APP_API_URL=http://localhost/api
    </pre>
    <p>
      All API calls are made using this environment variable, so you can easily switch between development and production URLs.
    </p>
  </div>

  <div class="section">
    <h2>Future Enhancements</h2>
    <ul>
      <li>Add image upload for products with preview</li>
      <li>Role-based access control (Admin, Manager, etc.)</li>
      <li>Unit and integration tests for components</li>
      <li>Dark mode toggle for the dashboard</li>
    </ul>
  </div>

</body>
</html>
