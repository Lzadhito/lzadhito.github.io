# site-theme Specification

## Purpose

Defines the shared look of the blog's public pages in light and dark, so every page a reader opens belongs to the same forest and stays comfortable to read.

## Requirements

### Requirement: Public pages share the forest theme
The home page, by-date archive and post pages SHALL use one palette and typeface, with the same header and footer. The header SHALL link to the home page, the by-date archive and the RSS feed. The footer SHALL keep the copyright line and LinkedIn link.

#### Scenario: Moving between pages
- **WHEN** a reader goes from the home page to a post and then to the archive
- **THEN** the header, colors and typeface stay the same

### Requirement: Theme follows the device
Public pages SHALL use the light palette by default and the dark palette when the reader's device prefers dark, without a flash of the other palette on load.

#### Scenario: Dark device
- **WHEN** a device set to dark opens any public page
- **THEN** the page, including the forest, password form and share dialog, uses the dark palette

### Requirement: Text is readable in both themes
Body text, secondary text and links SHALL have a contrast ratio of at least 4.5:1 against their background in both themes, and keyboard focus SHALL be visible.

#### Scenario: Secondary text
- **WHEN** dates and word counts are shown in either theme
- **THEN** their contrast against the background is at least 4.5:1

### Requirement: A post ends in its grove
After the post content and post actions, a post page SHALL show a forest strip and up to three other posts from the same topic, newest first, followed by a link to all posts.

#### Scenario: Post with siblings
- **WHEN** a reader reaches the end of a post whose topic has other posts
- **THEN** up to three of them are listed as links, without the current post

#### Scenario: Only post in its topic
- **WHEN** the topic has no other posts
- **THEN** the list is omitted and the link to all posts remains

### Requirement: Existing reading features are preserved
The redesign SHALL NOT change post URLs, the RSS feed's items, or the behavior of Love, Share and password unlocking.

#### Scenario: Unlocking a protected post
- **WHEN** a reader enters the correct password on a protected post
- **THEN** the text appears in the new theme with the same formatting as other posts

#### Scenario: Existing link
- **WHEN** a reader follows a post link shared before the redesign
- **THEN** the same post opens
