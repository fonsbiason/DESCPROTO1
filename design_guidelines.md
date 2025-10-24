# Ecosina Grocery Tracker - Design Guidelines

## Design Approach
**Reference-Based**: Exact recreation of provided design assets with pink accent color scheme and green wave aesthetic patterns.

## Core Visual Identity

### Brand Elements
- **Logo**: "Ecosina" text prominently displayed at top of page
- **Primary Accent**: Pink/rose color (as shown in modal designs)
- **Background**: Green wave pattern design - must be consistent with original reference images
- **Overall Aesthetic**: Clean, modern grocery tracking interface with organic wave patterns

## Layout System

### Spacing & Grid
- Use Tailwind spacing units: primarily 2, 4, 6, and 8 for consistent rhythm
- Main grocery list: Grid layout with preset positions for up to 6 items maximum on main view
- Empty state: Centered text when no items exist
- Bottom spacing: Generous padding at page bottom for comfortable viewing

### Component Positioning
- **Header**: Ecosina branding visible at top
- **Action Buttons**: "Scan" and "Self Input" buttons positioned next to the displayed list (not above)
- **Suggested Items**: Section below main list with product cards in grid layout
- **Dynamic Layout**: Proportions adjust based on item count (0-6 items), with preset grid positions that show/hide based on entries

## Typography

### Hierarchy
- **H1 (Ecosina Logo)**: Large, prominent brand text
- **Section Headers**: "My Grocery List", "Suggested Items" - medium weight
- **Item Names**: Clear, readable size within list cards
- **Categories**: Smaller, subtle text for organization
- **Empty State Message**: Medium size, centered

## Component Library

### Modal Overlays
1. **Self Input Modal** (Pink themed):
   - Blurred background overlay
   - Input field for item name
   - Category dropdown selector (7 options: Fruit, Vegetable, Meat, Seafood, Dairy, Processed, Grain) - styled exactly like reference image
   - Quantity changer controls (+ and - buttons)
   - Submit/Cancel actions

2. **See All Modal**:
   - Full list view with all items
   - Checkboxes for each item
   - Quantity displays
   - Category organization maintained

### List Items
- Card-based design for each grocery item
- Checkbox on left for completion
- Item name and category clearly displayed
- Quantity indicator
- Auto-remove functionality when checked
- Organized by category

### Action Buttons
- "Scan" button: Camera/QR code scanning trigger
- "Self Input" button: Opens manual entry modal
- "See All" button: Expands to full list view
- Pink accent styling matching modal design

### Suggested Items Cards
- Product image placeholder
- Category label
- Item name
- Quantity controls (+ and -)
- "Add" button to insert into list

## Interaction Patterns

### List Management
- Start with empty list state
- Display up to 6 items on main page in preset grid positions
- Category-based automatic sorting
- Checked items auto-remove from list
- Smooth transitions when items are added/removed

### Modal Behavior
- Background blur when modal is active
- Click outside or cancel to close
- Form validation for required fields

## Images
No hero image required. Product images used only in "Suggested Items" section as small card thumbnails showing grocery products relevant to each category.

## Accessibility
- Clear checkbox states
- Readable text contrast against pink/green backgrounds
- Touch-friendly button sizes for mobile interaction
- Keyboard navigation support for modals