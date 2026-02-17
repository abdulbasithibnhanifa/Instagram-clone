# 📸 Instagram UI Clone

A clean, modern, and responsive Instagram UI clone built with **React** and **Vite**. This project replicates the core visual experience of Instagram's feed, stories, and profile pages using a component-based architecture.

## 🚀 Features

- **Responsive Design:** Optimized for various screen sizes.
- **Story Viewer:** interactive story viewing experience with navigation.
- **Feed Simulation:** Scrollable feed with posts containing likes, captions, and comments.
- **Profile Page:** Detailed profile view with user stats and posts.
- **Clean Architecture:** organized component structure and efficient state management.
- **Local Data Handling:** Uses local JSON data for instant loading and static deployment compatibility.

## 🛠️ Tech Stack

- **Frontend:** React.js, Vite
- **Routing:** React Router DOM
- **Styling:** CSS3, Bootstrap (or similar utility classes)
- **Icons:** Bootstrap Icons

## 📂 Project Structure

```
instagram/
├── src/
│   ├── components/   # Reusable UI components (Feed, Sidebar, etc.)
│   ├── data/         # Static data for the application
│   ├── pages/        # Page components (Profile, ViewStory)
│   ├── App.jsx       # Main application layout
│   └── main.jsx      # Entry point and routing
├── public/           # Static assets
└── index.html        # HTML entry point
```

## ⚙️ Installation & Setup

1.  **Clone the Repository**
    ```bash
    git clone https://github.com/abdulbasithibnhanifa/instagram-clone.git
    cd instagram-clone
    ```

2.  **Install Dependencies**
    ```bash
    npm install
    ```

3.  **Start Development Server**
    ```bash
    npm run dev
    ```
    The app will run at `http://localhost:5173`.

## 📦 Deployment

To build the project for production:

```bash
npm run build
```

This will create a `dist` folder containing the optimized build, ready to be deployed to static hosting services like **Vercel**, **Netlify**, or **GitHub Pages**.

## 🤝 Contributing

Contributions are welcome! Feel free to open issues or submit pull requests.

## 📜 License

This project is for educational purposes. 