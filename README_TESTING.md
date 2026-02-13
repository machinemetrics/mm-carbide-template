# Unit Testing Guide

## Quick Commands

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage
```

## Quick Setup

### Required Imports

```typescript
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, userEvent, waitFor } from '@/__tests__/test-utils';
import { renderHook, act } from '@testing-library/react';
```

### File Structure

- Tests should be named [filename].test.[extension]
- Place tests adjacent to source files in `__tests__/` folders
- Place auto mocks adjacent to source files in `__mocks__/` folders
- Create shared test helpers in `src/__tests__/helpers/`
- Put global third party mocks in `src/__tests__/setup.ts`

## Core Principles

### When to Use Snapshots vs Unit Tests

**📸 Use Snapshots For:**

- Visual structure and layout
- Component rendering output
- Data structures (themes, palettes, configs)
- Complex markup verification

**🧪 Use Unit Tests For:**

- User interactions and behavior
- Business logic and calculations
- State changes and side effects
- Error handling and validation

### Query Priority (Testing Library)

1. `getByRole()` - Best for accessibility
2. `getByLabelText()` - Forms
3. `getByPlaceholderText()` - Input fields
4. `getByText()` - Visible content
5. `getByTestId()` - Last resort only

## Test Structure Template

```typescript
describe('ComponentName', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should [behavior] when [condition]', async () => {
    // Arrange: Setup
    const user = userEvent.setup();
    render(<ComponentName prop="value" />);

    // Act: User interaction (if needed)
    await user.click(screen.getByRole('button'));

    // Assert: Verify outcome
    expect(screen.getByText('Expected Result')).toBeInTheDocument();
  });
});
```

## Common Patterns

### Snapshot Testing

```typescript
// Visual structure
it('should render with correct layout', () => {
  const { container } = render(<Component />);
  expect(container.firstChild).toMatchSnapshot();
});

// Data structures
it('should export theme structure', () => {
  expect(myTheme).toMatchSnapshot();
});
```

#### Updating Snapshots

When a snapshot test fails due to an **expected** change (e.g., you updated a component's UI):

```bash
# Update all snapshots
npm test -- --update

# Update snapshots for a specific test file
npm test ComponentName.test.tsx -- --update

# Interactive mode - review each snapshot change
npm test -- --update --watch

# Short form
npm test -- -u
```

⚠️ **Always review snapshot changes** before committing to ensure they match your expected changes.

### User Interactions

```typescript
it('should handle form submission', async () => {
  const user = userEvent.setup();
  const onSubmit = vi.fn();

  render(<Form onSubmit={onSubmit} />);
  await user.type(screen.getByLabelText('Email'), 'test@example.com');
  await user.click(screen.getByRole('button', { name: 'Submit' }));

  expect(onSubmit).toHaveBeenCalledWith({ email: 'test@example.com' });
});
```

### Async Operations

```typescript
it('should display loading then success message', async () => {
  render(<AsyncComponent />);

  // Use findBy for async content
  expect(await screen.findByText('Success!')).toBeInTheDocument();
});
```

### Custom Hooks

```typescript
it('should toggle state when called', () => {
  const { result } = renderHook(() => useToggle());

  act(() => {
    result.current.toggle();
  });

  expect(result.current.isOn).toBe(true);
});
```

## Mocking

### Common Mocks

```typescript
// Mock external modules
vi.mock('@machinemetrics/mm-react-tools');

// Mock Chakra UI hooks
vi.mock('@chakra-ui/react', async () => {
  const actual = await vi.importActual('@chakra-ui/react');
  return {
    ...actual,
    useColorMode: () => ({ setColorMode: vi.fn() }),
  };
});
```

## Coverage Requirements

Generally speaking, full code coverage doesn't necessarily mean error free code. This is a tool to find untested areas of the app, and the "minimums" provided below can be used by AI tools to better determine what is lacking tests. There is no need to get 100% on every file.

- **Statement Coverage:** 80% minimum
- **Branch Coverage:** 80% minimum

## Don't Test

- Internal component state/methods
- Third-party library internals
- CSS properties directly (use snapshots)
- Implementation details

## Test Naming

Write descriptive names that explain the expected behavior:

✅ **Good:**

- `should display error message when validation fails`
- `should call onSubmit when form is valid`

❌ **Avoid:**

- `should set state to true`
- `should call useState hook`
