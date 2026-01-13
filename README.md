# Rick and Morty App - Employability Assessment

This project is a refactored version of a legacy Rick and Morty character viewer, developed as part of an employability assessment. The main focus of this work was to improve code quality, architecture, and maintainability by applying professional development standards in Next.js and TypeScript.

## Problems Detected in the Original Code

Upon initial analysis, the following critical issues were identified:

1.  **Architecture & Structure:**
    *   **Logic Coupling:** Business logic (filtering, stats calculation) was tightly coupled within UI components, hindering reusability and testing.
    *   **Inconsistent Styling:** A mixture of Bootstrap, inline styles, and manual CSS led to a fragmented UI.
    *   **Lack of Services:** Data fetching was performed directly inside components using manual `fetch` calls without proper error handling or centralization.

2.  **TypeScript & Type Safety:**
    *   **Use of `any`:** Widespread use of the `any` type, which disabled TypeScript's core safety features.
    *   **Missing Interfaces:** Lack of clear definitions for API responses and character data.
    *   **Dependency Conflicts:** Version mismatches between React and its corresponding Type definitions.

3.  **Data Flow & State Management:**
    *   **Fragmented States:** Redundant state variables were used to track filtered data vs. raw data, leading to potential sync issues.
    *   **Improper Error Handling:** Lack of user-friendly error boundaries and loading states.
    *   **Missing Optimization:** Standard HTML `<img>` tags were used instead of the optimized `next/image` component.

## Technical Decisions & Refactoring

To address the issues above, the following professional standards were implemented:

*   **Modular Architecture:**
    *   Created a `services/` layer to centralize API interactions.
    *   Established a `utils/` folder for pure logic (stats, formatting, filtering).
    *   Developed a shared `components/` directory for reusable UI elements (Card, BackButton).

*   **Standardized Styling (CSS Modules & Styled Components):**
    *   Refactored the Dashboard to use **CSS Modules** for better scoping and encapsulation.
    *   Integrated **Styled Components** for global UI elements to maintain a consistent theme.
    *   Implemented a unified design system with a professional gradient theme.

*   **Strict Typing:**
    *   Removed `any` in critical areas and defined clear `Character` and `Stats` interfaces.
    *   Enhanced service functions with explicit return types for better developer experience (DX).

*   **Performance & UX Improvements:**
    *   Used `useMemo` to optimize expensive calculations (like statistics and filtering).
    *   Implemented a global `BackButton` with conditional rendering for better navigation.
    *   Refactored the Login/Register flow with a modern, responsive UI.

## Justification of Changes

*   **Separation of Concerns:** By moving logic to `utils` and `services`, components are now purely "representational," making them easier to read and maintain.
*   **Scalability:** The centralized API service allows for easy extension (e.g., adding pagination or new endpoints) without modifying UI components.
*   **Robustness:** TypeScript interfaces ensure that data errors are caught at compile-time rather than runtime.
*   **Efficiency:** Optimization of re-renders and logic execution ensures a snappy user experience.

## 🔮 Future Improvements

Beyond the current scope, the following enhancements are proposed:

1.  **Next.js Image Optimization:** Replace all native `<img>` tags with `<Image />` to benefit from automatic resizing and lazy loading.
2.  **Advanced Pagination:** Implement server-side or infinite scrolling to handle the full Rick and Morty character catalog.
3.  **Unified Styling:** Migrate the entire project to a single styling solution (e.g., exclusively CSS Modules or Tailwind CSS) for bundle optimization.
4.  **Unit Testing:** Implement Jest or Vitest for the `utils` functions and Cypress/Playwright for E2E testing of the Auth and Dashboard flows.
5.  **Global State Management:** Consider using Context API or Zustand for user session management as the app grows.

---
**Author:** Andrés Severino Isaza
**Context:** Riwi Employability Assessment 
