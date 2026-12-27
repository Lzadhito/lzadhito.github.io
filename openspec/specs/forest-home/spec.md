# forest-home Specification

## Purpose

Defines how the home page turns the blog's posts into a forest, so readers can see and open posts by topic and get a sense of their length.

## Requirements

### Requirement: Posts are grouped into topic groves
The home page SHALL group posts by topic, in this order: "Faith and character", "Money and work", "People and patience", "Learning and time". Posts within a grove SHALL be ordered newest first. A topic with no posts SHALL NOT be shown.

#### Scenario: Post with a topic
- **WHEN** a post's topic is "Money and work"
- **THEN** its tree and its title appear in the "Money and work" grove

#### Scenario: Post without a topic
- **WHEN** a post has no topic, such as one just published from the composer
- **THEN** it appears in a last grove named "Notes"
- **AND** the site still builds

#### Scenario: Unknown topic
- **WHEN** a post names a topic that is not in the list
- **THEN** the build fails with an error that names the post

### Requirement: Tree height follows post length
Each unprotected post SHALL be drawn as a pine tree, and a longer post SHALL be drawn at least as tall as a shorter one. Height SHALL be bounded so that the shortest post is still recognizable as a tree and the longest stays inside the scene.

#### Scenario: Different lengths
- **WHEN** one post has 700 words and another has 200
- **THEN** the 700-word post's tree is visibly taller

#### Scenario: Very short and very long posts
- **WHEN** a post has 7 words or 5,000 words
- **THEN** its tree is fully visible inside the scene

### Requirement: Protected posts are cabins
Each password-protected post SHALL be drawn as a cabin instead of a tree. The page SHALL NOT show a word count for it, because only the encrypted text is available.

#### Scenario: Protected post on the home page
- **WHEN** the home page includes a protected post
- **THEN** a cabin represents it
- **AND** its list entry shows a lock and says a password is needed

### Requirement: Every drawn post has a text link
Below each grove, the page SHALL list the title of every post drawn in it as a link to that post, with its word count when unprotected. The drawings SHALL be hidden from assistive technology.

#### Scenario: Opening a post
- **WHEN** a reader activates a title in a grove
- **THEN** the post opens at its existing URL

#### Scenario: Screen reader
- **WHEN** the page is read by a screen reader
- **THEN** each topic is a heading followed by a list of links, with no unlabeled graphics

### Requirement: Groves stay a bounded size
A grove SHALL draw and list at most its five newest posts. When a topic has more, the grove SHALL link to the by-date archive, which lists every post.

#### Scenario: Topic with seven posts
- **WHEN** a topic has seven posts
- **THEN** its grove shows the five newest and a link to all posts

### Requirement: The forest works on phones
On narrow screens the groves SHALL stack vertically, each with its own trees directly above its own list, and the page SHALL NOT scroll sideways.

#### Scenario: Phone width
- **WHEN** the home page is viewed at 360px wide
- **THEN** each grove's trees sit above its titles
- **AND** there is no horizontal scrolling

### Requirement: The home page introduces the author
The home page SHALL show the author's name, the pronunciation line and the existing introduction above the forest, and SHALL explain below it what trees, height and cabins mean.

#### Scenario: First visit
- **WHEN** a reader opens the home page
- **THEN** they see the name, pronunciation and introduction before the forest
- **AND** a one-line key after the groves
