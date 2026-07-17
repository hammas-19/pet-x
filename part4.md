Implementation Roadmap (Part 4)
===============================

> **Project:** ESA / Psychiatric Service Dog Marketing Website**Version:** 1.0**Document:** Part 4 — Complete Component Specifications**Technology Stack:** HTML5, CSS3, Tailwind CSS, Vanilla JavaScript (ES6+)

7\. Component Specifications
============================

This section defines every reusable UI component used throughout the website. Components should remain **presentation-focused**, reusable, and independent of page-specific content whenever possible.

7.1 Layout Components
=====================

Component: Container
====================

Purpose
-------

Provide a consistent content width across the site.

Usage
-----

Every section should be wrapped inside a reusable container.

Specifications
--------------

PropertyValueMax Width1280pxMobile Padding20pxTablet Padding32pxDesktop Padding40px

Responsive
----------

Desktop

Plain textANTLR4BashCC#CSSCoffeeScriptCMakeDartDjangoDockerEJSErlangGitGoGraphQLGroovyHTMLJavaJavaScriptJSONJSXKotlinLaTeXLessLuaMakefileMarkdownMATLABMarkupObjective-CPerlPHPPowerShell.propertiesProtocol BuffersPythonRRubySass (Sass)Sass (Scss)SchemeSQLShellSwiftSVGTSXTypeScriptWebAssemblyYAMLXML`   Centered  1280px max   `

Mobile

Plain textANTLR4BashCC#CSSCoffeeScriptCMakeDartDjangoDockerEJSErlangGitGoGraphQLGroovyHTMLJavaJavaScriptJSONJSXKotlinLaTeXLessLuaMakefileMarkdownMATLABMarkupObjective-CPerlPHPPowerShell.propertiesProtocol BuffersPythonRRubySass (Sass)Sass (Scss)SchemeSQLShellSwiftSVGTSXTypeScriptWebAssemblyYAMLXML`   100%  20px padding   `

Accessibility
-------------

No accessibility concerns.

Component: Section Wrapper
==========================

Purpose
-------

Provide standardized spacing.

Default Spacing
---------------

Desktop

Plain textANTLR4BashCC#CSSCoffeeScriptCMakeDartDjangoDockerEJSErlangGitGoGraphQLGroovyHTMLJavaJavaScriptJSONJSXKotlinLaTeXLessLuaMakefileMarkdownMATLABMarkupObjective-CPerlPHPPowerShell.propertiesProtocol BuffersPythonRRubySass (Sass)Sass (Scss)SchemeSQLShellSwiftSVGTSXTypeScriptWebAssemblyYAMLXML`   padding-top: 120px  padding-bottom:120px   `

Tablet

Plain textANTLR4BashCC#CSSCoffeeScriptCMakeDartDjangoDockerEJSErlangGitGoGraphQLGroovyHTMLJavaJavaScriptJSONJSXKotlinLaTeXLessLuaMakefileMarkdownMATLABMarkupObjective-CPerlPHPPowerShell.propertiesProtocol BuffersPythonRRubySass (Sass)Sass (Scss)SchemeSQLShellSwiftSVGTSXTypeScriptWebAssemblyYAMLXML`   80px   `

Mobile

Plain textANTLR4BashCC#CSSCoffeeScriptCMakeDartDjangoDockerEJSErlangGitGoGraphQLGroovyHTMLJavaJavaScriptJSONJSXKotlinLaTeXLessLuaMakefileMarkdownMATLABMarkupObjective-CPerlPHPPowerShell.propertiesProtocol BuffersPythonRRubySass (Sass)Sass (Scss)SchemeSQLShellSwiftSVGTSXTypeScriptWebAssemblyYAMLXML`   56px   `

Variants
--------

*   Default
    
*   Compact
    
*   Hero
    
*   CTA
    

Component: Section Heading
==========================

Purpose
-------

Reusable title block.

Contains

*   Eyebrow
    
*   Heading
    
*   Description
    

Props
-----

PropTypeeyebrowStringtitleStringdescriptionStringalignmentLeft / Center

States
------

Default only.

7.2 Navigation Components
=========================

Component: Header
=================

Purpose
-------

Persistent global navigation.

Children
--------

Logo

Navigation

Phone

CTA

States
------

Default

Scrolled

Mobile Open

Behaviors
---------

Desktop

Transparent

↓

Scroll 20px

↓

Blur

↓

Shadow

Mobile

Sticky

Drawer trigger

Accessibility
-------------

*   Navigation landmark
    
*   Keyboard accessible
    
*   Skip link support
    

Edge Cases
----------

Very long menu labels.

Small landscape phones.

Component: Navigation Link
==========================

Purpose

Navigate to sections/pages.

States

Default

Hover

Focus

Active

Disabled

Interactions

Underline animation

CSS only

Accessibility

44–48px minimum touch area.

Component: Mobile Drawer
========================

Purpose

Mobile navigation.

Contains

Navigation

CTA

Verify Letter

Close Button

Animation

CSS transform

JS trigger

Interactions

Hamburger

↓

Drawer Opens

↓

Focus trapped

↓

ESC closes

↓

Overlay closes

Edge Cases

Rapid open/close.

Screen rotation.

7.3 Buttons
===========

Component: Primary Button
=========================

Purpose
-------

Primary conversion action.

Props
-----

PropValuesSizeSmall / Medium / LargeIconOptionalLoadingBooleanDisabledBoolean

Variants
--------

Primary

Accent background

Large

Hero CTA

Compact

Navbar

States
------

Default

Hover

Focus

Pressed

Loading

Disabled

Interaction
-----------

Hover

Lift

2px

Transition

200ms

Loading

Spinner replaces icon.

Width remains fixed.

Accessibility

Visible focus ring.

Keyboard activation.

Edge Cases

Very long text.

Loading timeout.

Component: Secondary Button
===========================

Outline style.

Transparent background.

Primary border.

Component: Ghost Button
=======================

Navigation.

Text only.

Hover underline.

7.4 Trust Components
====================

Component: Trust Badge
======================

Purpose

Display authority.

Examples

BBB

HIPAA

Verified

Guarantee

Props

Icon

Label

Optional Link

States

Default

Hover

Animation

Opacity

CSS only.

Accessibility

Icons hidden from screen readers if decorative.

Component: Statistic Card
=========================

Purpose

Display trust metrics.

Examples

100k+

10 Years

24 Hours

99%

Contains

Number

Description

Optional icon

Responsive

2-column mobile

4-column desktop

7.5 Hero Components
===================

Component: Hero Content
=======================

Purpose

Primary marketing message.

Contains

Eyebrow

H1

Description

CTA

Trust metrics

Rules

Single H1 only.

Maximum 3 lines.

Description

Maximum 120 characters.

Responsive

Stack on mobile.

Component: Hero Illustration
============================

Purpose

Lifestyle photography.

Requirements

Real people.

Real pets.

Indoor housing.

Natural light.

Responsive

Hide decorative overlays on mobile.

Edge Cases

Slow network.

Broken image.

7.6 Card Components
===================

Component: Feature Card
=======================

Purpose

Explain features.

Used In

Process

Resources

Benefits

Props

Icon

Title

Description

CTA

Variants

Default

Outlined

Highlighted

Hover

Lift

Shadow

Border color

Accessibility

Entire card not clickable unless designed as a single link.

Component: Process Card
=======================

Purpose

Visualize 3-step process.

Contains

Step Number

Icon

Title

Description

States

Default

Hover

Responsive

1

↓

2

↓

3

Stack

Component: Verification Card
============================

Purpose

Display sample ESA letter.

Contains

Therapist

License

QR

Signature

Date

Interactive Callouts

QR

License

FHA

Animation

Tooltip fade.

Accessibility

Callouts keyboard accessible.

Component: Pricing Card
=======================

Purpose

Display plan.

Contains

Plan

Price

Features

CTA

Popular badge

Variants

Standard

Popular

Bundle

Interactions

Hover highlight.

Responsive

Stack.

Edge Cases

Long feature lists.

Future pricing changes.

Component: Condition Card
=========================

Purpose

Qualification examples.

Contains

Icon

Condition

Description

Examples

PTSD

Anxiety

Depression

ADHD

Hover

Border highlight.

Accessibility

Descriptive labels.

Component: Testimonial Card
===========================

Purpose

Build trust.

Contains

Stars

Review

Person

Pet

Location

Variants

Compact

Featured

Responsive

Slider on mobile.

Grid desktop.

Edge Cases

Very long names.

Long reviews.

Component: Resource Card
========================

Purpose

SEO content entry.

Contains

Image

Category

Title

Description

Arrow

Hover

Image zoom

Title color

7.7 FAQ Components
==================

Component: Accordion
====================

Purpose

FAQ.

Props

Question

Answer

Expanded

States

Closed

Open

Focused

Keyboard

Tab

Enter

Space

Arrow Keys

Animation

Height

Opacity

Edge Cases

Very long answers.

Multiple rapid clicks.

7.8 CTA Components
==================

Component: Final CTA Banner
===========================

Purpose

Final conversion.

Contains

Headline

Guarantee

CTA

Variants

Default

Centered

Split

Responsive

Centered mobile.

Component: Sticky Mobile CTA
============================

Purpose

Persistent conversion.

Visibility

Mobile only.

Appears

25% scroll.

Disappears

Near footer.

Animation

Slide Up.

Accessibility

Safe-area inset.

48px height minimum.

7.9 Footer Components
=====================

Component: Footer
=================

Purpose

Global footer.

Contains

Company

Resources

Legal

Support

Social

Responsive

Stack

↓

2 columns

↓

4 columns

Accessibility

Footer landmark.

7.10 Form Components
====================

Component: Input
================

Purpose

User input.

Types

Text

Email

Phone

Search

States

Default

Focus

Error

Success

Disabled

Validation

JS

Real-time

Accessibility

Label required.

Component: Textarea
===================

Rows

4

Resizable

Vertical only.

Component: Checkbox
===================

Purpose

Consent.

Minimum

20px

Keyboard

Space toggles.

Component: Select
=================

Purpose

State selector.

Keyboard

Arrow

Enter

ESC

7.11 Utility Components
=======================

Divider
=======

Horizontal separator.

Subtle.

Icon Wrapper
============

Circular

48px

Centered

Chip
====

Used for

Categories

Tags

Conditions

Avatar
======

Testimonials.

Rounded.

7.12 Animation Specifications
=============================

ComponentAnimationTechnologyButtonsLiftCSSCardsTranslate + ShadowCSSNavigationBlurCSS + JSHeroFade UpWeb Animations APIProcess CardsStaggerIntersection ObserverPricing CardsFadeCSSFAQHeight TransitionJSSticky CTASlideCSS + JSMobile MenuTransformCSSTooltipOpacityCSS

7.13 Global Interaction Rules
=============================

Hover
-----

*   Only desktop devices (@media (hover: hover)).
    
*   Never rely on hover for critical functionality.
    

Focus
-----

*   All interactive elements require a visible focus indicator.
    
*   Focus ring should use the primary color token with sufficient contrast.
    

Keyboard
--------

*   All buttons activate with Enter and Space.
    
*   Dialogs and drawers close with Escape.
    
*   Logical tab order throughout.
    

Motion
------

*   Respect prefers-reduced-motion.
    
*   Replace non-essential animations with instant state changes when reduced motion is enabled.
    

7.14 Component Development Order
================================

Build components in this sequence to maximize reuse:

1.  Container
    
2.  Section Wrapper
    
3.  Buttons
    
4.  Typography Utilities
    
5.  Badges
    
6.  Cards
    
7.  Navigation
    
8.  Hero
    
9.  Trust Components
    
10.  Pricing
    
11.  FAQ
    
12.  Footer
    
13.  Mobile Drawer
    
14.  Sticky CTA
    
15.  Utility Components
    

7.15 Component Acceptance Checklist
===================================

For **every** component:

*    Fully responsive
    
*    Uses semantic HTML
    
*    Keyboard accessible
    
*    WCAG AA compliant
    
*    No layout shift on load
    
*    Uses design tokens only
    
*    No hard-coded colors
    
*    Supports reduced motion
    
*    Handles empty or long content gracefully
    
*    Reusable without modification
    
*    Includes hover, focus, active, and disabled states where applicable
    
*    Tested on Chrome, Safari, Firefox, and Edge
    

End of Part 4
-------------

The **component library** is now fully specified and serves as the implementation contract for every reusable UI element.

**Part 5 (Final Part)** will complete the roadmap with:

*   **Page Specifications** (Home and future pages)
    
*   **Quality Assurance Checklists**
    
*   **SEO & Performance Validation**
    
*   **Accessibility Audit Checklist**
    
*   **Risks & Assumptions**
    
*   **AI IDE Agent Execution Notes**
    
*   **Suggested Git Commit & Pull Request Strategy**
    
*   **Post-milestone Verification Procedures**
    
*   **Final Launch Checklist**
    

This final section will transform the document into a complete, production-ready implementation specification for an autonomous coding agent.