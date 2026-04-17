# Todo Card Application

A modern, interactive todo card management application built with vanilla HTML, CSS, and JavaScript. Manage your tasks with priority levels, due dates, and status tracking.

## Features

✅ **Task Management**
- Create and display todo cards with title and description
- Edit task details including title, description, priority, and due date
- Delete tasks with a single click
- Mark tasks as complete with a checkbox

📅 **Date & Time Tracking**
- Set and display due dates
- Automatic calculation of days remaining until due date
- Dynamic "time left" indicator (shows in orange for upcoming tasks, red for overdue)
- Last updated timestamp with human-readable format (e.g., "2 hours ago")

🎯 **Priority System**
- Three priority levels: Low, Medium, High
- Color-coded priority indicators:
  - 🔴 Red - High Priority
  - 🟡 Yellow - Medium Priority
  - ⚪ White - Low Priority

📊 **Status Management**
- Track task status with dropdown selection
- Options: Pending, In Progress, Done
- Visual feedback for completed tasks (strikethrough text)

🏷️ **Organization**
- Assign multiple tags to tasks (e.g., Design, Website, UI/UX)
- Quick identification of task categories

## Project Structure

```
.
├── index.html       # HTML structure and form elements
├── style.css        # Styling and responsive design
├── script.js        # JavaScript functionality and interactivity
└── icon/            # SVG and image assets
    ├── flat-color-icons--calendar.svg
    ├── glyphs-poly--hourglass-50.svg
    ├── uil--edit.png
    └── proicons--cancel.png
```

## How to Use

1. **Open the Application**
   - Open `index.html` in your web browser

2. **View Task Details**
   - The default task displays: "Build a website"
   - See priority, due date, and time remaining at a glance

3. **Change Task Status**
   - Use the status dropdown to change between: Pending, In Progress, Done

4. **Edit a Task**
   - Click the **Edit** button
   - Modify title, description, priority, or due date
   - Click **Save** to apply changes or **Cancel** to discard

5. **Delete a Task**
   - Click the **Delete** button to remove the task

6. **Mark as Complete**
   - Check the **Mark as Complete** checkbox
   - Completed tasks show with strikethrough text

## Key JavaScript Functions

- `edit()` - Enter edit mode and display the edit form
- `save()` - Save edited task details and update the display
- `cancel()` - Cancel editing and return to view mode
- `updateDotColor()` - Update priority indicator color
- `formatDate()` - Convert date format to readable format
- `updateDaysLeft()` - Calculate and display days remaining
- `getTimeAgoString()` - Generate human-readable timestamp

## Technologies Used

- **HTML5** - Semantic markup and form elements
- **CSS3** - Flexbox layout and modern styling
- **JavaScript (Vanilla)** - No frameworks, pure DOM manipulation

## Browser Compatibility

Works with all modern browsers supporting ES6 JavaScript and CSS Flexbox:
- Chrome/Edge 60+
- Firefox 55+
- Safari 12+

## Future Enhancements

- Local storage to persist tasks between sessions
- Multiple task cards management
- Drag-and-drop priority reordering
- Task filtering and search
- Dark mode support
- Mobile responsive design improvements

---

**Version:** 1.0  
**Last Updated:** April 2026
