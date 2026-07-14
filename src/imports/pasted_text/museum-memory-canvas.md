Design a desktop AI museum post-visit memory platform called "Museum Memory Canvas".

Product concept:
A research-oriented AI workspace that helps users revisit, understand, organize, and reflect on their museum visits after leaving the museum.

The problem:
Many visitors take many photos during museum visits but rarely revisit them afterward. This platform transforms scattered museum photos into an organized personal memory archive with AI-assisted recognition, contextual explanation, and reflective storytelling.

Important design philosophy:
AI should assist users, not replace their thinking.
Avoid making this look like a generic AI chatbot.
The product should feel like a museum archive, research workspace, and creative reflection tool.

Platform:
- Desktop application
- Mac-style interface
- Design size: 1440 x 900 px
- Three-column layout
- Professional UX research prototype

Visual style:
- Minimal grayscale interface
- Neutral museum/archive feeling
- White, light gray, dark gray tones
- Only one accent color: muted teal
- Teal is only used for AI-related actions, suggestions, confirmations, and active states
- Clean typography
- Calm, thoughtful, academic atmosphere
- Avoid gradients
- Avoid futuristic AI visuals
- Avoid excessive rounded cards
- Avoid colorful dashboards

Overall layout:

Top navigation bar (56px):
- Breadcrumb: Back to Visits / Current Museum Visit
- Current visit title
- Save Draft button
- Export button

Left sidebar (220px):
Fixed navigation:
- Overview
- Workspace
- Reflect
- Memory Canvas
- Settings

Main workspace:
Adaptive content area.

Right panel:
A contextual inspector panel (320-380px)
Only appears when an item is selected.
It should not permanently occupy the screen.

Core user flow:

1. Create Museum Visit
2. Import photos
3. AI recognizes exhibits and organizes information
4. User reviews and confirms AI suggestions
5. User explores exhibit context
6. AI helps users reflect on the visit
7. Generate editable memory canvas
8. Export personal museum memory

Create these three key screens:

-------------------------------------

SCREEN 1: Import Visit

Purpose:
Help users start organizing a museum visit.

Layout:
A clean import workspace.

Components:
- Museum visit information card:
  - Museum name
  - Visit date
  - Exhibition name
  - Location

- Large drag-and-drop photo upload area

- Imported photo list:
  - Thumbnail
  - Filename
  - Timestamp
  - Selection checkbox

- AI recognition button:
  "Start AI Recognition"

Show AI processing states:
- Uploading
- Recognizing exhibits
- Extracting museum labels
- Organizing memories

Keep this screen simple and welcoming.

-------------------------------------

SCREEN 2: Workspace / Review & Organize

This is the core screen.

Purpose:
Help users understand what AI found and verify information.

Layout:
Three-column workspace.

Left:
Photo and artifact organization area.

Show:
- Original photos
- AI grouped artifacts
- Museum exhibit categories

Each artifact card contains:
- Image
- Exhibit name
- Confidence indicator
- Status icon

Use three AI states:

Confirmed:
✓ Recognized and verified

Needs review:
△ AI suggestion requiring confirmation

Unknown:
? Unable to identify

Middle:
Review workspace.

Show:
"Before AI organization" vs "After AI organization"

Before:
Raw photo collection:
- IMG_001
- IMG_002
- IMG_003

After:
AI suggested groups:
- Ancient Chinese Ceramics
- Buddhist Sculpture
- Royal Collection

Right:
Context Inspector panel.

When selecting an artifact show:

Exhibit information:
- Artifact name
- Museum label
- Historical background
- Related themes

Source layers:
1. Museum label
2. Museum source/database
3. AI summary
4. AI inference
5. User memory

Important:
AI explanations must show their sources.
Do not make AI output look like a black box.

Include:
- Accept suggestion
- Edit
- Ignore
- Undo AI organization

-------------------------------------

SCREEN 3: Memory Canvas / Reflection Workspace

Purpose:
Transform museum experience into a personal reflection.

Layout:
Creative but structured workspace.

Main area:
Editable memory canvas.

Include:

- Selected museum photos
- Exhibit cards
- AI-generated timeline
- Personal notes
- Reflection cards

Example sections:

"My museum journey"

"Objects that caught my attention"

"What I learned"

"My personal reflection"

AI reflection assistant:

A small side conversation panel.

Important:
AI should ask reflective questions rather than directly writing everything.

Examples:
- "Why did this object attract your attention?"
- "What connection do you see between these exhibits?"
- "Would you like to add your own memory?"

Canvas editing:
Users can:
- Move cards
- Edit text
- Add notes
- Delete AI suggestions

Export:
- Export Memory Book
- Save Visit

-------------------------------------

Interaction principles:

- Every AI-generated suggestion must be editable.
- Show AI confidence and sources.
- Preserve user ownership of memories.
- Use progressive disclosure:
  simple overview first, detailed information when requested.

Do not create:
- AI assistant avatar
- Large chat-first interface
- Social community features
- Real-time museum guide
- Generic productivity dashboard

The final design should feel like:
"A personal museum research notebook enhanced by AI."