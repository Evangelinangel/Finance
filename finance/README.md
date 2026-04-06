📊 Finance Dashboard

A responsive Finance Dashboard web application built using React.js that allows users to track income and expenses, visualize financial data using charts, and manage transactions with role-based UI behavior.

🚀 Features
📈 Financial Overview
Displays Balance, Income, and Expenses summary cards.
Automatically updates when transactions change.

📊 Data Visualization
Balance Trend Chart to track financial changes over time.
Category Breakdown Chart for spending insights.

💳 Transaction Management
View all transactions in a structured table.
Search transactions by category.
Filter transactions by Income / Expense.
Sort transactions by Date or Amount.

👥 Role-Based UI Simulation
Viewer
Can only view transaction data.
Admin
Can add, edit, and delete transactions.

🌙 Dark Mode
Toggle between Light Mode and Dark Mode for better user experience.

📱 Responsive Design
Fully responsive layout for:
Desktop
Tablet
Mobile devices

💾 Local Storage Support
Transactions are stored in browser localStorage so data persists after page refresh.

🛠️ Technologies Used
React.js
JavaScript (ES6+)
CSS3
Chart.js / Recharts (for data visualization)
Local Storage API

📂 Project Structure
src
 ┣ components
 ┃ ┣ Sidebar.jsx
 ┃ ┣ SummaryCards.jsx
 ┃ ┣ BalanceChart.jsx
 ┃ ┣ CategoryChart.jsx
 ┃ ┣ TransactionTable.jsx
 ┃ ┣ RoleSwitcher.jsx
 ┃ ┣ DarkModeToggle.jsx
 ┃ ┗ Insights.jsx
 ┣ data
 ┃ ┗ mockData.js
 ┣ pages
 ┃ ┗ Dashboard.jsx
 ┣ App.jsx
 ┣ main.jsx
 ┗ index.css

⚙️ Setup Instructions
1️⃣ Clone the Repository
git clone https://github.com/your-username/finance-dashboard.git
2️⃣ Navigate to Project Folder
cd finance-dashboard
3️⃣ Install Dependencies
npm install
4️⃣ Start Development Server
npm run dev

The application will run at:

http://localhost:5173

🧠 Approach
Component-Based Architecture
The application is divided into reusable React components such as Sidebar, SummaryCards, and TransactionTable.
State Management
React useState is used to manage transactions and user roles.
Data Persistence
localStorage is used to save transaction data across browser sessions.
Role-Based UI
Conditional rendering is used to show admin actions (Add, Edit, Delete) based on selected role.
Responsive Design
CSS Grid and Flexbox are used to create a responsive layout.

📌 Future Improvements
Add authentication system
Connect to a backend API
Implement real-time data updates
Add monthly financial reports
Export transactions as CSV or PDF

👨‍💻 Author
Developed by Evangelin Angel P
Full Stack Developer | React | JavaScript | Java