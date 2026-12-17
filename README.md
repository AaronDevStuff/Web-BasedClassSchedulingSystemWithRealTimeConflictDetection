# Web-Based Class Scheduling System is a research project.

## Features
To be placed

## Changelogs:


### Version 1.01.2
added saving and loading for schedules
added switching to different schedules
added schedule conflict detection and temporary connection using card notif overlays
added the permenant card so when dragging and dropping it doesn't require reloading the page

fixed overflowing issue when side panel cannot be scrolled
fixed drag and drop sometimes breaking when discarding the card

probably the last version before branching to Version 1.02.0

### Version 1.01.1
added schedulebox
added generated time rows and day columns
added drag and drop feature
added grid snapping when drag and drop inside schedule box

### Version 1.01.0

added navbar
added side navbar
added navbar that has universal access across all pages. (cross pages support)
added basic UI for schedule manager html
added card notification system
 - no need to change html or css
 - edits can be made in cardOverlay.json
 - linking functions can be edited in cardOverlayFunctions
 - responsive UI
 - cross pages support

added teacher listing system
 - added add teacher button, utilizing card notification system
 - added teacher card displayability
 - cross pages support

added temporary data store for cross pages support
  - teacher listing system can now be saved, when refreshing or switching webpage no longer removes the data
  - teacher listing can now be loaded

added delete button for debug
 - during testing, when pressed it clears all data.

