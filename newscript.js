const body = document.querySelector('body');

// List of button text patterns to exclude from darkening when completed
const DONE_BUTTON_EXCLUSIONS = [
    'Go to work',
    'End conversation'
];

// List of button text patterns to exclude from showing "(done)" text
const DONE_TEXT_EXCLUSIONS = [
    'End conversation',
    'Go to work'
];

// Dialogue database: Map pages to their dialogue entries
const dialogueDatabase = {
    'page1.html': {
        order: 1,
        text: 'It is the year 2035. You are a pathologist, a doctor specializing in diagnosing and treating diseases in patients. AI has made its way into everyday life; many jobs done entirely by humans 10 years ago are now assisted by AI.',
        visibleAt: [],
        part: 'Introduction'
    },
    'page2.html': {
        order: 2,
        text: 'This morning is like any other. You\'re taking the metro to work and reading the latest medical news on your phone. It\'s important that you\'re up-to-date with medical breakthroughs and advancements.',
        excludeFrom: ['page1.html'],
        part: 'Introduction'
    },
    'page3.html': {
        order: 3,
        text: '(Medical News Today Article)',
        excludeFrom: ['page1.html', 'page2.html'],
        part: 'Phone News'
    },
    'page4.html': {
        order: 4,
        text: '(WCCO CBS Minnesota Article)',
        excludeFrom: ['page1.html', 'page2.html','page3.html'],
        part: 'Phone News'
    },
    'page5.html': {
        order: 5,
        text: 'You\'re seeing articles like this almost everyday now, but it\'s not surprising. Your own hospital has just recently started to implement AI into your work, too.',
        excludeFrom: ['page1.html', 'page2.html','page3.html','page4.html'],
        part: '7AM - Arrival'
    },
    'page6.html': {
        order: 6,
        text: '(TRAIN INTERCOM - NOW ARRIVING: 4TH STREET) That\'s your stop. Time to get off.',
        excludeFrom: ['page1.html', 'page2.html','page3.html','page4.html','page5.html'],
        part: '7AM - Arrival'
    },
    'page7.html': {
        order: 7,
        text: 'As you step off the metro, you check the time: it\'s 7AM. You\'re early, and have some time to spare before clocking in.',
        excludeFrom: ['page1.html', 'page2.html','page3.html','page4.html','page5.html','page6.html'],
        part: '7AM - Arrival'
    },
    'page8.html': {
        order: 8,
        text: 'You look to your left and see your pathology assistant, who\'s probably on his way to work. Perhaps you could talk to him, and ask what he thinks of your hospital allowing AI in your work.',
        excludeFrom: ['page1.html', 'page2.html','page3.html','page4.html','page5.html','page6.html','page7.html'],
        part: '7AM - Arrival'
    },
    'page9.html': {
        order: 9,
        text: 'Looking to the right, you see a new coffee shop that\'s opened up, and a family friend who works in technology and closely with AI is grabbing his morning latte.',
        excludeFrom: ['page1.html', 'page2.html','page3.html','page4.html','page5.html','page6.html','page7.html','page8.html'],
        part: '7AM - Arrival'
    },
    'page10-1.html': {
        order: 10,
        text: 'You decide to turn left to approach your assistant, and he gives you a wave once he spots you in the crowd.',
        excludeFrom: ['page1.html', 'page2.html','page3.html','page4.html','page5.html','page6.html','page7.html','page8.html','page9.html'],
        part: 'Conversation with Assistant'
    },
    'page10-2.html': {
        order: 11,
        text: '> (Talk to your assistant) Oh, hey! It\'s good to see you so early. Have you seen the news lately? Looks like our hospital isn\'t the only one implementing AI in diagnostic pathology now.',
        excludeFrom: ['page1.html', 'page2.html','page3.html','page4.html','page5.html','page6.html','page7.html','page8.html','page9.html'],
        part: 'Conversation with Assistant'
    },
    'page10-2a.html': {
        order: 12,
        text: '> ("What do you think about AI being more involved in our work?") It\'s definitely great when it comes to helping us with the more monotonous, data-centric tasks like data management and image analysis. Makes everything way easier.',
        excludeFrom: ['page1.html', 'page2.html','page3.html','page4.html','page5.html','page6.html','page7.html','page8.html','page9.html'],
        part: 'Conversation with Assistant'
    },
    'page10-2b.html': {
        order: 13,
        text: 'But it can never replace working in a team like ours or conversing with patients. As long as the AI and its developers stick to those things, I don\'t have any problem with it.',
        excludeFrom: ['page1.html', 'page2.html','page3.html','page4.html','page5.html','page6.html','page7.html','page8.html','page9.html'],
        part: 'Conversation with Assistant'
    },
    'page10-3a.html': {
        order: 14,
        text: '> ("Do you have any concerns about AI in our field?") Patient privacy and AI bias for sure. The AI needs to be trained on lots of diverse patient data, or it’s not going to perform well, especially when it comes to patients who are underrepresented in medicine.',
        excludeFrom: ['page1.html', 'page2.html','page3.html','page4.html','page5.html','page6.html','page7.html','page8.html','page9.html'],
        part: 'Conversation with Assistant'
    },
    'page10-3b.html': {
        order: 15,
        text: 'As for patient privacy, there are some issues about the ethics and legality of sharing patient data, since the AI relies so heavily on patient data to function. Cyberattacks are also an issue too.',
        excludeFrom: ['page1.html', 'page2.html','page3.html','page4.html','page5.html','page6.html','page7.html','page8.html','page9.html'],
        part: 'Conversation with Assistant'
    },
    'page11.html': {
        order: 16,
        text: '> (End conversation.) Anyway, I\'ll see you at work. I\'ve gotta grab something from the store before I forget.',
        excludeFrom: ['page1.html', 'page2.html','page3.html','page4.html','page5.html','page6.html','page7.html','page8.html','page9.html','page10-1.html','page10-2.html','page10-2a.html','page10-2b.html','page10-3a.html','page10-3b.html'],
        part: 'Conversation with Assistant'
    },

};

// Helpers to persist which parts are expanded (session storage)
function _getExpandedPartsSet() {
    try {
        const raw = sessionStorage.getItem('dialoguePartsExpanded');
        const arr = raw ? JSON.parse(raw) : [];
        return new Set(arr);
    } catch (e) {
        return new Set();
    }
}

function _saveExpandedPartsSet(set) {
    try {
        const arr = Array.from(set);
        sessionStorage.setItem('dialoguePartsExpanded', JSON.stringify(arr));
    } catch (e) {
        // ignore storage errors
    }
}

function togglePartExpansion(partName, sectionEl) {
    const set = _getExpandedPartsSet();
    const isCollapsed = sectionEl.classList.contains('collapsed');
    if (isCollapsed) {
        sectionEl.classList.remove('collapsed');
        set.add(partName);
    } else {
        sectionEl.classList.add('collapsed');
        set.delete(partName);
    }
    _saveExpandedPartsSet(set);
}

// Populate the dialogue history modal with available dialogue entries,
// grouped by 'part' (entry.part). Sections are collapsible.
function populateDialogueHistory() {
    const contentDiv = document.getElementById('dialogueHistoryContent');
    if (!contentDiv) return;

    contentDiv.innerHTML = '';

    const currentPage = window.location.pathname.split('/').pop() || '';

    // Filter and sort entries
    const visibleEntries = Object.entries(dialogueDatabase)
        .filter(([page, entry]) => {
            const visibleAt = entry.visibleAt || [];
            const excludeFrom = entry.excludeFrom || [];
            if (excludeFrom.includes(currentPage)) return false;
            return visibleAt.length === 0 || visibleAt.includes(currentPage);
        })
        .sort((a, b) => a[1].order - b[1].order);

    // Group entries by part (use entry.part or fallback to 'Part 1')
    const groups = new Map();
    visibleEntries.forEach(([page, entry]) => {
        const part = entry.part || 'Part 1';
        if (!groups.has(part)) groups.set(part, []);
        groups.get(part).push({ page, entry });
    });

    const expandedSet = _getExpandedPartsSet();

    // Create UI for each part
    Array.from(groups.keys()).forEach((partName, idx) => {
        const items = groups.get(partName);

        const section = document.createElement('div');
        section.className = 'dialogue-history-section';

        // default collapsed unless explicit persisted state or first section
        if (!expandedSet.has(partName) && idx !== 0) {
            section.classList.add('collapsed');
        } else {
            // ensure expanded state persisted
            expandedSet.add(partName);
        }

        const header = document.createElement('div');
        header.className = 'part-header';
        header.textContent = partName;

        const meta = document.createElement('span');
        meta.className = 'meta';
        meta.textContent = `${items.length} item${items.length !== 1 ? 's' : ''}`;
        header.appendChild(meta);

        header.addEventListener('click', () => togglePartExpansion(partName, section));

        section.appendChild(header);

        const entriesWrap = document.createElement('div');
        entriesWrap.className = 'part-entries';

        items.forEach(({ page, entry }) => {
            const p = document.createElement('p');
            const link = document.createElement('a');
            link.href = '#';
            link.textContent = entry.order;
            link.onclick = (e) => {
                e.preventDefault();
                toggleDialogueHistory();
                fadeAndNavigate(page);
            };
            p.appendChild(link);
            p.appendChild(document.createTextNode(`. ${entry.text}`));
            entriesWrap.appendChild(p);
        });

        section.appendChild(entriesWrap);
        contentDiv.appendChild(section);
    });

    // Save any expanded default states (e.g., first section expanded)
    _saveExpandedPartsSet(expandedSet);
}

// Helpers to track visited pages (session storage)
function _getVisitedPagesSet() {
    try {
        const raw = sessionStorage.getItem('visitedPages');
        const arr = raw ? JSON.parse(raw) : [];
        return new Set(arr);
    } catch (e) {
        return new Set();
    }
}

function _saveVisitedPagesSet(set) {
    try {
        const arr = Array.from(set);
        sessionStorage.setItem('visitedPages', JSON.stringify(arr));
    } catch (e) {
        // ignore storage errors
    }
}

function markPageVisited(pageName) {
    const set = _getVisitedPagesSet();
    set.add(pageName);
    _saveVisitedPagesSet(set);
}

function isPageVisited(pageName) {
    return _getVisitedPagesSet().has(pageName);
}

function shouldExcludeFromDarkening(buttonText) {
    return DONE_BUTTON_EXCLUSIONS.some(exclusion => 
        buttonText.toLowerCase().includes(exclusion.toLowerCase())
    );
}

function shouldExcludeFromDoneText(buttonText) {
    return DONE_TEXT_EXCLUSIONS.some(exclusion => 
        buttonText.toLowerCase().includes(exclusion.toLowerCase())
    );
}

document.addEventListener('mousemove', (e) => {
    const x = (window.innerWidth / 2 - e.clientX) / 25;
    const y = (window.innerHeight / 2 - e.clientY) / 25;

    body.style.backgroundPosition = `calc(50% + ${x}px) calc(50% + ${y}px)`;
});

// Fade out and navigate to the next page
function fadeAndNavigate(url) {
    const body = document.querySelector('body');

    // Mark current page as visited
    const current = window.location.pathname.split('/').pop() || '';
    if (current) {
        markPageVisited(current);
    }

    function filenameOf(path) {
        try {
            const a = document.createElement('a');
            a.href = path;
            return a.pathname.split('/').pop();
        } catch (e) {
            return path.split('/').pop();
        }
    }

    const target = filenameOf(url) || '';

    const allowedPairs = [
        ['1startpage.html', 'page1.html'],
        ['page2.html', 'page3.html'],
        ['page4.html', 'page5.html']
    ];

    function isAllowedTransition(a, b) {
        return allowedPairs.some(pair => (pair[0] === a && pair[1] === b) || (pair[0] === b && pair[1] === a));
    }

    if (isAllowedTransition(current, target)) {
        body.classList.add('fade-out');
        setTimeout(() => { location.href = url; }, 500);
    } else {
        location.href = url;
    }
}

// Toggle dialogue history modal
function toggleDialogueHistory() {
    const modal = document.getElementById('dialogueHistoryModal');
    const backdrop = document.getElementById('dialogueHistoryBackdrop');
    
    if (modal && backdrop) {
        modal.classList.toggle('active');
        backdrop.classList.toggle('active');
        
        // Populate dialogue history when opening the modal
        if (modal.classList.contains('active')) {
            populateDialogueHistory();
        }
    }
}

// Update choice buttons to show "(done)" and darken if visited
function updateChoiceButtonsVisibility() {
    const buttons = document.querySelectorAll('.choice-buttons button');
    buttons.forEach(btn => {
        const originalText = btn.getAttribute('data-original-text') || btn.textContent;
        if (!btn.hasAttribute('data-original-text')) {
            btn.setAttribute('data-original-text', originalText);
        }
        
        // Extract the page from onclick attribute
        let targetPage = null;
        const onclickAttr = btn.getAttribute('onclick');
        if (onclickAttr && onclickAttr.includes("fadeAndNavigate('")) {
            const match = onclickAttr.match(/fadeAndNavigate\('([^']+)'\)/);
            if (match) targetPage = match[1];
        }
        
        if (targetPage && isPageVisited(targetPage)) {
            // Add (done) text unless in exclusion list
            if (!shouldExcludeFromDoneText(originalText)) {
                btn.textContent = originalText + ' (complete)';
            } else {
                btn.textContent = originalText;
            }
            // Only darken if not in exclusion list
            if (!shouldExcludeFromDarkening(originalText)) {
                btn.classList.add('done-button');
            }
        } else {
            btn.textContent = originalText;
            btn.classList.remove('done-button');
        }
    });
}

// Toggle choice modal (for Make A Choice)
function toggleChoiceModal() {
    const modal = document.getElementById('choiceModal');
    const backdrop = document.getElementById('choiceBackdrop');

    if (modal && backdrop) {
        modal.classList.toggle('active');
        backdrop.classList.toggle('active');
        
        // Update choice button labels when opening the modal
        if (modal.classList.contains('active')) {
            updateChoiceButtonsVisibility();
        }
    }
}

// Add fade-in class on load only for specific pages
document.addEventListener('DOMContentLoaded', () => {
    const fn = window.location.pathname.split('/').pop() || '';
    const allowedFadeInPages = new Set([
        '1startpage.html',
        'page1.html',
        'page3.html',
        'page5.html'
    ]);

    if (allowedFadeInPages.has(fn)) {
        document.body.classList.add('fade-in');
    }
});

document.addEventListener('wheel', (e) => {
    if (e.target && e.target.closest && e.target.closest('.choice-buttons')) {
        e.stopPropagation();
    }
}, { passive: true });

function savePreviousPage() {
    const currentPage = window.location.pathname.split('/').pop() || '';
    if (currentPage) {
        sessionStorage.setItem('previousPage', currentPage);
    }
}

function goToPreviousPage() {
    const previousPage = sessionStorage.getItem('previousPage');
    if (previousPage) {
        fadeAndNavigate(previousPage);
    } else {
        console.warn('No previous page stored.');
    }
}

document.addEventListener('DOMContentLoaded', () => {
    savePreviousPage();
}, { once: true });