Implementation Roadmap (Part 2)
===============================

> **Project:** ESA / Psychiatric Service Dog Marketing Website**Version:** 1.0**Document:** Part 2 — Design System & UI Foundation**Technology Stack:** HTML5, CSS3, Tailwind CSS, Vanilla JavaScript (ES6+)

4\. Design System
=================

4.1 Design Philosophy
---------------------

The design system should embody **Clinical Empathy**—a balance between the professionalism of a telehealth platform and the warmth of a wellness brand.

### Core Principles

*   Clarity over decoration
    
*   Trust before conversion
    
*   Simplicity over complexity
    
*   Spacious layouts
    
*   High readability
    
*   Accessible interactions
    
*   Consistent reusable components
    
*   Mobile-first experience
    
*   Subtle, purposeful motion
    

4.2 Design Tokens
=================

Color Palette
-------------

### Primary

TokenValueUsageprimary-50#EFF6FFLight backgroundsprimary-100#DBEAFECardsprimary-500#3B82F6Secondary actionsprimary-600#2563EBButtonsprimary-700#1D4ED8Hoverprimary-800#1E40AFHeadingsprimary-900#1E3A8AHigh emphasis

### Secondary (Wellness)

TokenValuesecondary-50#F0FDFAsecondary-100#CCFBF1secondary-500#14B8A6secondary-600#0D9488secondary-700#0F766E

Usage

*   wellness
    
*   success
    
*   trust accents
    
*   process illustrations
    

### Accent (CTA)

TokenValueaccent-400#FDBA74accent-500#F97316accent-600#EA580C

Used only for:

*   Primary CTA
    
*   Pricing highlight
    
*   Active badge
    

Never use accent as background for large sections.

### Neutral Palette

TokenValuegray-50#F9FAFBgray-100#F3F4F6gray-200#E5E7EBgray-300#D1D5DBgray-400#9CA3AFgray-500#6B7280gray-600#4B5563gray-700#374151gray-800#1F2937gray-900#111827

### Semantic Colors

Success

#16A34A

Warning

#F59E0B

Error

#DC2626

Info

#2563EB

4.3 CSS Variables
=================

Plain textANTLR4BashCC#CSSCoffeeScriptCMakeDartDjangoDockerEJSErlangGitGoGraphQLGroovyHTMLJavaJavaScriptJSONJSXKotlinLaTeXLessLuaMakefileMarkdownMATLABMarkupObjective-CPerlPHPPowerShell.propertiesProtocol BuffersPythonRRubySass (Sass)Sass (Scss)SchemeSQLShellSwiftSVGTSXTypeScriptWebAssemblyYAMLXML`   :root{  --primary:#2563EB;  --secondary:#14B8A6;  --accent:#F97316;  --radius-sm:8px;  --radius-md:12px;  --radius-lg:18px;  --radius-xl:24px;  --shadow-sm:0 2px 6px rgba(0,0,0,.04);  --shadow-md:0 8px 20px rgba(0,0,0,.06);  --shadow-lg:0 20px 40px rgba(0,0,0,.08);  --container:1280px;  }   `

4.4 Typography
==============

Font Family
-----------

Primary

**Inter**

Fallback

Plain textANTLR4BashCC#CSSCoffeeScriptCMakeDartDjangoDockerEJSErlangGitGoGraphQLGroovyHTMLJavaJavaScriptJSONJSXKotlinLaTeXLessLuaMakefileMarkdownMATLABMarkupObjective-CPerlPHPPowerShell.propertiesProtocol BuffersPythonRRubySass (Sass)Sass (Scss)SchemeSQLShellSwiftSVGTSXTypeScriptWebAssemblyYAMLXML`   Inter  system-ui  sans-serif   `

Heading Scale
-------------

ElementSizeHero56pxH148pxH240pxH332pxH424pxH520pxH618px

### Mobile

Hero

40px

H1

36px

H2

30px

H3

24px

Body

18px

Line-height

1.7

Small Text

15px

Caption

14px

Rules

Maximum

70 characters per line

Paragraph spacing

1.5em

Avoid centered paragraphs longer than three lines.

4.5 Spacing Scale
=================

Base Unit

4px

TokenSizexs4pxsm8pxmd16pxlg24pxxl32px2xl48px3xl64px4xl96px5xl128px

Section Padding

Desktop

96–128px

Tablet

72px

Mobile

56px

4.6 Grid System
===============

Container

1280px

Content Width

760px

Columns

Desktop

12

Tablet

8

Mobile

4

Gap

24px

Mobile Gap

16px

4.7 Border Radius
=================

ComponentRadiusButtons999pxCards16pxInputs12pxImages20pxBadges999pxModals20px

4.8 Shadows
===========

Small

Cards

Plain textANTLR4BashCC#CSSCoffeeScriptCMakeDartDjangoDockerEJSErlangGitGoGraphQLGroovyHTMLJavaJavaScriptJSONJSXKotlinLaTeXLessLuaMakefileMarkdownMATLABMarkupObjective-CPerlPHPPowerShell.propertiesProtocol BuffersPythonRRubySass (Sass)Sass (Scss)SchemeSQLShellSwiftSVGTSXTypeScriptWebAssemblyYAMLXML`   0 4px 8px rgba(0,0,0,.04)   `

Medium

Pricing

Plain textANTLR4BashCC#CSSCoffeeScriptCMakeDartDjangoDockerEJSErlangGitGoGraphQLGroovyHTMLJavaJavaScriptJSONJSXKotlinLaTeXLessLuaMakefileMarkdownMATLABMarkupObjective-CPerlPHPPowerShell.propertiesProtocol BuffersPythonRRubySass (Sass)Sass (Scss)SchemeSQLShellSwiftSVGTSXTypeScriptWebAssemblyYAMLXML`   0 12px 28px rgba(0,0,0,.08)   `

Large

Hero

Plain textANTLR4BashCC#CSSCoffeeScriptCMakeDartDjangoDockerEJSErlangGitGoGraphQLGroovyHTMLJavaJavaScriptJSONJSXKotlinLaTeXLessLuaMakefileMarkdownMATLABMarkupObjective-CPerlPHPPowerShell.propertiesProtocol BuffersPythonRRubySass (Sass)Sass (Scss)SchemeSQLShellSwiftSVGTSXTypeScriptWebAssemblyYAMLXML`   0 20px 40px rgba(0,0,0,.08)   `

Hover

Increase blur only

Never increase opacity dramatically.

4.9 Buttons
===========

Primary
-------

Purpose

Main CTA

Style

Accent background

White text

Rounded

Hover

Lift

2px

Transition

200ms

States

Default

Hover

Focus

Disabled

Loading

Active

Secondary
---------

Outlined

Primary border

Transparent background

Ghost
-----

Text only

Used inside navigation

Icon Button
-----------

Square

48x48

Accessible label required

Rules

Minimum height

48px

Minimum width

48px

Keyboard accessible

Visible focus ring

4.10 Cards
==========

Used For

Testimonials

Pricing

Conditions

Resources

Process

Structure

Icon

Title

Description

CTA (optional)

Hover

TranslateY(-4px)

Shadow increase

Border highlight

CSS only

4.11 Forms
==========

Input height

52px

Label above field

Helper text

Error text

Focus ring

Success state

Disabled state

Validation

Real-time

JS required

Accessibility

Associated labels

ARIA descriptions

Keyboard friendly

4.12 Inputs
===========

Types

Text

Email

Phone

Search

Textarea

Checkbox

Radio

Select

Placeholder

Never replace labels.

Errors

Red border

Error icon

Message

Success

Green border

Check icon

4.13 Badges
===========

Variants

Trust

Featured

Popular

Guarantee

Verified

HIPAA

BBB

New

Shape

Rounded pill

Uppercase

Small font

4.14 Modals
===========

Potential Uses

Letter verification

Quiz

Confirmation

Animation

Fade

Scale

CSS

Overlay

80% black

Close

ESC

Outside click

Button

Accessibility

Focus trap

ARIA dialog

Keyboard navigation

4.15 Accordion
==============

Used in FAQ

Animation

Height transition

JS

Keyboard

Arrow keys

Enter

Space

Only one panel open by default.

4.16 Icons
==========

Style

Outline

Stroke

2px

Recommended

Heroicons

Lucide

SVG only

Never icon fonts.

Categories

Medical

Housing

Pets

Legal

Support

Navigation

4.17 Images
===========

Photography Style

Real people

Real apartments

Real pets

Natural lighting

Warm colors

Avoid

Stock poses

White backgrounds

Artificial smiles

Clutter

Formats

AVIF

WebP fallback

4.18 Dividers
=============

Use subtle neutral borders.

Avoid heavy separators.

Whitespace should define sections first.

4.19 Containers
===============

Plain textANTLR4BashCC#CSSCoffeeScriptCMakeDartDjangoDockerEJSErlangGitGoGraphQLGroovyHTMLJavaJavaScriptJSONJSXKotlinLaTeXLessLuaMakefileMarkdownMATLABMarkupObjective-CPerlPHPPowerShell.propertiesProtocol BuffersPythonRRubySass (Sass)Sass (Scss)SchemeSQLShellSwiftSVGTSXTypeScriptWebAssemblyYAMLXML`   container  container-sm  container-lg  section  section-title  section-header   `

Reusable Tailwind utility patterns should standardize spacing across all sections.

4.20 Navigation
===============

Height

80px

Sticky

Blur background

Shadow on scroll

Desktop

Horizontal

Mobile

Drawer

4.21 Footer
===========

Four-column layout

Responsive stack

Dark background

High contrast

Large tap targets

4.22 Breakpoints
================

NameWidthsm640pxmd768pxlg1024pxxl1280px2xl1536px

Responsive Rules

*   Never hide critical content.
    
*   Prioritize vertical stacking.
    
*   Keep CTAs visible.
    
*   Avoid horizontal scrolling.
    
*   Use fluid typography where appropriate.
    

4.23 Motion System
==================

Principles
----------

Motion should:

*   Guide attention
    
*   Reinforce hierarchy
    
*   Provide feedback
    
*   Never distract
    

### CSS Animations

Use for:

Hover

Buttons

Cards

Badges

Links

Micro-interactions

### JavaScript Animations

Use for:

FAQ

Sticky navigation

Scroll reveal

Counters (if added)

Mobile drawer

### Lenis

Use only for:

Smooth scrolling

Anchor navigation

Scroll normalization

Avoid coupling business logic to Lenis.

### Web Animations API

Recommended for:

Hero entrance

Section fade-ins

Illustration reveals

Only when CSS alone is insufficient.

4.24 Accessibility Standards
============================

Target

**WCAG 2.2 AA**

Requirements

*   Color contrast ≥ 4.5:1
    
*   Visible focus indicators
    
*   Semantic HTML
    
*   Landmark elements (header, main, nav, footer)
    
*   Skip-to-content link
    
*   Alt text for informative images
    
*   Decorative images marked appropriately
    
*   Keyboard navigation for all interactive elements
    
*   prefers-reduced-motion support
    
*   Form error messages announced to assistive technologies
    

4.25 Responsive Behavior Matrix
===============================

ComponentMobileTabletDesktopHeroStack60/4050/50Process1 col2 col3 colPricing1 col2 col3 colTestimonialsSlider2 colMasonry/GridResources1 col2 col4 colFooterStack2 col4 col

4.26 Reusable Utility Classes
=============================

Create standardized utility patterns for:

*   Section spacing
    
*   Max-width containers
    
*   CTA alignment
    
*   Card padding
    
*   Icon wrappers
    
*   Badge styles
    
*   Grid layouts
    
*   Flex alignment
    
*   Content width constraints
    

These should be implemented using Tailwind utility composition and minimal custom CSS.

4.27 Design System Acceptance Criteria
======================================

*    All colors defined as tokens or CSS variables
    
*    Typography scale implemented consistently
    
*    Components share spacing rules
    
*    Buttons follow one interaction model
    
*    Cards use consistent shadows and radius
    
*    Forms are fully accessible
    
*    Icons are SVG-based
    
*    Motion respects reduced-motion preferences
    
*    Mobile-first breakpoints verified
    
*    No hard-coded colors scattered across components
    
*    Minimal custom CSS beyond Tailwind extensions
    

End of Part 2
-------------

The **visual language and design system** are now fully defined.

**Part 3** will transition from design into execution. It will include:

*   15 implementation milestones
    
*   Detailed objectives
    
*   Deliverables
    
*   Dependencies
    
*   Acceptance criteria
    
*   100+ atomic, AI-executable tasks
    
*   Definition of Done for every task
    
*   Recommended implementation order for an autonomous coding agent
    

This section becomes the primary execution guide for development.