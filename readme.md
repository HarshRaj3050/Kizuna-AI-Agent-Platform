# KIZUNA AI

KIZUNA AI is a personal AI agent-enabled social media platform designed to help students connect, collaborate, and grow in one unified experience. Built with a long-term vision in mind, the platform combines AI assistance, smart networking, messaging, and collaboration into a single ecosystem.

In Phase 1, the focus is on college and university students, who often face challenges in networking, finding collaborators, and accessing personalized support. As the platform matures, it can be expanded to professionals and other communities.

<img width="1920" height="868" alt="Kizuna Agent interface preview" src="https://github.com/user-attachments/assets/1525acbc-b7e9-4145-9d15-1fa931b543dc" />

## 🌟 Overview

KIZUNA AI brings together the power of conversational AI and social networking in a modern application experience. The platform aims to replace the need for scattered tools by offering:

- personalized AI assistance
- smart networking based on interests and goals
- communication and collaboration features
- a scalable microservices architecture for future growth

## 🎯 Problems We Aim to Solve

### 1. Student Networking
Students often struggle to find like-minded friends, collaborators, and mentors.

### 2. Personalized AI
Most AI assistants lack long-term memory and do not adapt well to individual user preferences.

### 3. Unified Platform
Students often switch across multiple apps for communication, collaboration, and productivity.

### 4. Smart Collaboration
Finding suitable teammates for projects, hackathons, and academic work is often difficult.

## 💡 Our Solution

### AI Assistant
An intelligent assistant powered by LangChain and LangGraph that can remember past conversations, understand user preferences, and search real-time information to provide personalized support.

### Smart Networking
The platform uses AI to connect users with similar interests, skills, and career goals, making it easier to form meaningful relationships.

### Personal AI Agent
Every user has a personal AI agent that can assist with communication, task management, and routine activities.

### Unified Experience
KIZUNA AI combines AI assistance, networking, messaging, and collaboration in one application, reducing the need to juggle multiple platforms.

### Scalable Architecture
The system is designed using a microservices architecture so that each service can be scaled independently for better performance and reliability.

## ✨ Key Features

- Personalized conversations with memory-aware AI
- Real-time information search and assistance
- Smart user matching based on interests and goals
- Messaging and collaboration support
- A scalable backend built with microservices
- Modern web interface for seamless user interaction

## 🛠️ Tech Stack

### Frontend
- React
- Vite
- Redux Toolkit
- Tailwind CSS
- ShadCN-style UI components

### Backend
- Node.js
- Express-style microservices
- LangChain / LangGraph
- Redis
- Docker
- Firebase-based authentication and services

## 🧱 Project Structure

- client/ — frontend application
- server/ — backend services and gateway
- server/services/auth/ — authentication service
- server/services/chat/ — chat and conversation service
- server/services/agent/ — AI agent service
- server/services/social/ — social networking related service
- shared/redis/ — shared Redis configuration

## ▶️ Getting Started

### Prerequisites
- Node.js and npm
- Docker

### 1. Clone the repository

```bash
git clone <repository-url>
cd Kizuna-Agent
```

### 2. Start the frontend

```bash
cd client
npm install
npm run dev
```

### 3. Start the backend services

```bash
cd ../server
docker compose up -d redis
```

Then start the required services individually, for example:

```bash
cd services/auth
npm install
node index.js
```

```bash
cd ../chat
npm install
node index.js
```

```bash
cd ../agent
npm install
node index.js
```

```bash
cd ../../gateway
npm install
node index.js
```

> Make sure to configure the required environment variables and service credentials before running the backend services.

## 🚀 Roadmap

- Phase 1: student-focused networking and AI assistant experience
- Phase 2: expanded community support for professionals
- Phase 3: deeper personalization, automation, and advanced collaboration tools

## 👥 Team

- Harsh
- Deepanshu

## 📜 License

This project is currently under active development. A license will be added as the project matures.

