# 🐦 Twitter Clone

A full-stack social media application inspired by Twitter, built with **React** and **Firebase**. Users can sign in with Google, post tweets with optional images, edit or delete their own tweets, and see all posts update in real time.

## 🚀 Features

- 🔐 **Google Authentication** – Sign in and sign out securely via Firebase Auth.
- 📝 **Tweet Posting** – Share text-only or image + text tweets (up to 3MB).
- ✏️ **Edit Tweets** – Update your own tweets with an inline edit modal.
- 🗑️ **Delete Tweets** – Remove your tweets along with their uploaded images.
- 🔄 **Real-Time Feed** – Feed updates instantly for all users via Firestore `onSnapshot`.
- 🖼️ **Image Upload** – Attach images to tweets stored in Firebase Storage.
- 🕒 **Relative Timestamps** – Post times displayed in Turkish relative format (e.g. "5 minutes ago").
- 🛡️ **Protected Routes** – Unauthenticated users are redirected to the login page.
- ⚙️ **Owner-Only Actions** – Edit and delete buttons are only visible on your own tweets.

## 🛠️ Tech Stack

<div align="center">

![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=white)
![Firebase](https://img.shields.io/badge/Firebase-FFCA28?style=for-the-badge&logo=firebase&logoColor=black)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-4-38B2AC?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-7-646CFF?style=for-the-badge&logo=vite&logoColor=white)

</div>

| Technology | Purpose |
|------------|---------|
| **React 19** | Core UI library |
| **Firebase Auth** | Google sign-in / sign-out |
| **Firestore** | Real-time NoSQL database for tweets |
| **Firebase Storage** | Image file storage |
| **React Router DOM** | Client-side routing & protected routes |
| **TailwindCSS v4** | Utility-first styling |
| **React Toastify** | User-facing notifications |
| **React Icons** | Icon library |
| **Day.js** | Relative timestamp formatting |
| **UUID** | Unique filenames for uploaded images |
| **Vite** | Fast development & build tool |

## 📄 Pages

| Route | Description |
|-------|-------------|
| `/login` | Login page — Google sign-in |
| `/feed` | Main feed — post form & real-time tweet list |


## 📽️ Demo

<div align="center">

<img width="800" height="385" alt="Twitter mp4-ezgif com-video-to-gif-converter" src="https://github.com/user-attachments/assets/b70995a8-f720-44b0-9bfe-c9f14b0dfe82" />

</div>

