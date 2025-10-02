#  Real-Time Multiplayer Chess

## 🚀 Overview

**[Chess app]** is a full-stack, real-time web application that allows two players to compete in a classic game of chess over the internet.

It provides a smooth, reactive interface and a robust, low-latency multiplayer backend. The application leverages **Socket.IO** for instantaneous communication, creating a seamless and true-to-life chess experience.

## ✨ Features

* **Real-Time Multiplayer:** Instantaneous piece movement and game state updates powered by Socket.IO.
* **Game Lobby & Matchmaking:** Easily view available games, join an existing match, or create a new one.
* **Modern UI/UX:** Clean, responsive, and accessible design built with **Tailwind CSS** and **Radix UI** primitives.
* **Intuitive Gameplay:** Implements full chess rules including Castling, En Passant, and Pawn Promotion.
* **Client-Side Routing:** Efficient and fast navigation using **React Router**.

---

## 🖼️ Usage & Demo


**How to Play:**
1.  Navigate to the Multiplayer section (`/multiplayer`).
2.  Click **"Create Game"** to start a new match.
3.  Have a friend **"Join"** your game from the available games list to start playing in real-time.

---

## 🛠️ Tech Stack

| Area | Technology | Purpose |
| :--- | :--- | :--- |
| **Frontend** | **React** | Core UI library. |
| **Styling** | **Tailwind CSS** | Utility-first CSS framework for rapid, customized styling. |
| **UI Primitives** | **Radix UI** | Headless components for high-quality, accessible UI elements. |
| **Routing** | **React Router** | Declarative navigation and URL management. |
| **Backend** | **Express.js** | Fast, unopinionated Node.js web framework. |
| **Real-Time** | **Socket.IO** | Bi-directional, event-based communication for game synchronization. |

---

## ⚙️ Getting Started

Follow these steps to set up and run the project locally.

### Prerequisites

* Node.js (v18+)
* npm or Yarn

### Installation

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/baboshi02/chess
    cd chess
    ```

2.  **Install dependencies :**

    ```bash
    # Install server dependencies
    cd server
    npm install 
    
    # Install client dependencies
    cd ../client
    npm install
    ```

### Configuration

Create a file named **`.env`** in the root of your **`server`** directory:

```env
# Server Configuration
PORT=3001
CLIENT_URL=http://localhost:3000
