Please revise the existing museum AI desktop app prototype based on the following design updates.

Important:
Do not redesign the entire application.
Keep the current 3-step workflow:

Step 1: Import Photos
Step 2: AI Organization & Artifact Understanding
Step 3: Memory Canvas & AI Reflection

Focus on improving UX logic and interaction.


================================================

STEP 1 — Import Photos

Changes:

1. Remove list view option.

Only keep:
- Grid photo view

The user should mainly interact with visual thumbnails.

Keep:
- Batch import
- Photo selection
- AI recognition progress


Change visit date:

British Museum visit date →
2026-07-09


================================================

STEP 2 — AI Organization & Classification

The organization system should support multiple cultural perspectives.

Top filter tabs should become:

Default:
- AI Story

Additional views:
- Dynasty / Historical Period
- Country / Region
- Exhibition Hall
- Technique
- Theme
- Pattern / Decoration
- Object Type
- Personal Interest


The purpose is not simple sorting.

The AI should help users discover different interpretations of the same collection.


------------------------------------------------

Artifact Detail Panel

Modify the right-side Context Inspector.

Current order is incorrect.

New order:

1. Artifact image

Large preview image first.

2. Basic information

- Artifact name
- Museum
- Exhibition
- Dynasty / Period
- Country
- Material


3. Cultural interpretation

- Historical background
- Technique
- Related themes
- Related artifacts


4. AI transparency

- Source
- Confidence
- Uncertainty explanation


5. Personal memory

- Why did you photograph this?
- Add reflection


================================================

AI Dependency Preference

Add a user preference setting.

Before generating notes, users can choose their AI collaboration style.

Example:

AI Assistance Level:

Option A:
"AI Guide"
- More AI interpretation
- More artifact connections
- More suggested writing


Option B:
"Balanced"
- AI provides suggestions
- User decides what enters notes


Option C:
"Personal Reflection"
- AI mainly asks questions
- Less automatic interpretation


This setting influences:
- AI questions
- Cultural connections
- Note generation


================================================

Before Step 3 — Material Selection

Before generating the memory canvas:

Add a selection stage.

Users can choose which materials enter the canvas.

Add:

"Select Materials"

Features:

- Select all button
- Individual artifact selection
- Selected material count

Example:

12 photos
8 artifacts
5 AI insights
3 reflections

Generate Canvas →

================================================

STEP 3 — Memory Canvas

Improve the notebook experience.

The current long document format may become overwhelming when users have many photos.

Explore alternative layouts:

Option 1:
Photo gallery sections

Example:

Chapter:
"Blue and White Ceramics"

[Photo Gallery]

↓

Reflection

↓

AI Connection


Option 2:
Card-based scrapbook layout

Similar to Milanote.

Option 3:
Timeline storytelling layout.


The UI should support different note structures.


================================================

Templates

Before creating notes, allow users to select templates:


Template 1:
Knowledge Organization

Purpose:
Users who want structured learning.

Structure:

Artifact
↓
Historical Context
↓
Technique
↓
Related Objects


Template 2:
Personal Story

Purpose:
Users who want emotional reflection.

Structure:

My Visit Story
↓
Favorite Objects
↓
Personal Thoughts
↓
Unexpected Discoveries


================================================

AI Interaction in Canvas

AI-generated content should be draggable.

Examples:

AI Cultural Connection Card

↓

Drag into Canvas


AI Question

↓

Drag into Canvas


AI Answer

↓

Save as reflection


AI should never automatically insert content.


================================================

AI Conversation Import

Support users who interacted with AI during museum visits.

Add:

Import AI Conversation


Users can:

- Upload chat history
- Paste conversation
- Convert voice conversation into text


AI analyzes:

- Questions asked
- User interests
- Important moments

Then generates memory blocks.


================================================

Text Editing

Design editing interaction for personal writing.

When selecting text:

Show floating toolbar:

- Font size
- Bold
- Italic
- Highlight
- Add comment
- Convert to AI suggestion


Similar interaction style:

Notion + Apple Notes.


================================================

Overall Design Principle:

The system should balance:

AI interpretation

AND

User personal meaning-making.


AI should act as:
- curator
- researcher assistant
- reflection partner

Not:
- automatic author.
