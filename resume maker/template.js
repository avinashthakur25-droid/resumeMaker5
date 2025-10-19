// Function to get URL parameters
function getQueryParam(param) {
  const urlParams = new URLSearchParams(window.location.search);
  return urlParams.get(param);
}

// Function to highlight selected template
function highlightTemplate(templateId) {
  const section = document.getElementById(templateId);
  if (section) {
    section.style.border = "2px solid #0d47a1";
    section.style.backgroundColor = "#e0f7fa";
  }
}

// Main code
document.addEventListener('DOMContentLoaded', () => {
  // Get selected template from URL
  const selectedTemplate = getQueryParam('template');
  
  // Highlight the selected template, if any
  if (selectedTemplate) {
    highlightTemplate(selectedTemplate);
  }
  
  // Add event listeners to template sections/buttons
  document.querySelectorAll('.button').forEach(btn => {
    btn.addEventListener('click', (e) => {
      // Optionally, get the template type from data attribute or URL
      const templateType = e.target.closest('section').id;
      
      // Redirect to form.html with template param
      window.location.href = `form.html?template=${templateType}`;
    });
  });
});
