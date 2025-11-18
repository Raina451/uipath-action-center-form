# UiPath Action Center Form

A modern loan application review form with seamless UiPath Action Center integration, built with React and deployed on Cloudflare Workers.

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/Raina451/uipath-action-center-form)

## Overview

This application provides a streamlined interface for reviewing and processing loan applications through UiPath's Action Center. It features a responsive form interface that integrates directly with UiPath workflows, allowing reviewers to efficiently process loan applications with real-time data synchronization.

## Key Features

- **UiPath Action Center Integration** - Seamless task management and workflow integration
- **Real-time Data Sync** - Automatic form data synchronization with UiPath workflows
- **Responsive Design** - Modern, mobile-first interface built with Tailwind CSS
- **Form Validation** - Client-side validation with user-friendly error handling
- **Task Completion** - Support for Accept/Reject outcomes with reviewer comments
- **Risk Assessment** - Built-in risk factor evaluation and scoring
- **Cloudflare Workers** - Fast, globally distributed deployment

## Technology Stack

### Frontend
- **React 18** - Modern React with hooks and functional components
- **TypeScript** - Type-safe development with full IntelliSense
- **Tailwind CSS** - Utility-first CSS framework for rapid styling
- **Vite** - Fast build tool and development server
- **Shadcn/ui** - High-quality, accessible UI components

### Backend
- **Cloudflare Workers** - Serverless edge computing platform
- **Hono** - Fast, lightweight web framework
- **Durable Objects** - Consistent, low-latency storage

### UiPath Integration
- **UiPath TypeScript SDK** - Official SDK for UiPath platform integration
- **Action Center API** - Direct integration with UiPath task management

## Prerequisites

- **Bun** - Fast JavaScript runtime and package manager
- **Cloudflare Account** - For deployment and Durable Objects
- **UiPath Cloud** - Access to UiPath Orchestrator and Action Center

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd uipath-action-center-bodhs-f-vpqmajjyvplxg
   ```

2. **Install dependencies**
   ```bash
   bun install
   ```

3. **Configure environment variables**
   ```bash
   cp .env.example .env
   ```
   
   Update the `.env` file with your UiPath credentials:
   ```env
   VITE_UIPATH_BASE_URL=https://your-uipath-instance.com
   VITE_UIPATH_ORG_NAME=your-org-name
   VITE_UIPATH_TENANT_NAME=your-tenant-name
   VITE_UIPATH_ACCESS_TOKEN=your-access-token
   ```

## Development

### Start Development Server

```bash
bun run dev
```

The application will be available at `http://localhost:3000`

### Build for Production

```bash
bun run build
```

### Preview Production Build

```bash
bun run preview
```

### Linting

```bash
bun run lint
```

## Usage

### Form Fields

The loan application review form includes the following fields:

- **Applicant Name** - Name of the loan applicant
- **Loan Amount** - Requested loan amount (optional)
- **Credit Score** - Applicant's credit score (optional)
- **Risk Factor** - Risk assessment score (required)
- **Reviewer Comments** - Additional notes from the reviewer

### Task Actions

- **Accept** - Approve the loan application
- **Reject** - Decline the loan application

Both actions require the Risk Factor field to be completed before submission.

### UiPath Integration

The form automatically:
- Receives task data from UiPath Action Center
- Synchronizes form changes in real-time
- Submits completion status back to UiPath workflows
- Handles token refresh and authentication

## Project Structure

```
├── src/
│   ├── components/          # React components
│   │   ├── ui/             # Shadcn/ui components
│   │   ├── Form.tsx        # Main form component
│   │   └── Form.css        # Form styles
│   ├── hooks/              # Custom React hooks
│   ├── lib/                # Utility functions
│   ├── pages/              # Page components
│   └── uipath.ts          # UiPath SDK configuration
├── worker/                 # Cloudflare Workers backend
│   ├── durableObject.ts   # Durable Object implementation
│   ├── userRoutes.ts      # API routes
│   └── index.ts           # Worker entry point
├── shared/                 # Shared types and utilities
└── action-schema.json     # UiPath Action Center schema
```

## API Endpoints

The application provides several API endpoints for development and testing:

- `GET /api/health` - Health check endpoint
- `GET /api/demo` - Demo data retrieval
- `POST /api/demo` - Demo data creation
- `GET /api/counter` - Counter value retrieval
- `POST /api/counter/increment` - Counter increment

## Deployment

### Cloudflare Workers Deployment

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/Raina451/uipath-action-center-form)

#### Manual Deployment

1. **Install Wrangler CLI**
   ```bash
   bun add -g wrangler
   ```

2. **Authenticate with Cloudflare**
   ```bash
   wrangler login
   ```

3. **Deploy to Cloudflare Workers**
   ```bash
   bun run deploy
   ```

#### Environment Variables

Set the following environment variables in your Cloudflare Workers dashboard:

- `VITE_UIPATH_BASE_URL`
- `VITE_UIPATH_ORG_NAME`
- `VITE_UIPATH_TENANT_NAME`
- `VITE_UIPATH_ACCESS_TOKEN`

## UiPath Action Center Setup

1. **Create Action Center Form**
   - Use the provided `action-schema.json` as the form schema
   - Configure input and output parameters
   - Set up Accept/Reject outcomes

2. **Configure Workflow Integration**
   - Reference the deployed Cloudflare Workers URL
   - Set up proper authentication tokens
   - Configure task assignment rules

3. **Test Integration**
   - Create test tasks in Action Center
   - Verify form data synchronization
   - Test task completion workflows

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Support

For support and questions:

- Check the [UiPath Documentation](https://docs.uipath.com/)
- Review [Cloudflare Workers Documentation](https://developers.cloudflare.com/workers/)
- Open an issue in this repository

## Acknowledgments

- Built with [UiPath TypeScript SDK](https://www.npmjs.com/package/@uipath/uipath-typescript)
- Powered by [Cloudflare Workers](https://workers.cloudflare.com/)
- UI components from [Shadcn/ui](https://ui.shadcn.com/)