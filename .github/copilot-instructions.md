# AI Coding Agent Instructions

## Project Overview
This TypeScript/React project uses type definitions in `.tsx` format. The codebase is minimal and foundational - focus on establishing clear architectural patterns early.

## Key Conventions

### TypeScript & React Patterns
- Use strict TypeScript with explicit type annotations
- React components should be functional components with hooks
- Define component props as typed interfaces in the same file
- Example structure in `types.tsx`:
  ```tsx
  interface ComponentProps {
    /* properties */
  }
  
  export const Component: React.FC<ComponentProps> = ({ /* props */ }) => {
    return /* JSX */
  }
  ```

### File Organization
- Colocate related types with their implementations
- Use separate files for distinct concerns (components, hooks, utilities)
- Place shared types and interfaces near their usage points

## Essential Developer Workflows
- **Build**: `npm run build` or `tsc` for TypeScript compilation
- **Development**: `npm start` for local development
- **Testing**: Run tests before committing (setup required)
- **Type checking**: Enable `strict: true` in `tsconfig.json`

## Integration Points
- React as the UI framework
- TypeScript for type safety
- Consider adding ESLint/Prettier for code consistency

## Guidance for AI Agents
1. Always preserve existing type definitions and interfaces
2. When adding features, update type definitions first
3. Maintain consistency with the empty `types.tsx` template style
4. Clarify architectural decisions before implementing components
5. Ask about project scope if adding new directories/modules

---
**Last Updated**: March 1, 2026  
**Status**: Awaiting project development context
