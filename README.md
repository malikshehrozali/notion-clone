# <center style="font-size:4rem"> 🚀 Malik SaaS</center>

<div align="center">

**A powerful, full-stack Notion clone built with modern web technologies**

[Live Demo](#) • [Documentation](#) • [Report Bug](#) • [Request Feature](#)

---

## 📸 Screenshots

<div align="center">

![App Screenshot](./public/screenshot-main.PNG)
_Main Dashboard - Your workspace at a glance_

</div>

<details>
<summary>📱 View More Screenshots</summary>

<br>

<div align="center">

![Editor Screenshot](./public/screenshot-editor.PNG)
_Rich Text Editor - Create beautiful documents_

![Dark Mode Screenshot](./public/screenshot-dark.PNG)
_Dark Mode - Easy on the eyes_

</div>

</details>

[![MIT License](https://img.shields.io/badge/License-MIT-green.svg)](https://choosealicense.com/licenses/mit/)
[![Next.js](https://img.shields.io/badge/Next.js-14-black)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)](https://www.typescriptlang.org/)

</div>

---

## ✨ Features

🎯 **Rich Text Editor** - Create beautiful documents with a powerful editing experience  
🔐 **Authentication** - Secure user authentication powered by Clerk  
📁 **Document Management** - Organize your workspace with nested pages and folders  
🖼️ **Media Upload** - Seamless image and file uploads with Cloudinary  
⚡ **Real-time Sync** - Instant updates across all your devices  
🌙 **Dark Mode** - Easy on the eyes, day or night  
🔍 **Full-text Search** - Find anything in your workspace instantly  
📱 **Responsive Design** - Works perfectly on desktop, tablet, and mobile  
🎨 **Customizable** - Personalize your workspace to match your style

---

## 🛠️ Built With

This project leverages cutting-edge technologies to deliver a seamless experience:

- **[Next.js 14](https://nextjs.org/)** - React framework for production
- **[TypeScript](https://www.typescriptlang.org/)** - Type-safe JavaScript
- **[Clerk](https://clerk.com/)** - Authentication and user management
- **[Convex](https://convex.dev/)** - Real-time backend and database
- **[Cloudinary](https://cloudinary.com/)** - Media management and optimization
- **[Tailwind CSS](https://tailwindcss.com/)** - Utility-first CSS framework
- **[Shadcn/ui](https://ui.shadcn.com/)** - Beautiful, accessible components

---

## 🚀 Getting Started

### Prerequisites

Make sure you have the following installed:

- Node.js 18.x or higher
- npm, yarn, or pnpm

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/malikshehrozali/notion-clone.git
   cd malik-saas
   ```

2. **Install dependencies**

   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Set up environment variables**

   Create a `.env.local` file in the root directory:

   ```env
   # Clerk Authentication
   NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
   CLERK_SECRET_KEY=your_clerk_secret_key

   # Convex
   NEXT_PUBLIC_CONVEX_URL=your_convex_url
   CONVEX_DEPLOYMENT=your_convex_deployment

   # Cloudinary
   NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=your_cloud_name
   CLOUDINARY_API_KEY=your_api_key
   CLOUDINARY_API_SECRET=your_api_secret
   ```

4. **Run the development server**

   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   ```

5. **Open your browser**

   Navigate to [http://localhost:3000](http://localhost:3000) to see the app in action!

---

## 📂 Project Structure

```
malik-saas/
├── app/                    # Next.js app directory
│   ├── (main)/            # Main application routes
│   ├── (auth)/            # Authentication routes
│   └── api/               # API routes
├── components/            # Reusable React components
│   ├── ui/               # UI components (buttons, inputs, etc.)
│   └── ...               # Feature-specific components
├── convex/               # Convex backend functions
├── hooks/                # Custom React hooks
├── lib/                  # Utility functions and configurations
├── public/               # Static assets
└── styles/               # Global styles
```

---

## 🎯 Key Features Breakdown

### 🔐 Authentication with Clerk

Secure, passwordless authentication with social login support (Google, GitHub, etc.)

### 📝 Rich Text Editing

Intuitive editor with support for:

- Text formatting (bold, italic, underline)
- Headings and paragraphs
- Lists and checkboxes
- Code blocks
- And much more!

### 🔄 Real-time Collaboration

Built on Convex for instant synchronization across all devices and users

### 🖼️ Media Management

Upload and manage images seamlessly with Cloudinary's powerful CDN

---

## 🤝 Contributing

Contributions are what make the open-source community amazing! Any contributions you make are **greatly appreciated**.

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📝 License

Distributed under the MIT License. See `LICENSE` for more information.

---

## 📧 Contact

Malik Shehroz Ali - [@MalikSherozAli](https://twitter.com/MalikSherozAli) - malikshehrozali16@gmail.com

Project Link: [https://github.com/malikshehrozali/notion-clone](https://github.com/malikshehrozali/notion-clone)

---

## 🙏 Acknowledgments

- [Next.js Documentation](https://nextjs.org/docs)
- [Clerk Documentation](https://clerk.com/docs)
- [Convex Documentation](https://docs.convex.dev)
- [Cloudinary Documentation](https://cloudinary.com/documentation)
- [Shadcn/ui](https://ui.shadcn.com/)

---

<div align="center">

**If you found this project helpful, please give it a ⭐️!**

Made with ❤️ by Malik Shehroz Ali

</div>
