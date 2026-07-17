### Implementation Roadmap (Part 3)

Project: ESA / Psychiatric Service Dog Marketing Website Version: 1.0 Document: Part 3 — Milestones, Atomic Tasks & Execution Order Technology Stack: HTML5, CSS3, Tailwind CSS, Vanilla JavaScript (ES6+), Lenis

### 5\. Implementation Milestones

The project is divided into 15 sequential milestones. Each milestone includes objectives, deliverables, dependencies, acceptance criteria, and atomic tasks optimized for autonomous coding agents.

### Milestone 1 — Project Setup

Objective

Create the base project structure, install dependencies, configure Tailwind CSS, and establish development conventions.

Deliverables

*   Folder structure created
    
*   Tailwind CSS configured
    
*   Lenis installed and initialized
    
*   Base HTML template created
    
*   Git repository initialized
    

Dependencies

*   None
    

Acceptance Criteria

*   npm run dev serves the project successfully
    
*   Tailwind classes compile correctly
    
*   Lenis smooth scrolling works
    
*   HTML validates without errors
    

### Task 1.1 — Initialize project structure

P0

Requirements

*   Create assets/css, assets/js, assets/images, assets/icons, assets/fonts
    
*   Create components directory
    
*   Create README.md
    

Definition of Done

*   All directories exist
    
*   README includes setup instructions
    

### Task 1.2 — Configure Tailwind CSS

P0

Requirements

*   Install latest Tailwind CSS
    
*   Create tailwind.config.js
    
*   Configure content paths
    
*   Add custom colors and spacing tokens
    

Definition of Done

*   Custom color classes compile
    
*   Build process succeeds
    

### Task 1.3 — Install Lenis

P0

Requirements

*   Install Lenis dependency
    
*   Create initialization in main.js
    
*   Support prefers-reduced-motion
    

Definition of Done

*   Smooth scrolling works on anchor links
    
*   Reduced-motion users receive native scrolling
    

### Task 1.4 — Create base HTML shell

P0

Requirements

*   Semantic header, main, footer
    
*   Meta tags
    
*   Open Graph placeholders
    
*   Skip-to-content link
    

Definition of Done

*   W3C validation passes
    
*   Lighthouse accessibility ≥ 95
    

### Milestone 2 — Global Layout & Navigation

Objective

Build the persistent site structure used across all pages.

Deliverables

*   Sticky header
    
*   Desktop navigation
    
*   Mobile drawer menu
    
*   Footer
    
*   Active link states
    

Dependencies

*   Milestone 1 complete
    

Acceptance Criteria

*   Navigation works on all breakpoints
    
*   Keyboard navigation functions correctly
    
*   Focus remains trapped inside mobile drawer
    
*   Header gains shadow after scroll
    

### Task 2.1 — Build sticky header

P0

*   80px height
    
*   Logo area
    
*   Primary CTA button
    
*   Blur background on scroll
    

### Task 2.2 — Desktop navigation

P0

*   Services dropdown placeholder
    
*   Verify Letter link emphasized
    
*   Hover and focus states
    

### Task 2.3 — Mobile drawer

P0

*   Slide-in animation
    
*   ESC to close
    
*   Overlay click to close
    
*   Body scroll lock
    

### Task 2.4 — Footer

P1

*   4-column desktop layout
    
*   Legal disclaimer
    
*   Trust badges
    
*   Social links
    

### Milestone 3 — Design System Components

Objective

Create all reusable UI primitives before building page sections.

Deliverables

*   Button system
    
*   Card system
    
*   Badge system
    
*   Form controls
    
*   Section wrappers
    

Dependencies

*   Milestone 1 complete
    

Acceptance Criteria

*   Components are visually consistent
    
*   All interactive elements have focus states
    
*   Components work on mobile and desktop
    

### Task 3.1 — Button component

P0

Requirements

*   Primary / Secondary / Ghost variants
    
*   Small / Medium / Large sizes
    
*   Loading state
    
*   Disabled state
    
*   Optional icon support
    

Definition of Done

*   Minimum 48px tap target
    
*   Visible focus ring
    
*   Transition under 200ms
    

### Task 3.2 — Card component

P0

*   Default and elevated variants
    
*   Hover lift effect
    
*   Consistent padding and radius
    

### Task 3.3 — Badge component

P1

*   Verified
    
*   HIPAA
    
*   BBB A+
    
*   Guarantee
    
*   Popular
    

### Task 3.4 — Form controls

P0

*   Input
    
*   Select
    
*   Textarea
    
*   Checkbox
    
*   Error and success states
    

### Milestone 4 — Hero Section

Objective

Build the primary conversion entry point.

Deliverables

*   Responsive hero layout
    
*   Trust metrics
    
*   Primary CTA
    
*   Hero illustration/image
    

Acceptance Criteria

*   Hero loads above the fold on mobile
    
*   CTA visible without scrolling on most devices
    
*   LCP element optimized
    

### Task 4.1 — Hero layout

P0

*   50/50 desktop split
    
*   Stacked mobile layout
    
*   Content max width 640px
    

### Task 4.2 — Hero copy

P0

*   Single H1
    
*   Supporting paragraph
    
*   Primary CTA
    
*   Secondary trust link
    

### Task 4.3 — Trust metrics row

P1

*   100,000+ pets protected
    
*   24-hour turnaround
    
*   100% FHA compliant
    

### Milestone 5 — Trust Bar & Process Section

Objective

Establish authority and reduce perceived complexity.

Deliverables

*   Trust badge strip
    
*   3-step process cards
    
*   Responsive grid behavior
    

Acceptance Criteria

*   All badges remain readable on mobile
    
*   Process steps maintain logical reading order
    

### Task 5.1 — Trust bar

P0

*   BBB A+
    
*   HIPAA Compliant
    
*   5-Star Reviews
    
*   Money-Back Guarantee
    

### Task 5.2 — Process cards

P0

*   Assessment
    
*   Licensed Clinician
    
*   Receive Letter
    
*   SVG icons
    

### Milestone 6 — Verification Feature

Objective

Create the primary differentiator section demonstrating QR and license verification.

Deliverables

*   Mock ESA letter card
    
*   QR code placeholder
    
*   License number highlight
    
*   FHA citation highlight
    

Acceptance Criteria

*   Visual hierarchy emphasizes verification elements
    
*   Section works without JavaScript
    

### Task 6.1 — Mock letter component

P0

*   Therapist name placeholder
    
*   License number
    
*   Date
    
*   Signature area
    

### Task 6.2 — Verification callouts

P0

*   QR tooltip
    
*   License tooltip
    
*   FHA tooltip
    
*   Accessible descriptions
    

### Milestone 7 — Pricing Comparison

Objective

Provide transparent pricing without interrupting the quiz-first conversion strategy.

Deliverables

*   3 pricing cards
    
*   Feature comparison
    
*   Popular bundle highlight
    
*   CTA buttons
    

Acceptance Criteria

*   Cards stack cleanly on mobile
    
*   Bundle card visually emphasized
    
*   All pricing information readable at 320px width
    

### Task 7.1 — Pricing card component

P0

*   Plan name
    
*   Price
    
*   Feature list
    
*   CTA
    
*   Popular badge support
    

### Task 7.2 — Comparison features

P1

*   Housing protection
    
*   PSD support
    
*   Multiple pets included
    
*   24-hour delivery
    

### Milestone 8 — Qualification & Testimonials

Objective

Help users self-identify while reinforcing successful landlord outcomes.

Deliverables

*   Condition grid
    
*   Testimonial cards
    
*   Mobile testimonial slider
    

Acceptance Criteria

*   Condition cards remain touch-friendly
    
*   Testimonials include human name, pet name, location, and rating
    

### Task 8.1 — Condition cards

P0

*   Anxiety
    
*   Depression
    
*   PTSD
    
*   ADHD
    
*   Chronic Stress
    
*   Phobias
    

### Task 8.2 — Testimonial card

P0

*   5-star display
    
*   Short quote (≤ 140 chars)
    
*   Person + pet names
    
*   Location
    
*   Landlord approval outcome
    

### Milestone 9 — Resources & State Guides

Objective

Create the SEO and education section that supports long-term organic traffic.

Deliverables

*   Resource card grid
    
*   State guide selector
    
*   Housing rights card
    
*   Blog card
    

Acceptance Criteria

*   Cards have descriptive headings
    
*   Links are crawlable
    
*   Section remains usable without JavaScript
    

### Task 9.1 — Resource cards

P0

*   State Guides
    
*   Landlord Rights
    
*   Housing Laws
    
*   Blog Articles
    

### Task 9.2 — State selector

P1

*   Dropdown with all states
    
*   Accessible label
    
*   Placeholder route handling
    

### Milestone 10 — FAQ System

Objective

Answer the highest-friction questions with an accessible accordion.

Deliverables

*   Accordion component
    
*   FAQ content
    
*   Keyboard navigation
    
*   ARIA attributes
    

Acceptance Criteria

*   Enter and Space toggle items
    
*   Arrow keys move focus between headers
    
*   Screen readers announce expanded state
    

### Task 10.1 — Accordion logic

P0

*   Single-open behavior
    
*   Height animation
    
*   ARIA-expanded management
    
*   Focus management
    

### Task 10.2 — FAQ content

P1

*   Landlord denial
    
*   Multiple pets
    
*   Processing time
    
*   Refund policy
    
*   PSD vs ESA
    
*   Verification process
    

### Milestone 11 — Final CTA & Sticky Mobile CTA

Objective

Capture conversions at the end of the page and maintain a persistent mobile action.

Deliverables

*   Final CTA section
    
*   Guarantee messaging
    
*   Sticky mobile CTA bar
    

Acceptance Criteria

*   Sticky CTA appears after 25% scroll
    
*   CTA does not cover important content
    
*   Safe-area inset respected on iOS
    

### Task 11.1 — Final CTA section

P0

*   Large headline
    
*   Guarantee text
    
*   Primary CTA
    

### Task 11.2 — Sticky mobile CTA

P0

*   Fixed bottom bar
    
*   Show/hide on scroll threshold
    
*   Reduced-motion support
    

### Milestone 12 — Responsive Optimization

Objective

Verify every section across supported breakpoints and device sizes.

Deliverables

*   Responsive fixes
    
*   Touch-target audit
    
*   Typography adjustments
    

Acceptance Criteria

*   No horizontal scrolling
    
*   All touch targets ≥ 48px
    
*   Readable typography at 320px width
    

### Task 12.1 — Breakpoint audit

P0

*   320px
    
*   375px
    
*   768px
    
*   1024px
    
*   1440px
    

### Task 12.2 — Touch target audit

P1

*   Buttons
    
*   Nav links
    
*   Accordion headers
    
*   Slider controls
    

### Milestone 13 — Accessibility Compliance

Objective

Achieve WCAG 2.2 AA compliance across the entire site.

Deliverables

*   Keyboard navigation pass
    
*   Screen reader pass
    
*   Color contrast pass
    
*   Reduced-motion support
    

Acceptance Criteria

*   All interactive elements reachable by keyboard
    
*   Contrast ≥ 4.5:1
    
*   Focus never lost during interactions
    

### Task 13.1 — Keyboard testing

P0

*   Tab order
    
*   ESC handling
    
*   Arrow-key navigation
    

### Task 13.2 — Screen reader audit

P1

*   Landmarks
    
*   Heading structure
    
*   Alt text
    
*   Form labels
    

### Milestone 14 — Performance & SEO

Objective

Optimize for Lighthouse scores and search visibility.

Deliverables

*   Image optimization
    
*   Meta tags
    
*   Structured data
    
*   Preload strategy
    

Acceptance Criteria

*   Lighthouse Performance ≥ 95
    
*   SEO ≥ 95
    
*   LCP < 2.5s
    
*   CLS < 0.05
    

### Task 14.1 — Optimize images

P0

*   AVIF generation
    
*   WebP fallback
    
*   Width and height attributes
    
*   Lazy loading below the fold
    

### Task 14.2 — SEO metadata

P0

*   Title tag
    
*   Meta description
    
*   Open Graph
    
*   Twitter cards
    
*   Organization schema
    

### Milestone 15 — Final Polish & QA

Objective

Perform end-to-end verification before launch.

Deliverables

*   Cross-browser testing
    
*   Lighthouse report
    
*   Accessibility report
    
*   Final bug fixes
    

Acceptance Criteria

*   All milestone checklists complete
    
*   No console errors
    
*   No broken links
    
*   All forms validate correctly
    

### Task 15.1 — Cross-browser testing

P0

*   Chrome
    
*   Safari
    
*   Firefox
    
*   Edge
    

### Task 15.2 — Final verification

P0

*   Run Lighthouse
    
*   Validate HTML
    
*   Check console errors
    
*   Verify all CTAs
    
*   Verify anchor scrolling
    

### 6\. Recommended Implementation Order

### Execution Sequence

Required

1

Setup & Design System (M1–M3)

2

Global Layout (M2)

3

Hero & Trust Sections (M4–M5)

4

Verification & Pricing (M6–M7)

5

Social Proof & Education (M8–M10)

6

Conversion Enhancements (M11)

7

Responsive & Accessibility (M12–M13)

8

Performance & Final QA (M14–M15)

Suggested commit boundary

After every milestone

Commit only when the milestone acceptance criteria pass. This creates clean rollback points and simplifies AI-agent recovery if a later task fails.

### End of Part 3

The project now has a complete execution plan with milestones, dependencies, atomic tasks, and acceptance criteria.

Part 4 will provide full component specifications for every UI element, including props, states, variants, interactions, accessibility behavior, responsive rules, and edge cases.

That section becomes the single source of truth for implementation details during development.