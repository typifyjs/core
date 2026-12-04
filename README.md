# Typify

**A lightweight, TypeScript-first HTTP framework for Node.js.**

Typify is an open-source HTTP framework built directly on Node.js native APIs. It aims to provide a clean developer experience, strong TypeScript support, minimal abstractions, and a modular architecture without unnecessary dependencies.

> **Status:** Early development — APIs are subject to change. Not recommended for production workloads yet.

## Philosophy

Typify is being designed around a few core principles:

- **Type safety:** First-class TypeScript support.
- **Lightweight:** Minimal dependencies and overhead.
- **Native foundations:** Built on Node.js native HTTP capabilities.
- **Developer experience:** Simple, expressive, predictable APIs.
- **Modularity:** Clear separation of framework components.
- **Extensibility:** An architecture designed to support middleware, plugins, and custom functionality.

## Installation

Once published to npm:

```bash
npm install @typifyjs/core
```

## Quick Start

```typescript
import Typify from '@typifyjs/core';

const app = new Typify();

app.listen(8000);
```

Start your application and access it at:

```text
http://localhost:8000
```

## Features

### Currently implemented

- Native Node.js HTTP server integration.
- Independent application instances.
- TypeScript-first development.
- ESM module support.
- Application-level server lifecycle entry point.

### Planned

- HTTP method routing.
- Route parameters and query parsing.
- Request and response abstractions.
- Middleware pipeline.
- Centralized error handling.
- Request validation.
- Hooks and plugin architecture.
- Graceful server shutdown.
- Testing utilities.
- Performance optimizations.

## Architecture

Typify follows a modular architecture with clear responsibilities:

```text
src/
├── application.ts    # Application instance and lifecycle
├── server.ts         # Native HTTP server creation
└── index.ts          # Public package entry point
```

The application owns its HTTP server instance. Server creation is separated from application configuration to support independent instances and maintain clear architectural boundaries.

## Development

### Prerequisites

- Node.js
- npm
- TypeScript

### Clone the repository

```bash
git clone https://github.com/typifyjs/core
cd Typify
```

### Install dependencies

```bash
npm install
```

### Build

```bash
npm run build
```

### Run tests

```bash
npm test
```

### Development mode

```bash
npm run dev
```

## Project Structure

```text
typify/
├── src/
├── tests/
├── examples/
├── dist/
├── package.json
├── tsconfig.json
├── vitest.config.ts
├── README.md
├── LICENSE
└── .gitignore
```

## TypeScript Support

Typify is developed using TypeScript and generates declaration files during compilation.

This allows TypeScript consumers to benefit from the framework's public type definitions.

## Contributing

Contributions, suggestions, bug reports, and discussions are welcome.

Before submitting a contribution:

1. Check existing issues and pull requests.
2. Keep changes focused and maintainable.
3. Add or update tests where appropriate.
4. Ensure the TypeScript build succeeds.
5. Provide a clear description of your changes.

Please open an issue before undertaking significant architectural changes.

## Roadmap

Typify is being developed incrementally, prioritizing architectural foundations before expanding its public API.

The roadmap will evolve as the framework matures.

## License

Typify is licensed under the [MIT License](LICENSE).

---

**Typify** — Built on Node.js. Designed for developers.