// --------------------------
// ELEMENTS
// --------------------------
const leftTab = document.getElementById('left-tab');
const rightTab = document.getElementById('right-tab');
const leftPanel = document.getElementById('left-panel');
const rightPanel = document.getElementById('right-panel');
const leftClose = document.getElementById('left-close');
const rightClose = document.getElementById('right-close');

const taskTitle = document.getElementById('task-title');
const taskDescription = document.getElementById('task-description');
const assetList = document.getElementById('asset-list');

// Navbar icons
const homeIcon = document.getElementById('home-icon');
const settingsIcon = document.getElementById('settings-icon');
const notificationsIcon = document.getElementById('notifications-icon');
const profileIcon = document.getElementById('profile-icon');

// Floating action buttons
const helpFab = document.getElementById('help-fab');
const groupFab = document.getElementById('group-fab');
const eventFab = document.getElementById('event-fab');

// Submit button
const submitBtn = document.querySelector('.submit-task-btn');

// Templates
const assetTemplate = document.getElementById('asset-template').content;
const threadbuildAssetTemplate = document.getElementById('threadbuild-asset-template').content;
const inputAssetTemplate = document.getElementById('input-asset-template').content;
const displayAssetTemplate = document.getElementById('display-asset-template').content;

const journeyContent = document.getElementById('left-content');
const noticeContent = document.getElementById('right-content');

// --------------------------
// PANEL TOGGLE
// --------------------------
function openPanel(panel) { panel.setAttribute('aria-hidden', 'false'); }
function closePanel(panel) { panel.setAttribute('aria-hidden', 'true'); }

leftTab.addEventListener('click', () => openPanel(leftPanel));
rightTab.addEventListener('click', () => openPanel(rightPanel));
leftClose.addEventListener('click', () => closePanel(leftPanel));
rightClose.addEventListener('click', () => closePanel(rightPanel));

// --------------------------
// MODAL FUNCTIONALITY
// --------------------------
const modal = document.getElementById('icon-modal');
const modalBody = document.getElementById('modal-body');
const closeModal = document.querySelector('.close-modal');

function openModal(content) {
    modalBody.innerHTML = content;
    modal.style.display = 'block';
}

function closeModalFunc() {
    modal.style.display = 'none';
}

closeModal.addEventListener('click', closeModalFunc);

window.addEventListener('click', (event) => {
    if (event.target === modal) {
        closeModalFunc();
    }
});

// --------------------------
// ICON FUNCTIONALITY
// --------------------------
homeIcon.addEventListener('click', () => {
    const content = '<h2>Home Dashboard</h2><iframe src="index.html"></iframe>';
    openModal(content);
});

settingsIcon.addEventListener('click', () => {
    const content = '<h2>Settings Panel</h2><p>Here you can configure your preferences, account settings, and more.</p><ul><li>Change password</li><li>Update profile</li><li>Notification settings</li></ul>';
    openModal(content);
});

notificationsIcon.addEventListener('click', () => {
    const content = '<h2>Notifications</h2><p>You have 3 new notifications:</p><ul><li>Task deadline approaching</li><li>New message from team</li><li>System update available</li></ul>';
    openModal(content);
});

profileIcon.addEventListener('click', () => {
    const content = '<h2>User Profile</h2><p>Welcome to your profile page.</p><p>Name: User R</p><p>Email: user@example.com</p><p>Role: Student</p>';
    openModal(content);
});

// Floating action buttons
helpFab.addEventListener('click', () => {
    const content = '<h2>Help Center</h2><p>Need assistance? Here are some common topics:</p><ul><li>How to submit tasks</li><li>Using the asset builder</li><li>Contact support</li></ul>';
    openModal(content);
});

groupFab.addEventListener('click', () => {
    const content = '<h2>Group Management</h2><p>Manage your groups and collaborations.</p><ul><li>Create new group</li><li>Invite members</li><li>View group activities</li></ul>';
    openModal(content);
});

eventFab.addEventListener('click', () => {
    const content = '<h2>Event Calendar</h2><p>Upcoming events:</p><ul><li>Project deadline: Tomorrow</li><li>Team meeting: Next week</li><li>Workshop: Next month</li></ul>';
    openModal(content);
});

// --------------------------
submitBtn.addEventListener('click', () => {
    alert('Task submitted successfully!');
});

// --------------------------
// LOAD JSON DATA
// --------------------------
// NOTE: Assuming 'data.json' exists in the same directory and contains the required JSON structure.
// If using the official link, replace 'data.json' with: 
// 'https://dev.deepthought.education/assets/uploads/files/files/others/ddugky_project.json'
fetch('data.json') 
  .then(res => res.json())
  .then(data => {
      // Assuming we only care about the first task in the project for this page
      const task = data.tasks[0];

      // --- TASK HEADER ---
      taskTitle.textContent = task.task_title;
      taskDescription.textContent = task.task_description;

      // --- JOURNEY BOARD CONTENT (Learning Outcomes) ---
      journeyContent.innerHTML = ''; 
      if (data.learning_outcomes && data.learning_outcomes.length > 0) {
          data.learning_outcomes.forEach(item => {
              const itemDiv = document.createElement('div');
              itemDiv.classList.add('panel-item');
              itemDiv.innerHTML = `<h4>Learning Outcome</h4><p>${item}</p>`;
              journeyContent.appendChild(itemDiv);
          });
      } else {
          journeyContent.innerHTML = '<div class="placeholder">No journey items available.</div>';
      }

      // --- NOTICE BOARD CONTENT ---
      noticeContent.innerHTML = '<div class="placeholder">No new notices available.</div>'; 

      // --- ASSETS ---
      assetList.innerHTML = '';
      task.assets.forEach(asset => {
          const card = assetTemplate.cloneNode(true);
          const cardBody = card.querySelector('.card-body');

          // Fill in card info
          card.querySelector('.asset-title').textContent = asset.asset_title;
          card.querySelector('.asset-tag').textContent = asset.asset_type.split('_')[0].toUpperCase(); 

          // Remove the original standard content elements as we might replace them with custom templates
          const assetDescriptionElement = card.querySelector('.asset-description');
          const mediaContainer = card.querySelector('.asset-media');
          const interactContainer = card.querySelector('.asset-interact');
          
          // Remove placeholders from card body
          cardBody.innerHTML = ''; 


          // --- CUSTOM STRUCTURES IMPLEMENTATION ---

          if (asset.asset_content_type === 'threadbuilder') {
              // 1. THREADBUILDER: Uses the dedicated complex template
              const customContent = threadbuildAssetTemplate.cloneNode(true);

              customContent.querySelector('.desc-text').innerHTML = "<strong>Description:</strong> " + asset.asset_description ;
              
              const actionBar = customContent.querySelector('.action-bar');
              const saveBtn = document.createElement('button');
              saveBtn.textContent = "Save";
              saveBtn.classList.add('submit-task-btn'); 
              actionBar.appendChild(saveBtn);
              
              saveBtn.addEventListener('click', () => {
                  alert(`Content for ${asset.asset_title} saved locally! (Threadbuilder)`);
              });
              
              // Simple Toggle Logic for Thread A section
              const threadHeader = customContent.querySelector('.thread-header');
              const threadBody = customContent.querySelector('.thread-body');
              const arrowIcon = customContent.querySelector('.thread-header .arrow-icon');
              
              // Start Thread A expanded
              threadHeader.addEventListener('click', () => {
                  const isHidden = threadBody.style.display === 'none';
                  threadBody.style.display = isHidden ? 'block' : 'none';
                  arrowIcon.style.transform = isHidden ? 'rotate(0deg)' : 'rotate(180deg)';
              });

              cardBody.appendChild(customContent);
          } 
          
          else if (asset.asset_content_type === 'article' && asset.asset_type === 'input_asset') {
              // 2. INPUT ARTICLE: Uses rich-text editor mockup (e.g., Structure your Pointers)
              const customContent = inputAssetTemplate.cloneNode(true);

              customContent.querySelector('.desc-text').innerHTML = "<strong>Description:</strong>" + asset.asset_description ;
              
              const contentTextarea = customContent.querySelector('.editor-content');
              const actionBar = customContent.querySelector('.action-bar');
              
              const saveBtn = document.createElement('button');
              saveBtn.textContent = "Save";
              saveBtn.classList.add('submit-task-btn'); 
              saveBtn.style.marginTop = '15px';
              saveBtn.style.alignSelf = 'flex-end';
              actionBar.style.display = 'flex';
              actionBar.style.justifyContent = 'flex-end';
              actionBar.appendChild(saveBtn);

              saveBtn.addEventListener('click', () => {
                  alert(`Content for ${asset.asset_title} saved locally! (Input Article)`);
              });
              
              cardBody.appendChild(customContent);
          } 
          
          else if (asset.asset_content_type === 'article' && asset.asset_type === 'display_asset') {
              // 3. DISPLAY ARTICLE: Uses collapsible sections (e.g., 4SA Method)
              const customContent = displayAssetTemplate.cloneNode(true);
              customContent.querySelector('.desc-text').innerHTML = "<strong>Description:</strong> <strong>" + asset.asset_description + "</strong>";
              
              // Simple Toggle Logic for sections in the Display Asset
              customContent.querySelectorAll('.expandable-section').forEach(section => {
                  const header = section.querySelector('.section-header');
                  const body = section.querySelector('.section-body');
                  const arrow = section.querySelector('.arrow-icon');

                  header.addEventListener('click', () => {
                      const isHidden = body.style.display === 'none';
                      body.style.display = isHidden ? 'block' : 'none';
                      arrow.style.transform = isHidden ? 'rotate(0deg)' : 'rotate(180deg)';
                  });

                  // Initial State setup (Introduction is open, Thread A is closed)
                  if (header.dataset.id === '1') {
                      arrow.style.transform = 'rotate(0deg)'; // expanded
                      body.style.display = 'block';
                  } else {
                      arrow.style.transform = 'rotate(180deg)'; // collapsed
                      body.style.display = 'none';
                  }
              });
              
              cardBody.appendChild(customContent);
          }

          else {
              // 4. DEFAULT/VIDEO: Use the standard structure and the video fix
              // Restore the standard elements to the card body
              cardBody.appendChild(assetDescriptionElement); 
              cardBody.appendChild(mediaContainer);
              cardBody.appendChild(interactContainer);
              
              assetDescriptionElement.innerHTML = "<strong>Description:</strong> " + asset.asset_description ;
              
              // --- Video Logic (With the Wrapper Fix) ---
              if (asset.asset_content_type === 'video' && asset.asset_content.trim() !== '') {
                  
                  const wrapper = document.createElement('div');
                  wrapper.classList.add('asset-video-wrapper');

                  const iframe = document.createElement('iframe');
                  iframe.src = asset.asset_content.trim();
                  
                  iframe.frameBorder = "0";
                  iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
                  iframe.allowFullscreen = true;

                  wrapper.appendChild(iframe);
                  mediaContainer.appendChild(wrapper);
              }

              // If no media, ensure the description takes full width
              if(asset.asset_content.trim() === '') {
                  mediaContainer.style.display = 'none';
              }
          }

          // --- Universal Toggle Logic (Applies to all cards) ---
          
          // Note: We need to re-fetch the toggle elements because we are using cloneNode(true)
          const currentCard = card.querySelector('.asset-card');
          const toggleBtn = currentCard.querySelector('.card-toggle');
          const currentCardBody = currentCard.querySelector('.card-body');
          const cardHead = currentCard.querySelector('.card-head');


          toggleBtn.addEventListener('click', (e) => {
              e.stopPropagation(); // Prevent card head click from firing twice
              const expanded = toggleBtn.getAttribute('aria-expanded') === 'true';
              toggleBtn.setAttribute('aria-expanded', !expanded);
              currentCardBody.hidden = expanded;
          });
          
          cardHead.addEventListener('click', () => {
              // Trigger the toggle button click when the header is clicked
              toggleBtn.click();
          });

          // Set initial state to collapsed for all cards
          currentCardBody.hidden = true;
          toggleBtn.setAttribute('aria-expanded', 'false');


          assetList.appendChild(card);
      });

  })
  .catch(err => console.error('Error loading JSON:', err));