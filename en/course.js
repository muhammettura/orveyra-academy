const course = {
  "modules": [
    "Research and UX in advertising",
    "Interface design and visual direction",
    "Frontend development for designers",
    "No-code, optimisation and launch"
  ],
  "lessons": [
    {
      "n": 1,
      "m": 0,
      "name": "The web as a medium",
      "title": "The web as a medium",
      "lead": "What would persuade a visitor who has just watched the ORVEYRA trailer to try the planner?",
      "parts": [
        [
          "Key idea",
          "A poster has fixed dimensions. A visitor can resize a page, skip the first screen or block an image. Keep the promise in HTML. A campaign carries that promise from an advert to a landing page, an action and a confirmation."
        ],
        [
          "Inside ORVEYRA",
          "A student has a lecture and a photo shoot on Wednesday. Show the free time between them before offering an application. Count a visit to the form separately from a confirmed response."
        ]
      ],
      "code": "<!-- ORVEYRA · The web as a medium -->\n<main>\n <h1>ORVEYRA at the start of the day</h1>\n <a href=\"#day\">View Wednesday’s plan ↓</a>\n <section id=\"day\">\n  <h2>Wednesday</h2>\n  <p>10:00 · Lecture<br>14:00 · Photo shoot</p>\n </section>\n</main>",
      "task": "Write a headline for a student and make the link describe what the next section shows. Define a conversion rate.",
      "check": "Divide unique applicants by visitors for the same period and channel. For example, 16 out of 200 is 8%.",
      "quiz": [
        "What measures recruitment most directly?",
        [
          "The share of visitors who completed the application",
          "The number of images on the page",
          "The height of the banner"
        ],
        "Opening a form does not establish that someone finished it."
      ],
      "ref": 1
    },
    {
      "n": 2,
      "m": 0,
      "name": "Audience research and UX",
      "title": "Audience research and UX",
      "lead": "Can a student reach a shoot after class?",
      "parts": [
        [
          "Key idea",
          "Build a persona from interviews about recent decisions. In a journey map record the action, expectation, obstacle and outcome at each step. Compare the same task across competitors. Group information by what people want to do and test labels before adding styling."
        ],
        [
          "Inside ORVEYRA",
          "In University compare a calendar with a list. Give two people the same date to find, record time and confusion, then check whether empty days look like loading errors."
        ]
      ],
      "code": "<!-- ORVEYRA · Audience research -->\n<h2>ORVEYRA · Schedule</h2>\n<ol>\n <li>Open “University”</li>\n <li>Choose Wednesday</li>\n <li>Check when class ends</li>\n</ol>\n<details><summary>Thursday</summary>\n No classes today\n</details>",
      "task": "Describe the three steps in the example and add an empty-day message that makes sense without context.",
      "check": "Ask someone unfamiliar with the layout to explain what happened on Thursday.",
      "quiz": [
        "Which observation belongs in a journey map?",
        [
          "A student cannot find the class time until signing in",
          "The colour codes of the logo",
          "The weight of a font file"
        ],
        "A journey map connects actions to obstacles."
      ],
      "ref": 15
    },
    {
      "n": 3,
      "m": 0,
      "name": "Prototypes and accessibility",
      "title": "Prototypes and accessibility",
      "lead": "Can someone capture an idea before deciding on a time?",
      "parts": [
        [
          "Key idea",
          "A wireframe maps the headings, controls and action. Link rough screens to test a low-fidelity prototype. Dense pages can suggest an F-shaped reading path. A simpler hero may suggest a Z. Verify either idea through observation."
        ],
        [
          "Inside ORVEYRA",
          "Planner needs a title but can accept an unscheduled task. Labels, visible focus, logical tab order and a specific error make this possible with a keyboard."
        ]
      ],
      "code": "<!-- ORVEYRA · Prototyping -->\n<h2>New task</h2>\n<fieldset>\n <label>Title * <input required id=\"title\"></label>\n <p><label>Time <input type=\"time\"></label></p>\n <button type=\"button\">Check draft</button>\n <output></output>\n</fieldset>\n<script>\nconst title = document.querySelector(\"#title\")\ndocument.querySelector('button').onclick = () => {\n if (!title.reportValidity()) return\n document.querySelector('output').textContent =\n  title.value\n}\n</script>",
      "task": "Try an empty title, then enter only a title. Add an optional date and draw the before and after screens.",
      "check": "Tab reaches each control. Only a missing title blocks the preview. The draft stays inside this exercise.",
      "quiz": [
        "What can test a journey before the artwork is ready?",
        [
          "Connected wireframes",
          "A finished photograph",
          "A font licence"
        ],
        "An early prototype exposes missing steps while changes are cheap."
      ],
      "ref": 4
    },
    {
      "n": 4,
      "m": 0,
      "name": "Microinteractions",
      "title": "Microinteractions",
      "lead": "How does a person know a Mandala action is complete?",
      "parts": [
        [
          "Key idea",
          "Plan a trigger, a visible result and a way to undo the change. Motion can guide attention in an advert. Onboarding should explain one useful action and allow dismissal. A progress count can motivate practice if it represents completed work."
        ],
        [
          "Inside ORVEYRA",
          "A short colour transition accompanies a label and a pressed state. People who prefer reduced motion still see the result. The opening Orbit animation serves a separate purpose."
        ]
      ],
      "code": "<!-- ORVEYRA · Microinteractions -->\n<style>\nbutton[aria-pressed=true]{background:#375A47;color:white}\n@media(prefers-reduced-motion:no-preference){\n button{transition:background .18s}\n}\n</style>\n<h2>Career · Mandala</h2>\n<button aria-pressed=\"false\">Check the lights</button>\n<script>\nconst b = document.querySelector('button')\nb.onclick = () => {\n const done = b.getAttribute('aria-pressed') !== 'true'\n b.setAttribute('aria-pressed',String(done))\n b.textContent = done ? 'Lights checked ✓' : 'Check the lights'\n}\n</script>",
      "task": "Change the label and transition duration. Press the button twice and repeat with reduced motion.",
      "check": "The text and aria-pressed agree even without animation. Space activates the button.",
      "quiz": [
        "How should completion work with motion disabled?",
        [
          "Keep the status label and accessible state",
          "Hide the status",
          "Require a looping animation"
        ],
        "The state must be understandable without movement."
      ],
      "ref": 3
    },
    {
      "n": 5,
      "m": 1,
      "name": "Grids and composition",
      "title": "Grids and composition",
      "lead": "A weekly overview should fit a phone and allow comparison on a wider screen.",
      "parts": [
        [
          "Key idea",
          "A modular grid keeps edges aligned. A twelve-column Bootstrap grid can place three four-column blocks side by side. With CSS Grid, auto-fit and minmax choose the number of columns that fit. Start with one mobile column and add space as needed."
        ],
        [
          "Inside ORVEYRA",
          "Analytics uses repeated cards with equal inner padding. The gap belongs between the cards and is separate from the page margin."
        ]
      ],
      "code": "<!-- ORVEYRA · Grids and composition -->\n<style>\nsection{display:grid;gap:16px;\n grid-template-columns:repeat(auto-fit,minmax(min(160px,100%),1fr))}\narticle{background:#E5ECDF;padding:16px;border-radius:12px}\n</style>\n<h2>ORVEYRA · Week</h2>\n<section>\n <article>Tasks<br>8 of 12</article>\n <article>Focus<br>2 h 15 min</article>\n <article>Reading<br>45 min</article>\n</section>",
      "task": "Change the gap from 16 to 32 pixels. Vary the minimum column width. Calculate the width needed for three columns.",
      "check": "Three 160 px cards and two 32 px gaps need 544 px before outer margins.",
      "quiz": [
        "How many of twelve columns does each of three equal cards span?",
        [
          "Four",
          "Three",
          "Six"
        ],
        "Twelve divided by three is four."
      ],
      "ref": 22
    },
    {
      "n": 6,
      "m": 1,
      "name": "Type and colour",
      "title": "Type and colour",
      "lead": "Can the same Focus card be read in both themes?",
      "parts": [
        [
          "Key idea",
          "Use a licensed web font, fallbacks and font-display. Antialiasing smooths letter edges differently on different screens. Size, weight and spacing create hierarchy. Colour associations vary, so add words for important states."
        ],
        [
          "Inside ORVEYRA",
          "Classic pairs a foreground with its surface. Switch both and check the worst area of the landscape behind each line. WCAG AA uses 4.5 to 1 for normal text and 3 to 1 for large text."
        ]
      ],
      "code": "<!-- ORVEYRA · Type and colour -->\n<style>\narticle{padding:10px 18px;background:#FFFEFA;color:#202A25}\n.night{background:#1C2725;color:#F2F4EA}\nsmall{font-size:15px}\n</style>\n<article><strong>Focus</strong><br><small>Check the lights · 25 min</small></article>\n<article class=\"night\"><strong>Focus</strong><br><small>Check the lights · 25 min</small></article>",
      "task": "Change the secondary text size, inspect contrast and zoom to 200% in both themes.",
      "check": "A flexible card grows without clipping the text.",
      "quiz": [
        "What is the AA minimum contrast for normal text?",
        [
          "4.5 to 1",
          "2 to 1",
          "3 to 1"
        ],
        "The lower 3 to 1 threshold applies to large text."
      ],
      "ref": 24
    },
    {
      "n": 7,
      "m": 1,
      "name": "Graphics and UI kits",
      "title": "Graphics and UI kits",
      "lead": "The Planner icon stays sharp at many sizes. Mist needs image variants.",
      "parts": [
        [
          "Key idea",
          "SVG describes scalable paths. WebP and AVIF compress raster images such as photos. Compare file size and visible detail at the actual display width. A UI kit supplies components, while a design system also specifies spacing, behaviour and accessibility."
        ],
        [
          "Inside ORVEYRA",
          "The approved calendar icon uses a viewBox and currentColor. A label beside it explains the action, so the redundant icon can be hidden from screen readers."
        ]
      ],
      "code": "<!-- ORVEYRA · Graphics and UI-kits -->\n<style>\nsummary{display:flex;align-items:center;gap:12px;\n color:#202A25;cursor:pointer}\nsvg{width:18px;height:18px}\n</style>\n<details><summary>\n<svg aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><title>Planner</title><path d=\"M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2Z M3 10h18M8 3v4m8-4v4M8 14h1m3 0h1m3 0h1m-9 3h1m3 0h1\"/></svg>\nDay plan\n</summary>14:00 · Check the lights</details>",
      "task": "Try 18 and 36 px. Set the text colour to #375A47 without changing the SVG path.",
      "check": "The proportions and label remain intact at both sizes.",
      "quiz": [
        "Which format fits a scalable line icon?",
        [
          "SVG",
          "JPEG",
          "An enlarged thumbnail"
        ],
        "Vector geometry scales independently of the display resolution."
      ],
      "ref": 4
    },
    {
      "n": 8,
      "m": 1,
      "name": "Figma components",
      "title": "Figma components",
      "lead": "A translated reminder may need twice as much space as the original.",
      "parts": [
        [
          "Key idea",
          "Make a component and variants for unread and read states. Auto Layout controls gaps and resizing. In a high-fidelity prototype connect the action, success and cancellation states. A hand-off includes layer names, assets, tokens and interaction notes."
        ],
        [
          "Inside ORVEYRA",
          "Keep the icon fixed and let the reminder title grow. The status should remain visible when the title wraps."
        ]
      ],
      "code": "<!-- ORVEYRA · Components in Figma -->\n<style>\np{display:flex;gap:12px;flex-wrap:wrap;padding:16px;\n background:#E5ECDF;border-radius:14px}\nb{flex:1 1 9rem}\n</style>\n<h2>Reminders</h2>\n<p><b>Reading</b><span>New</span></p>\n<p><b>Pack a reflector for the shoot</b><span>Read</span></p>",
      "task": "Sketch the two variants or build them in Figma. Replace the short title with a long translation and document the gap and wrapping behaviour.",
      "check": "The example uses a 12 px gap. Both states remain legible on a narrow screen.",
      "quiz": [
        "What should be present in a form hand-off?",
        [
          "Success, error and cancellation states",
          "Only the ideal screenshot",
          "Only the background colour"
        ],
        "Developers need to know what happens when input fails."
      ],
      "ref": 6
    },
    {
      "n": 9,
      "m": 2,
      "name": "Semantic HTML5",
      "title": "Semantic HTML5",
      "lead": "How can visitors navigate a library without seeing the visual layout?",
      "parts": [
        [
          "Key idea",
          "A document has a head for metadata and a body for content. Use header, nav, main, section, article and footer according to meaning. Headings and descriptive links help readers and search engines. Describe meaningful images and associate each form label with its control."
        ],
        [
          "Inside ORVEYRA",
          "A book card can stand on its own as an article. The contents link uses a matching unique id. A heading names the collection and lower-level headings name the books."
        ]
      ],
      "code": "<!-- ORVEYRA · Structure of HTML5 -->\n<header><h1>Library ORVEYRA</h1></header>\n<a href=\"#light\">Go to the first book</a>\n<main>\n <article id=\"light\">\n  <h2>The geometry of light</h2>\n  <p>Last read page 32.</p>\n </article>\n</main>\n<footer>Photography collection</footer>",
      "task": "Add a second book and a navigation link. Test heading order and keyboard access.",
      "check": "Each link reaches a different article. The page has a clear main heading.",
      "quiz": [
        "Which element suits a self-contained post?",
        [
          "article",
          "br",
          "style"
        ],
        "An article can be read independently of its neighbours."
      ],
      "ref": 11
    },
    {
      "n": 10,
      "m": 2,
      "name": "The CSS cascade and box model",
      "title": "The CSS cascade and box model",
      "lead": "Predict the width and colour of a Journal entry.",
      "parts": [
        [
          "Key idea",
          "When declarations compete, the cascade considers origin, importance, layer, specificity and source order. The box consists of content, padding and border. Margin sits outside. Use backgrounds and type to distinguish a card from its surroundings."
        ],
        [
          "Inside ORVEYRA",
          "The class selector wins over the element selector in this example. With border-box the specified width already includes horizontal borders and padding."
        ]
      ],
      "code": "<!-- ORVEYRA · Cascade and boxes -->\n<style>\n.entry{color:#375A47}\narticle{width:180px;padding:12px;color:#AD4E36;\n border:2px solid #718668;box-sizing:border-box;\n border-radius:12px;background:#F6F4EE}\n</style>\n<article class=\"entry\"><strong>Journal</strong>\n <p>Notes from the first shoot</p>\n</article>",
      "task": "Switch to content-box and compare the edges in the inspector.",
      "check": "The same declaration yields 180 px with border-box and 208 px with content-box.",
      "quiz": [
        "What width results from 180 px content, 12 px padding and a 2 px border on each side?",
        [
          "208 px",
          "180 px",
          "194 px"
        ],
        "Both sides add 14 px each."
      ],
      "ref": 21
    },
    {
      "n": 11,
      "m": 2,
      "name": "Flexbox and Grid",
      "title": "Flexbox and Grid",
      "lead": "Place project statuses on the same baseline despite different title lengths.",
      "parts": [
        [
          "Key idea",
          "Flexbox arranges items along one main axis and aligns them across the other. It works well for navigation. Grid aligns rows and columns. Combining them also works for product cards with prices at the bottom."
        ],
        [
          "Inside ORVEYRA",
          "Grid stretches the project cards to equal heights within a row. A vertical flex container lets margin-top:auto consume remaining space before the status."
        ]
      ],
      "code": "<!-- ORVEYRA · Flexbox and Grid -->\n<style>\nmain{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}\narticle{display:flex;flex-direction:column;\n padding:16px;background:#E5ECDF;border-radius:14px}\nsmall{margin-top:auto;padding-top:20px;color:#375A47}\n</style>\n<main>\n <article>Lighting<small>Done</small></article>\n <article>Storyboard and location scouting for the short film\n  <small>In progress</small></article>\n</main>",
      "task": "Add a third card. Change repeat from two columns to one, restore two and remove the automatic margin.",
      "check": "Grid determines the column count. The automatic margin keeps the status at the bottom.",
      "quiz": [
        "What controls distribution of free space along the flex main axis?",
        [
          "justify-content",
          "font-family",
          "border-radius"
        ],
        "Alignment along the cross axis uses different properties."
      ],
      "ref": 8
    },
    {
      "n": 12,
      "m": 2,
      "name": "Responsive layouts",
      "title": "Responsive layouts",
      "lead": "How should the day plan look on a phone, a tablet and a 4K monitor?",
      "parts": [
        [
          "Key idea",
          "Use fluid sizes with a readable maximum. Pick breakpoints where content starts to collide. Test portrait and landscape, long translations, touch targets and text zoom. Hiding overflow can conceal a control."
        ],
        [
          "Inside ORVEYRA",
          "The preview has its own viewport. The calendar sits beside the schedule only when both can be read comfortably."
        ]
      ],
      "code": "<!-- ORVEYRA · Responsive layouts -->\n<style>\nmain{display:grid;gap:16px;max-width:62rem;margin:auto}\naside{padding:16px;background:#F6F4EE}\n@media(min-width:380px){main{grid-template-columns:2fr 1fr}}\n</style>\n<main>\n <section><h2>Today</h2>14:00 · Check the lights</section>\n <aside>Wednesday<br>1 task</aside>\n</main>",
      "task": "Change the media query from 380 to 900 px. Resize the preview and compare layouts.",
      "check": "The narrow layout stacks blocks. The wide one stops growing at the maximum width.",
      "quiz": [
        "When should a layout switch?",
        [
          "When the content stops fitting",
          "Only for one phone model",
          "At every ten pixels"
        ],
        "Content provides a more durable breakpoint than a device name."
      ],
      "ref": 1
    },
    {
      "n": 13,
      "m": 2,
      "name": "JavaScript events and motion",
      "title": "JavaScript events and motion",
      "lead": "Open Focus settings and return to the same task.",
      "parts": [
        [
          "Key idea",
          "An event listener runs after a click or key event. Pair hover feedback with keyboard focus. Keep tab selection and panels in sync. Swiper can handle slides and GSAP can sequence motion. Consider transfer size and accessibility before adding parallax."
        ],
        [
          "Inside ORVEYRA",
          "A native dialog supports focus and Escape. The timer should not depend on an animation finishing. A close event can restore a useful label."
        ]
      ],
      "code": "<!-- ORVEYRA · Events and animation -->\n<style>\nbutton:hover{background:#E5ECDF}\ndialog{border:1px solid #718668;border-radius:16px}\n</style>\n<button id=\"open\">Focus interval</button>\n<dialog>\n <p>Work · 25 minutes</p>\n <button type=\"button\">Close</button>\n</dialog>\n<script>\nconst b = document.querySelector('#open')\nconst d = document.querySelector('dialog')\nb.addEventListener('click', () => d.showModal())\nd.querySelector('button').onclick = () => d.close()\n</script>",
      "task": "Open the dialog with Enter, close with Escape and add a close listener to update the launch button.",
      "check": "The button receives focus again. Closing by keyboard should trigger the same update.",
      "quiz": [
        "How do you register a click handler?",
        [
          "addEventListener with the click event",
          "A CSS class alone",
          "A title attribute"
        ],
        "The event listener connects a browser signal to a function."
      ],
      "ref": 5
    },
    {
      "n": 14,
      "m": 3,
      "name": "Site builders and CMS",
      "title": "Site builders and CMS",
      "lead": "Does a one-day campaign need the same platform as a code editor?",
      "parts": [
        [
          "Key idea",
          "A CMS stores structured content. A no-code tool assembles layouts visually. Tilda offers blocks, Webflow combines layout controls with CMS features and Framer supports visual prototyping and publishing. Check plans, export and migration options before choosing a closed platform."
        ],
        [
          "Inside ORVEYRA",
          "The course data lives separately from the page template. A campaign editor may prioritise quick updates. An interactive lab also needs scripts and isolated frames."
        ]
      ],
      "code": "<!-- ORVEYRA · Site builders and CMS -->\n<article><h2></h2><p></p></article>\n<script>\nconst item = {title:'Portrait lighting', lessons:4}\ndocument.querySelector('h2').textContent = item.title\ndocument.querySelector('p').textContent =\n 'Lessons in this module — ' + item.lessons\n</script>",
      "task": "Change the course object without changing the template. Compare two approaches using the five criteria above.",
      "check": "Explain who can make updates and how the material could move to a new platform.",
      "quiz": [
        "What should you verify before adopting a closed builder?",
        [
          "Export options and integration limits",
          "Only the gallery size",
          "Only the logo"
        ],
        "The platform may restrict features or make migration costly."
      ],
      "ref": 12
    },
    {
      "n": 15,
      "m": 3,
      "name": "Optimisation, analytics and SEO",
      "title": "Optimisation, analytics and SEO",
      "lead": "Does opening a guide prove that someone downloaded it?",
      "parts": [
        [
          "Key idea",
          "Use descriptive titles, semantic links and appropriately sized images. PageSpeed Insights can report loading, responsiveness and layout shifts. Analytics products such as Yandex Metrica and Google Analytics and social pixels have different purposes. Define an event and privacy requirements before implementation."
        ],
        [
          "Inside ORVEYRA",
          "This local counter tracks opening the description. It sends nothing over the network. A form submission would need an acknowledgement from the provider."
        ]
      ],
      "code": "<!-- ORVEYRA · Optimisation and SEO -->\n<details>\n <summary>Guide to ORVEYRA</summary>\n <p>Export and recovery · PDF</p>\n</details>\n<output>Views — 0</output>\n<script>\nlet count = 0\nconst info = document.querySelector('details')\ninfo.ontoggle = () => {\n if (info.open) document.querySelector('output').textContent =\n  'Views — ' + (++count)\n}\n</script>",
      "task": "Open the description twice. Add an independent close counter and describe what you can infer about visitors.",
      "check": "One person can cause two events. Neither proves a completed download.",
      "quiz": [
        "When can you count a confirmed application?",
        [
          "After the service accepts it",
          "On page load",
          "When the button appears"
        ],
        "The service can still reject an invalid application."
      ],
      "ref": 23
    },
    {
      "n": 16,
      "m": 3,
      "name": "Presenting a product",
      "title": "Presenting a product",
      "lead": "Explain how a weekly report helps someone plan their workload.",
      "parts": [
        [
          "Key idea",
          "Show a problem, one journey, evidence and a limitation. AI can suggest variants that still need review. Web3 introduces decentralised ownership and wallets. Three.js can display a spatial model. Generative design uses rules to create variations."
        ],
        [
          "Inside ORVEYRA",
          "The chart generates bars from focus minutes using one shared maximum. Labels preserve exact values. Extra depth would make a simple comparison harder."
        ]
      ],
      "code": "<!-- ORVEYRA · Presenting the project -->\n<h2>ORVEYRA · Focus</h2>\n<main></main>\n<script>\nconst minutes = [25, 50, 15]\nminutes.forEach((value,i) => {\n const p = document.createElement('p')\n const bar = document.createElement('meter')\n bar.max = Math.max(1,...minutes)\n bar.value = value\n p.append('Day '+(i+1)+' ',bar,' '+value+' min')\n document.querySelector('main').append(p)\n})\n</script>",
      "task": "Add a fourth day and give a one-minute explanation of the goal, the solution, the check and one limitation.",
      "check": "The longest bar represents the largest value and every row uses the same scale.",
      "quiz": [
        "What gives a client the strongest evidence?",
        [
          "A working scenario and its observed outcome",
          "A list of buzzwords",
          "An unsupported conversion claim"
        ],
        "A demonstration lets the audience verify the decision."
      ],
      "ref": 22
    }
  ],
  "final": [
    [
      "Ad clicks are high but few visitors sign up. What would you check first?",
      [
        "Follow the path from the promise to confirmation",
        "Add animated decorations",
        "Remove the form title"
      ],
      "Look for a mismatch or an obstacle before making design changes."
    ],
    [
      "How can you check keyboard navigation?",
      [
        "Use Tab, Shift+Tab, Enter and Escape",
        "Only resize the window",
        "Print the document"
      ],
      "Check focus order, visibility and the way out of dialogs."
    ],
    [
      "How can you reduce clipping in a translated Figma component?",
      [
        "Use Auto Layout and test long strings",
        "Force a fixed height",
        "Replace all labels with images"
      ],
      "Flexible sizing lets the text wrap."
    ],
    [
      "What should you prepare for a large photograph?",
      [
        "Optimised variants and suitable alternative text",
        "Only a giant PNG",
        "A vector made of individual pixels"
      ],
      "A responsive source can reduce transfer size."
    ],
    [
      "How do you align prices at the bottom of equal cards?",
      [
        "Use Grid with column flex containers and an automatic margin",
        "Add spaces to the titles",
        "Insert empty headings"
      ],
      "The free space is absorbed before the price."
    ],
    [
      "What links to another page’s schedule?",
      [
        "An anchor with a valid href",
        "A heading without a link",
        "A span with a colour"
      ],
      "A real hyperlink supports keyboard and browser navigation."
    ],
    [
      "What should you compare after optimising a hero photo?",
      [
        "Transferred bytes and the time the main content appears",
        "The number of CSS comments",
        "The file name length"
      ],
      "Measure the actual network and rendering impact."
    ],
    [
      "A campaign launches tomorrow and an editor changes copy daily. What matters?",
      [
        "Editing rights, publishing speed and integration limits",
        "Only the number of preset colours",
        "The size of the logo"
      ],
      "The platform must fit the people doing the work."
    ]
  ]
};
const scenarios = ["Pick a free day this week and check the remaining tasks.","Set the goal “Make a short film” and check the centre of your Mandala.","Find Career and mark the storyboard as complete.","Schedule a 25-minute lighting check. Find it in today’s list.","Link a short focus session to the lighting check and find the session in history.","Set a reading reminder and compare it with your quiet hours.","Record how many frames you finished for the studio and review your time.","Set a deadline and move a task to the next stage.","Preview a weekly report for one project. Check the studio and time before export.","Find the portrait series and check its link to a course.","Update the last page read and schedule another reading session.","Open the portrait lighting course in the app and find the exercise on natural light.","Add the word “light”, flip its card and try an available system voice.","Move a reading session to another day while keeping the book attached.","Find classes for one day and group the full schedule by subject.","Save a tip for the shoot and find it by category.","Use a demo payment to check the difference between planned and paid expenses.","Record a fictional walk and find it on the activity chart.","Plan a call and add a travel idea without real contact details.","Compare two demo dates and distinguish estimated costs from actual expenses.","Save a note on lighting and find it using a keyword.","Compare plan and results for a week. Find a day with no data.","Choose report sections, verify the dates and review the export.","Compare themes and locate encrypted backups in demo mode."];
library.quick.name='Quick start';
library.trailer.name='Official trailer';
for(const item of [...library.chapters,library.quick]){
 if(item.n){item.name=item.en;item.task=scenarios[item.n-1]}
 item.steps=item.steps.map((_,i)=>['Step '+(i+1),item.tracks.EN.filter(([start])=>Math.floor(start/8)===i).map(x=>x[2]).join(' ')]);
}
