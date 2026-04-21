# AI Chat

A full-stack AI chat application that demonstrates integration with OpenAI's API, supporting text conversations, image analysis, and PDF document processing.

## Overview

This project is a comprehensive demo of an AI-powered chat interface built with a modern web stack. It features multiple interaction modes including standard text chat, image-based queries, and document analysis through PDF uploads. The application showcases real-time AI responses using OpenAI's GPT models with a clean, responsive UI.

## Features

- **Multi-Modal Chat**: Support for text, image, and PDF document inputs
- **Real-Time Conversations**: Streaming AI responses with conversation history
- **Mode-Based Interface**: Dedicated modes for different types of interactions (Chat, Text, Image, File)
- **System Prompts**: Customizable system instructions for specialized AI behavior
- **Responsive Design**: Mobile-friendly interface with collapsible sidebar
- **Export Functionality**: Save conversation history
- **PDF Processing**: Automatic text extraction from uploaded PDF documents
- **Image Analysis**: Vision capabilities for image-based queries

## Tech Stack

### Backend
- **Runtime**: Node.js with TypeScript
- **Framework**: Express.js
- **AI Integration**: OpenAI API (GPT-4o-mini)
- **Validation**: Zod schemas
- **File Processing**: pdf-parse for PDF text extraction
- **HTTP Client**: Axios for external requests

### Frontend
- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **UI Components**: ShadCN/UI (Radix UI primitives)
- **State Management**: TanStack Query for server state
- **Styling**: Tailwind CSS
- **Routing**: React Router
- **Testing**: Vitest

## Project Structure

```
chat-gpt-demo/
├── backend/                    # Backend application
│   ├── src/
│   │   ├── controllers/        # Request handlers
│   │   │   └── ai.controller.ts # AI generation endpoint logic
│   │   ├── routes/            # API route definitions
│   │   │   └── ai.routes.ts   # AI-related routes (/api/generate)
│   │   ├── services/          # Business logic layer
│   │   │   └── ai.service.ts  # OpenAI API integration and processing
│   │   ├── validations/       # Input validation schemas
│   │   │   └── ai.schema.ts   # Zod validation for AI requests
│   │   └── server.ts          # Express server setup and configuration
│   ├── package.json
│   └── tsconfig.json
├── frontend/                   # Frontend application
│   ├── src/
│   │   ├── components/        # Reusable UI components
│   │   │   ├── chat/          # Chat-specific components
│   │   │   │   ├── AppSidebar.tsx     # Navigation sidebar
│   │   │   │   ├── ChatArea.tsx       # Main chat interface
│   │   │   │   ├── ChatInput.tsx      # Message input component
│   │   │   │   ├── ChatMessage.tsx    # Individual message display
│   │   │   │   ├── SystemPrompt.tsx   # System prompt configuration
│   │   │   │   └── TypingIndicator.tsx # Loading indicator
│   │   │   └── ui/            # ShadCN UI component library
│   │   ├── hooks/             # Custom React hooks
│   │   │   └── useChat.ts     # Chat state and API integration
│   │   ├── lib/               # Utility functions
│   │   │   └── utils.ts       # Helper functions
│   │   ├── pages/             # Route components
│   │   │   ├── Index.tsx      # Main chat page
│   │   │   └── NotFound.tsx   # 404 error page
│   │   ├── services/          # API client functions
│   │   │   └── api.ts         # Backend API integration
│   │   ├── types/             # TypeScript type definitions
│   │   │   └── chat.ts        # Chat-related interfaces
│   │   └── test/              # Test files
│   ├── public/                # Static assets
│   ├── package.json
│   ├── vite.config.ts
│   └── tailwind.config.ts
└── package.json               # Root package for concurrent development
```

## Backend Architecture

### Controllers
- **ai.controller.ts**: Handles incoming AI generation requests, performs input validation using Zod schemas, and orchestrates service layer calls.

### Services
- **ai.service.ts**: Core business logic for AI processing. Handles different input types (text, images, PDFs), formats messages for OpenAI API, and manages model selection.

### Routes
- **ai.routes.ts**: Defines API endpoints. Currently provides a single POST `/api/generate` endpoint for AI interactions.

### Validations
- **ai.schema.ts**: Zod validation schemas ensuring proper request structure. Supports both simple string inputs and complex multimodal message arrays.

## Frontend Architecture

### Components
- **Chat Components**: Modular components for chat functionality including sidebar navigation, message display, input handling, and system prompt management.
- **UI Components**: Comprehensive ShadCN component library providing consistent, accessible UI primitives.

### Hooks
- **useChat**: Custom hook managing chat state across different modes, handling message sending, conversation management, and API integration.

### Services
- **api.ts**: Client-side API functions for communicating with the backend, including error handling and response typing.

### Pages
- **Index**: Main application page containing the chat interface with sidebar and responsive layout.
- **NotFound**: Fallback page for invalid routes.

## API Behavior

### POST /api/generate
Accepts AI generation requests with the following payload structure:

```typescript
{
  model: string,           // AI model identifier (defaults to "gpt-4o-mini")
  conversation?: string,   // Optional conversation context
  input: string | Message[] // Either plain text or multimodal message array
}
```

**Response**:
```typescript
{
  success: boolean,
  data: string,           // AI-generated response
  conversation?: string   // Conversation identifier
}
```

**Supported Input Types**:
- **Text Mode**: Simple string input for basic text generation
- **Chat Mode**: Array of conversation messages with text content
- **Image Mode**: Messages containing text and image URLs for vision capabilities
- **File Mode**: Messages with text and PDF file URLs for document analysis

## Setup & Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/Ahmed-ElKashif/Chat-GPT-Demo.git
   cd chat-gpt-demo
   ```

2. **Install root dependencies**:
   ```bash
   npm install
   ```

3. **Setup backend**:
   ```bash
   cd backend
   npm install
   ```

4. **Setup frontend**:
   ```bash
   cd ../frontend
   npm install
   ```

5. **Environment configuration**:
   Create a `.env` file in the `backend` directory:
   ```env
   OPENAI_API_KEY=your_openai_api_key_here
   PORT=5000
   ```

6. **Start development servers**:
   ```bash
   # From root directory
   npm run dev
   ```
   
   This will start both backend (http://localhost:5000) and frontend (http://localhost:5173) concurrently.

## Environment Variables

### Backend (.env)
- `OPENAI_API_KEY`: Required. Your OpenAI API key for AI generation
- `PORT`: Optional. Server port (defaults to 5000)

### Frontend (.env)
- `VITE_API_BASE_URL`: Optional. Backend API URL (defaults to http://localhost:5000)

## How It Works

1. **User Interaction**: Users select a mode (Chat/Text/Image/File) and input their query through the chat interface.

2. **Frontend Processing**: The `useChat` hook formats the input based on the selected mode:
   - Text mode: Sends plain string
   - Chat mode: Includes conversation history
   - Image/File modes: Includes URLs for multimodal processing

3. **API Request**: Frontend sends formatted payload to `/api/generate` endpoint.

4. **Backend Validation**: Request is validated against Zod schema in the controller.

5. **AI Processing**: Service layer processes input:
   - Downloads and extracts text from PDF files
   - Formats messages for OpenAI API
   - Calls appropriate GPT model

6. **Response Handling**: AI response is returned to frontend and displayed in the chat interface.

7. **State Management**: Conversation history is maintained per mode with loading states and error handling.

