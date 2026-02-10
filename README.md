# 🤖 Nexus - Campus Super App

A sophisticated AI-powered campus management application with intelligent features for students.

![Next.js](https://img.shields.io/badge/Next.js-14-black.svg)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue.svg)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-38bdf8.svg)

## ✨ Features

### Core Features
- **AI Chatbot (Nexus AI)** - Intelligent assistant for campus queries
- **Academic Dashboard** - Marks, attendance, performance tracking
- **Mess/Canteen Menu** - Weekly meal plans and nutrition info
- **Campus Services** - Fees, Hostel, Leaves, ID Card, Notices
- **Communication** - Messages and notifications

### Technical Features
- Next.js 14 App Router
- TypeScript
- Tailwind CSS
- Framer Motion animations
- Prisma ORM (PostgreSQL)
- Real-time updates

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- npm or yarn
- PostgreSQL (optional - for full database features)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/ishauryawork/Nexus.git
   cd Nexus
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` and add your configuration:
   ```env
   DATABASE_URL="postgresql://user:password@localhost:5432/nexus"
   NEXTAUTH_URL="http://localhost:3000"
   NEXTAUTH_SECRET="generate-a-secret-key"
   OPENAI_API_KEY="your-openai-key"  # Optional
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open in browser**
   ```
   http://localhost:3000
   ```

---

## 📁 Project Structure

```
nexus/
├── app/                    # Next.js App Router
│   ├── api/               # API routes
│   ├── login/             # Login page
│   ├── marks/             # Academic marks
│   ├── datesheet/         # Exam datesheet
│   ├── fees/              # Fee management
│   ├── hostel/            # Hostel info
│   ├── idcard/            # ID card features
│   ├── leaves/            # Leave management
│   ├── messages/           # Messaging
│   ├── notices/            # Campus notices
│   ├── performance/        # Performance analytics
│   ├── profile/            # User profile
│   └── api/nexus-chat/    # AI Chat API
├── components/            # React components
│   ├── NexusChat.tsx     # AI Chatbot widget
│   ├── AcademicOverview.tsx
│   └── GradeTrendChart.tsx
├── lib/                   # Utilities
│   └── ai/personal-data.ts
├── prisma/               # Database schema
├── public/               # Static assets
├── .env.example         # Environment template
├── package.json
└── README.md
```

---

## 🎮 Usage Guide

### Starting a New Session
```bash
cd nexus
npm install    # First time only
npm run dev    # Start development server
```

### Building for Production
```bash
npm run build
npm start
```

---

## 🔧 Configuration

### Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `DATABASE_URL` | PostgreSQL connection string | Yes (for DB features) |
| `NEXTAUTH_URL` | Your app URL | Yes |
| `NEXTAUTH_SECRET` | Auth secret key | Yes |
| `OPENAI_API_KEY` | OpenAI API key | Optional |

### Getting an OpenAI API Key (Optional)
1. Go to [platform.openai.com](https://platform.openai.com)
2. Sign up or log in
3. Create an API key
4. Add to `.env`

---

## 🛠️ Development

### Available Scripts
```bash
npm run dev      # Start dev server
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
```

### Tech Stack
- **Frontend**: React 18, TypeScript, Tailwind CSS
- **Backend**: Next.js 14, API Routes
- **Database**: Prisma ORM, PostgreSQL
- **Animations**: Framer Motion
- **Icons**: Lucide React

---

## 📦 Deployment

### Deploy to Vercel (Recommended)
1. Push to GitHub
2. Connect to [Vercel](https://vercel.com)
3. Vercel auto-detects Next.js
4. Add environment variables in Vercel dashboard
5. Deploy!

### Deploy to Other Platforms
- **Railway**: Connect GitHub repo, set environment variables
- **Render**: Create web service, set build command `npm install && npm run build`

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

---

## 📄 License

MIT License - feel free to use for personal or commercial projects.

---

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Framer Motion](https://www.framer.com/motion/)
- [OpenAI](https://openai.com/)

---

<div align="center">

**Made with ❤️**

[GitHub](https://github.com/ishauryawork) | [Issues](https://github.com/ishauryawork/Nexus/issues)

</div>

