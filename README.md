# React Workflow Builder

A modern, interactive workflow builder application built with React, TypeScript, and Vite. This project allows users to create, edit, and manage custom workflows through a drag-and-drop interface.

## Features

- **Workflow Management**: Create, edit, and delete workflows
- **Visual Builder**: Drag-and-drop interface for building workflows
- **Node-based System**: Add and configure custom nodes
- **Responsive Design**: Built with Tailwind CSS and shadcn/ui components
- **State Management**: Uses Zustand for efficient state management
- **Routing**: Client-side routing with React Router

## Technologies Used

- **Frontend Framework**: React 18
- **Build Tool**: Vite
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui (Radix UI primitives)
- **State Management**: Zustand
- **Routing**: React Router DOM
- **Forms**: React Hook Form with Zod validation
- **Icons**: Lucide React
- **Package Manager**: npm (or bun)

## Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or bun

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd react-assignment
```

2. Install dependencies:
```bash
npm install
# or
bun install
```

3. Start the development server:
```bash
npm run dev
# or
bun run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
# or
bun run build
```

### Preview Production Build

```bash
npm run preview
# or
bun run preview
```

## Project Structure

```
src/
├── components/
│   ├── ui/          # Reusable UI components (shadcn/ui)
│   └── workflow/    # Workflow-specific components
│       ├── WorkflowCanvas.tsx
│       ├── CustomNode.tsx
│       ├── NodeSidebar.tsx
│       ├── ConfigPanel.tsx
│       └── WorkflowHeader.tsx
├── pages/
│   ├── Index.tsx    # Workflow list page
│   ├── Builder.tsx  # Workflow builder page
│   └── NotFound.tsx # 404 page
├── store/
│   └── workflowStore.ts  # Zustand store for workflow state
├── types/
│   └── workflow.ts  # TypeScript type definitions
├── hooks/           # Custom React hooks
└── lib/
    └── utils.ts     # Utility functions
```

## Usage

1. **Home Page**: View all your workflows, create new ones, or edit existing ones
2. **Workflow Builder**: 
   - Drag nodes from the sidebar onto the canvas
   - Connect nodes to create workflow logic
   - Configure node properties in the config panel
   - Save your workflow

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License.
