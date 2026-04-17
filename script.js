  const editBtn = document.querySelector(".edit");
  const card = document.querySelector(".card");
  const cancelBtn = document.getElementById("cancel-btn");
  const saveBtn = document.getElementById("save-btn");

  const editForm = document.querySelector(".edit-form");

  const title = document.getElementById("title");
  const desc = document.getElementById("description")
  const priority = document.getElementById("priority");
  const dateEl = document.querySelector(".meta span");
  const due = document.getElementById("due");

  // Inputs
  const inputTitle = document.getElementById("edit-title");
  const inputDesc = document.getElementById("edit-desc");
  const inputPriority = document.getElementById("edit-priority");
  const inputDate = document.getElementById("edit-date");

  // Track last update time and completion status
  let lastUpdated = new Date();
  let isCompleted = false;
  let updateIntervalId = null;

  
  const completeCheckbox = document.getElementById("complete-checkbox");
  const statusSelect = document.getElementById("status-select");
  const dot = document.querySelector(".dot");

  // Update dot color based on priority for indicator
  const updateDotColor = () => {
    const priorityText = priority.textContent;
    if (priorityText.includes("Medium")) {
      dot.style.backgroundColor = "yellow";
    } else if (priorityText.includes("Low")) {
      dot.style.backgroundColor = "white";
    } else if (priorityText.includes("High")) {
      dot.style.backgroundColor = "red";
    }
  };

  // Format date from YYYY-MM-DD to "Month DD, YYYY"
  const formatDate = (dateString) => {
    const date = new Date(dateString + 'T00:00:00');
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return date.toLocaleDateString('en-US', options);
  };

  // Calculate days left and update display
  const updateDaysLeft = (dateString) => {
    const dueDate = new Date(dateString + 'T00:00:00');
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const timeDiff = dueDate - today;
    const daysLeft = Math.ceil(timeDiff / (1000 * 3600 * 24));
    
    const timeLeftEl = document.querySelector(".time-left");
    if (daysLeft > 0) {
      timeLeftEl.innerHTML = daysLeft + " day" + (daysLeft > 1 ? "s" : "") + " left";
      timeLeftEl.style.color = "#f97316";
    } else if (daysLeft === 0) {
      timeLeftEl.innerHTML = "Due today";
      timeLeftEl.style.color = "#f97316";
    } else {
      timeLeftEl.innerHTML = "Overdue by " + Math.abs(daysLeft) + " day" + (Math.abs(daysLeft) > 1 ? "s" : "");
      timeLeftEl.style.color = "red";
    }
  };

  // Format time ago string
  const getTimeAgoString = (date) => {
    const now = new Date();
    const seconds = Math.floor((now - date) / 1000);
    
    if (seconds < 60) return "Just now";
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return minutes + " minute" + (minutes > 1 ? "s" : "") + " ago";
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return hours + " hour" + (hours > 1 ? "s" : "") + " ago";
    const days = Math.floor(hours / 24);
    return days + " day" + (days > 1 ? "s" : "") + " ago";
  };

  // Update the "Last updated" text
  const updateLastUpdatedDisplay = () => {
    const updatedDiv = document.querySelector(".updated");
    updatedDiv.innerHTML = "Last updated " + getTimeAgoString(lastUpdated);
  };

  // Enter Edit Mode
  const edit = () => {
  
    editForm.style.display = "block"
    card.style.display = "none"

    // Pre-fill inputs
    inputTitle.value = title.innerHTML;
    inputDesc.value = desc.innerHTML;
    inputDate.value = due.innerHTML; // optional default
    
  };

  // Cancel Edit
const cancel = () => {
    editForm.style.display = "none"
    card.style.display = "block"
  };

  // Save Changes
  const save = () => {
    // Update UI
    title.innerHTML = inputTitle.value;
    desc.innerHTML = inputDesc.value;

    // Update priority
    priority.textContent=  inputPriority.value + " Priority";
    // priority.textContent = priority.charAt(0).toUpperCase() + priority.slice(1);

    priority.className = "priority " + priority;

    // Update dot color
    updateDotColor();

    // Update date
    due.innerHTML = "Due: " + formatDate(inputDate.value);
    updateDaysLeft(inputDate.value);

    // Update last updated time
    lastUpdated = new Date();
    updateLastUpdatedDisplay();

    // Hide form
   editForm.style.display = "none"
    card.style.display = "block"


  };

  // Initialize days left on page load
  const parseDateFromText = (dateText) => {
    // Extract date from "Due: April 30, 2026" format
    const dateStr = dateText.replace("Due: ", "");
    const date = new Date(dateStr);
    return date.toISOString().split('T')[0]; // Convert to YYYY-MM-DD
  };

  // Handle task completion
  const markAsComplete = () => {
    isCompleted = true;
    const timeLeftEl = document.querySelector(".time-left");
    timeLeftEl.innerHTML = "Complete";
    statusSelect.value = "Done";
    
    // Add completed styling to title and description
    title.classList.add("completed");
    desc.classList.add("completed");
    
    // Stop the update interval
    if (updateIntervalId) {
      clearTimeout(updateIntervalId);
    }
  };

  // Handle task uncomplete
  const markAsIncomplete = () => {
    isCompleted = false;
    const dueText = due.innerHTML;
    const dateString = parseDateFromText(dueText);
    updateDaysLeft(dateString);
    
    // Remove completed styling from title and description
    title.classList.remove("completed");
    desc.classList.remove("completed");
    
    // Restart the update interval
    scheduleNextUpdate();
  };

  // Schedule next update for "Last updated" text
  let scheduleNextUpdate = () => {
    if (!isCompleted) {
      const randomDelay = Math.floor(Math.random() * 30000) + 30000; // 30-60 seconds
      updateIntervalId = setTimeout(() => {
        updateLastUpdatedDisplay();
        scheduleNextUpdate();
      }, randomDelay);
    }
  };

  window.addEventListener('DOMContentLoaded', () => {
    const dueText = due.innerHTML;
    const dateString = parseDateFromText(dueText);
    updateDaysLeft(dateString);
    updateLastUpdatedDisplay();
    updateDotColor();
    
    // Start the update loop
    scheduleNextUpdate();

    // Add event listener to checkbox
    completeCheckbox.addEventListener("change", () => {
      if (completeCheckbox.checked) {
        markAsComplete();
      } else {
        markAsIncomplete();
      }
    });
  });
