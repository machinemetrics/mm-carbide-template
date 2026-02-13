# mm-carbide-app Development Guidelines

> **Note**: This file consolidates general development practices. Testing standards are comprehensively covered in `README_TESTING.md`.

## Definition of Done (MANDATORY)

- All new/changed code passes linting (`npm run lint`)
- Code is formatted with Prettier per repo config (`npm run lint:fix`)
- All tests pass (`npm run test`)
- Test coverage is at least 80% (statements and branches) (`npm run test:coverage`)
- No TypeScript type errors (`npm run type-check`)
- Production build succeeds (`npm run build`)

## Testing Requirements (MANDATORY)

All testing must follow the comprehensive standards defined in `README_TESTING.md`. Key requirements:

- **Test Location**: Adjacent to tested file in `__tests__/` folder
- **Test Scope**: Public API only, no private method testing
- **Minimal Mocking**: Use shared helpers, avoid over-mocking
- **No Duplication**: Use `it.each()` and shared helpers to eliminate duplicate tests
- **Type Safety**: Derive types from original files using TypeScript utilities

## Code Organization

### File Structure

- Keep files under 300 lines - refactor when exceeded
- Use named exports for all exports
- Place tests adjacent to source files in `__tests__/` folders
- Create shared test helpers in `src/__tests__/helpers/`

## Development Practices

### Code Quality

- Prefer simple solutions over complex ones
- Check for existing functionality before duplicating code
- Write environment-aware code (dev, test, prod)
- Only make requested changes or well-understood related changes

### Testing Philosophy

- Create tests for every new file
- Test behavior, not implementation details
- Use shared helpers to reduce duplication
- Focus on meaningful coverage over hitting numbers

### Mocking Standards

- Prefer Vitest built-in mocks (`vi.mock()`, `vi.fn()`)
- Follow the "Common Mocks" guidance in `README_TESTING.md`

## Anti-Patterns (FORBIDDEN)

- Testing private methods or implementation details
- Creating duplicate types instead of deriving from originals
- Over-mocking dependencies that don't need isolation
- Duplicate test logic that could use shared helpers
- Using `@/` path aliases in imports (use relative paths)

## Performance Guidelines

- Extract common patterns into reusable helpers
- Use parameterized tests (`it.each()`) for similar test cases
- Clean up resources properly in test lifecycle hooks
- Avoid complex async patterns in favor of simple `await`
