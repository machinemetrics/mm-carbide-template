import React from 'react';
import { Button, Badge } from '@machinemetrics/mm-react-components';

const Home: React.FC = () => {
  return (
    <div className="flex-1 flex items-center justify-center p-8">
      <div className="max-w-2xl w-full space-y-8">
        {/* Welcome Header */}
        <div className="text-center space-y-4">
          <div className="flex justify-center">
            <Badge variant="secondary">Welcome to Carbide</Badge>
          </div>
          <h1 className="text-4xl font-bold tracking-tight text-foreground">
            Happy Coding
          </h1>
          <p className="text-xl text-muted-foreground">
            Your development environment is ready to go
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-card border border-border rounded-lg p-6 space-y-3">
            <div className="flex items-center gap-2">
              <div
                className="w-2 h-2 rounded-full"
                style={{ backgroundColor: '#10b981' }}
              ></div>
              <h3 className="font-semibold text-foreground">Ready to Build</h3>
            </div>
            <p className="text-sm text-muted-foreground">
              All dependencies are installed and configured. Start building your
              next great application with our modern stack.
            </p>
          </div>

          <div className="bg-card border border-border rounded-lg p-6 space-y-3">
            <div className="flex items-center gap-2">
              <div
                className="w-2 h-2 rounded-full"
                style={{ backgroundColor: '#3b82f6' }}
              ></div>
              <h3 className="font-semibold text-foreground">Modern Stack</h3>
            </div>
            <p className="text-sm text-muted-foreground">
              Built with React, TypeScript, Tailwind CSS, and the latest
              technologies.
            </p>
          </div>
        </div>

        {/* Available Commands */}
        <div className="bg-card border border-border rounded-lg p-6">
          <h3 className="font-semibold text-foreground mb-4">
            Available Commands
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
            <div className="flex flex-col gap-1">
              <code className="bg-muted px-2 py-1 rounded text-xs font-mono">
                npm start
              </code>
              <span className="text-muted-foreground text-xs">
                Start development server on port 3000
              </span>
            </div>
            <div className="flex flex-col gap-1">
              <code className="bg-muted px-2 py-1 rounded text-xs font-mono">
                npm run build
              </code>
              <span className="text-muted-foreground text-xs">
                Build for production
              </span>
            </div>
            <div className="flex flex-col gap-1">
              <code className="bg-muted px-2 py-1 rounded text-xs font-mono">
                npm run serve
              </code>
              <span className="text-muted-foreground text-xs">
                Preview production build
              </span>
            </div>
            <div className="flex flex-col gap-1">
              <code className="bg-muted px-2 py-1 rounded text-xs font-mono">
                npm run type-check
              </code>
              <span className="text-muted-foreground text-xs">
                Run TypeScript type checking
              </span>
            </div>
            <div className="flex flex-col gap-1">
              <code className="bg-muted px-2 py-1 rounded text-xs font-mono">
                npm run lint
              </code>
              <span className="text-muted-foreground text-xs">
                Check code quality with ESLint
              </span>
            </div>
            <div className="flex flex-col gap-1">
              <code className="bg-muted px-2 py-1 rounded text-xs font-mono">
                npm run lint:fix
              </code>
              <span className="text-muted-foreground text-xs">
                Auto-fix linting issues
              </span>
            </div>
            <div className="flex flex-col gap-1">
              <code className="bg-muted px-2 py-1 rounded text-xs font-mono">
                npm test
              </code>
              <span className="text-muted-foreground text-xs">
                Run all tests
              </span>
            </div>
            <div className="flex flex-col gap-1">
              <code className="bg-muted px-2 py-1 rounded text-xs font-mono">
                npm run test:coverage
              </code>
              <span className="text-muted-foreground text-xs">
                Run tests with coverage report
              </span>
            </div>
            <div className="flex flex-col gap-1">
              <code className="bg-muted px-2 py-1 rounded text-xs font-mono">
                npm run test:watch
              </code>
              <span className="text-muted-foreground text-xs">
                Run tests in watch mode
              </span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button asChild>
            <a
              href="https://machinemetrics.atlassian.net/wiki/spaces/~279526106/pages/882540669/Building+MachineMetrics+Apps"
              target="_blank"
              rel="noopener noreferrer"
            >
              Building MachineMetrics Apps
            </a>
          </Button>
          <Button variant="outline" asChild>
            <a
              href="https://github.com/machinemetrics/mm-react-components"
              target="_blank"
              rel="noopener noreferrer"
            >
              View Carbide Documentation
            </a>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Home;
