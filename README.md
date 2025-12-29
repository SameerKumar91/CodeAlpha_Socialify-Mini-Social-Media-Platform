# 🌐 Socialify — Mini Social Media Platform  
### CodeAlpha Internship — Full Stack Development (Task 2)

A modern social media web application built using the **MERN Stack**.  
Users can register, login, create posts, like posts, comment, follow others, and manage their profile — all in a clean and Instagram-inspired UI.

## ✨ Features

- 🔐 Secure User Authentication (JWT + bcrypt.js)
- 📝 Create & Share Posts
- ❤️ Like / Unlike Posts
- 💬 Comments (Modal UI)
- 🔗 Follow / Unfollow Users
- 👤 Public Profiles for Everyone
- 📰 Facebook-style Feed — Everyone’s posts
- 📱 Responsive UI using Tailwind CSS
- 🔒 Protected Routes via Middleware

---

## 🏗 System Architecture

```mermaid
graph TD
    Client[React Frontend] -->|HTTP Requests| API[Node + Express Backend]
    API -->|CRUD Ops| DB[(MongoDB)]
    API -->|Sends JWT Token| Client
    Client -->|Authorization Header| API
