import { Section } from '../../types/study';

export const webDevelopmentSection: Section = {
  id: 'web-development',
  order: 7,
  title: 'Web Development',
  shortTitle: 'Web Dev',
  tagline: 'Frontend, backend, APIs, databases & deployment',
  description:
    'HTML, CSS, JavaScript/TypeScript, React, Node.js, REST/GraphQL APIs, authentication, and full-stack architecture.',
  accentColor: '#14b8a6',
  accentSoft: 'rgba(20, 184, 166, 0.14)',
  iconName: 'Globe',
  suggestedTopics: [
    'HTML & CSS',
    'JavaScript & TypeScript',
    'React & Next.js',
    'Node.js & Express',
    'APIs & Authentication',
  ],
  topics: [
    {
      id: 'html',
      title: '1. HTML',
      description:
        'HTML fundamentals, Basic Structure Tags, Text Formatting, Links & Media, Lists, Tables, Semantic HTML5 Structure, and HTML Forms.',
      tags: ['HTML5', 'Semantic Tags', 'Tables', 'Forms'],
      concepts: [],
      subTopics: [
        {
          id: 'html-intro-structure',
          title: '1. HTML Introduction & Basic Structure Tags',
          description:
            'Hyper Text Markup Language basics, Tag/Element/Attribute, and foundational document tags (<!DOCTYPE html>, <html>, <head>, <title>, <body>).',
          tags: ['DOCTYPE', 'html', 'head', 'title', 'body'],
          concepts: [
            {
              id: 'html-basics-structure',
              title: 'HTML Overview & Basic Structure Tags',
              summary:
                'What HTML is, Tag vs Element vs Attribute, foundational document structure tags, and a complete first HTML5 page.',
              blocks: [
                { type: 'heading', text: 'HTML (Hyper Text Markup Language)' },
                {
                  type: 'list',
                  items: [
                    '**Hyper Text**: Text that contains links.',
                    '**Markup Language**: Connecting webpages together.',
                    '**Tag**: Tells the browser how the content should be presented.',
                    '**Element**: A tag along with its content.',
                    '**Attribute**: Extra information added to a tag.',
                  ],
                },
                { type: 'heading', text: 'Basic Structure Tags' },
                {
                  type: 'paragraph',
                  text: 'These tags are foundational for every HTML document.',
                },
                { type: 'heading', text: '<!DOCTYPE html>' },
                {
                  type: 'list',
                  items: [
                    'Declares the HTML5 version.',
                    '**Syntax**: `<!DOCTYPE html>`',
                  ],
                },
                { type: 'heading', text: '<html>' },
                {
                  type: 'list',
                  items: [
                    'Root element of an HTML document.',
                    '**Syntax**: `<html> ... </html>`',
                    '**Attribute (`lang`)**: Specifies the language of the document.',
                  ],
                },
                { type: 'heading', text: '<head>' },
                {
                  type: 'list',
                  items: [
                    'Contains metadata and document information.',
                    '**Syntax**: `<head> ... </head>`',
                  ],
                },
                { type: 'heading', text: '<title>' },
                {
                  type: 'list',
                  items: [
                    'Defines the title displayed in the browser tab.',
                    '**Syntax**: `<title>My Page</title>`',
                  ],
                },
                { type: 'heading', text: '<body>' },
                {
                  type: 'list',
                  items: [
                    'Contains the visible content of the webpage.',
                    '**Syntax**: `<body> ... </body>`',
                  ],
                },
                { type: 'heading', text: 'Example' },
                {
                  type: 'code',
                  language: 'html',
                  code: `<!DOCTYPE html>
<html lang="en">
<head>
  <title>My First Page</title>
</head>
<body>
  <h1>Welcome to HTML</h1>
  <p>This is my first webpage.</p>
</body>
</html>`,
                },
              ],
            },
          ],
        },
        {
          id: 'html-formatting-media',
          title: '2. Text Formatting, Links & Media Tags',
          description:
            'Headings, paragraphs, line breaks, inline vs block containers, hyperlinks (<a>), and embedding images, video, audio, and <source>.',
          tags: ['Formatting', 'Anchor', 'Image', 'Video', 'Audio'],
          concepts: [
            {
              id: 'html-text-formatting-tags',
              title: 'Text Formatting Tags',
              summary:
                'Headings (<h1> to <h6>), <p>, <br>, <hr>, <strong>, <em>, <b>, <i>, <span>, and <div>.',
              blocks: [
                { type: 'heading', text: 'Text Formatting Tags' },
                {
                  type: 'paragraph',
                  text: 'These tags are used to create headings, paragraphs, line breaks, horizontal lines, and format text.',
                },
                { type: 'heading', text: '<h1> to <h6>' },
                {
                  type: 'list',
                  items: [
                    'Defines headings from largest (`h1`) to smallest (`h6`).',
                    '**Syntax**: `<h1>Title</h1>`',
                  ],
                },
                { type: 'heading', text: '<p>' },
                {
                  type: 'list',
                  items: [
                    'Defines a paragraph.',
                    '**Syntax**: `<p>This is a paragraph</p>`',
                  ],
                },
                { type: 'heading', text: '<br>' },
                {
                  type: 'list',
                  items: [
                    'Inserts a line break.',
                    '**Syntax**: `<br>`',
                  ],
                },
                { type: 'heading', text: '<hr>' },
                {
                  type: 'list',
                  items: [
                    'Inserts a horizontal line.',
                    '**Syntax**: `<hr>`',
                  ],
                },
                { type: 'heading', text: '<strong>' },
                {
                  type: 'list',
                  items: [
                    'Indicates important text (usually bold).',
                    '**Syntax**: `<strong>Important</strong>`',
                  ],
                },
                { type: 'heading', text: '<em>' },
                {
                  type: 'list',
                  items: [
                    'Emphasizes text (usually italic).',
                    '**Syntax**: `<em>Emphasized text</em>`',
                  ],
                },
                { type: 'heading', text: '<b>' },
                {
                  type: 'list',
                  items: [
                    'Displays text in bold without semantic importance.',
                    '**Syntax**: `<b>Bold text</b>`',
                  ],
                },
                { type: 'heading', text: '<i>' },
                {
                  type: 'list',
                  items: [
                    'Displays text in italic without semantic emphasis.',
                    '**Syntax**: `<i>Italic text</i>`',
                  ],
                },
                { type: 'heading', text: '<span>' },
                {
                  type: 'list',
                  items: [
                    'Inline container used to style a specific portion of text.',
                    '**Syntax**: `<span>Text</span>`',
                    '**Common Attributes**: `style`, `class`, `id`',
                  ],
                },
                { type: 'heading', text: '<div>' },
                {
                  type: 'list',
                  items: [
                    'Block-level container used to group HTML elements.',
                    '**Syntax**: `<div>Content</div>`',
                    '**Common Attributes**: `class`, `id`, `style`',
                  ],
                },
                { type: 'heading', text: 'Example' },
                {
                  type: 'code',
                  language: 'html',
                  code: `<!DOCTYPE html>
<html>
<head>
  <title>Text Formatting</title>
</head>
<body>
  <h1>Main Heading</h1>
  <h2>Sub Heading</h2>

  <p>This is a paragraph.</p>
  <p><strong>Important text</strong></p>
  <p><em>Emphasized text</em></p>
  <p><b>Bold text</b></p>
  <p><i>Italic text</i></p>

  First Line<br>
  Second Line

  <hr>

  <div>
    <span style="color: blue;">Styled Text</span>
  </div>
</body>
</html>`,
                },
              ],
            },
            {
              id: 'html-links-media-tags',
              title: 'Links and Media Tags',
              summary:
                'Creating hyperlinks with <a> and embedding media using <img>, <video>, <audio>, and <source>.',
              blocks: [
                { type: 'heading', text: 'Links and Media Tags' },
                {
                  type: 'paragraph',
                  text: 'These tags are used to create hyperlinks and embed images, videos, and audio in webpages.',
                },
                { type: 'heading', text: '<a>' },
                {
                  type: 'list',
                  items: [
                    'Creates a hyperlink to another webpage or resource.',
                    '**Syntax**: `<a href="https://example.com">Click</a>`',
                    '**`href`**: Specifies the destination URL.',
                    '**`target`**: Specifies where to open the link (`_blank` opens in a new tab).',
                    '**`rel`**: Defines the relationship between the current page and linked resource.',
                  ],
                },
                { type: 'heading', text: '<img>' },
                {
                  type: 'list',
                  items: [
                    'Embeds an image in a webpage.',
                    '**Syntax**: `<img src="img.jpg" alt="Image">`',
                    '**`src`**: Specifies the image path.',
                    '**`alt`**: Provides alternative text.',
                    '**`width`**: Sets image width.',
                    '**`height`**: Sets image height.',
                  ],
                },
                { type: 'heading', text: '<video>' },
                {
                  type: 'list',
                  items: [
                    'Embeds a video in a webpage.',
                    '**Syntax**: `<video src="video.mp4" controls></video>`',
                    '**`controls`**: Displays video controls.',
                    '**`autoplay`**: Plays the video automatically.',
                    '**`muted`**: Mutes the video.',
                    '**`loop`**: Repeats the video.',
                  ],
                },
                { type: 'heading', text: '<audio>' },
                {
                  type: 'list',
                  items: [
                    'Embeds audio in a webpage.',
                    '**Syntax**: `<audio src="song.mp3" controls></audio>`',
                    '**`controls`**: Displays audio controls.',
                    '**`autoplay`**: Plays audio automatically.',
                    '**`loop`**: Repeats the audio.',
                  ],
                },
                { type: 'heading', text: '<source>' },
                {
                  type: 'list',
                  items: [
                    'Specifies alternative media files for `<video>` and `<audio>` elements.',
                    '**Syntax**: `<source src="video.mp4" type="video/mp4">`',
                    '**`src`**: Specifies the media file path.',
                    '**`type`**: Specifies the media file format.',
                  ],
                },
                { type: 'heading', text: 'Example' },
                {
                  type: 'code',
                  language: 'html',
                  code: `<!DOCTYPE html>
<html>
<head>
  <title>Links and Media</title>
</head>
<body>
  <a href="https://example.com" target="_blank">Visit Website</a>

  <img src="img.jpg" alt="Sample Image" width="200">

  <video controls width="300">
    <source src="video.mp4" type="video/mp4">
  </video>

  <audio controls>
    <source src="song.mp3" type="audio/mpeg">
  </audio>
</body>
</html>`,
                },
              ],
            },
          ],
        },
        {
          id: 'html-lists-tables',
          title: '3. HTML Lists & Tables',
          description:
            'Unordered (<ul>), Ordered (<ol>), Description (<dl>, <dt>, <dd>) lists, and structured HTML Tables (<table>, <tr>, <th>, <td>, <thead>, <tbody>, <tfoot>, <caption>).',
          tags: ['ul', 'ol', 'dl', 'table', 'colspan', 'rowspan'],
          concepts: [
            {
              id: 'html-list-tags',
              title: 'List Tags',
              summary:
                'Unordered lists (<ul>), Ordered lists (<ol>) with type/start, List items (<li>), and Description lists (<dl>, <dt>, <dd>).',
              blocks: [
                { type: 'heading', text: 'List Tags' },
                {
                  type: 'paragraph',
                  text: 'These tags are used to display items in ordered, unordered, and description lists.',
                },
                { type: 'heading', text: '<ul>' },
                {
                  type: 'list',
                  items: [
                    'Creates an unordered list with bullet points.',
                    '**Syntax**: `<ul><li>Item</li></ul>`',
                  ],
                },
                { type: 'heading', text: '<ol>' },
                {
                  type: 'list',
                  items: [
                    'Creates an ordered list with numbers or letters.',
                    '**Syntax**: `<ol><li>Item</li></ol>`',
                    '**`type`**: Specifies the numbering style (`1`, `A`, `a`, `I`, `i`).',
                    '**`start`**: Specifies the starting number.',
                  ],
                },
                { type: 'heading', text: '<li>' },
                {
                  type: 'list',
                  items: [
                    'Defines an individual item in an ordered or unordered list.',
                    '**Syntax**: `<li>Item</li>`',
                  ],
                },
                { type: 'heading', text: '<dl>' },
                {
                  type: 'list',
                  items: [
                    'Creates a description list containing terms and their descriptions.',
                    '**Syntax**: `<dl><dt>Term</dt><dd>Description</dd></dl>`',
                  ],
                },
                { type: 'heading', text: '<dt>' },
                {
                  type: 'list',
                  items: [
                    'Defines a term or name in a description list.',
                    '**Syntax**: `<dt>HTML</dt>`',
                  ],
                },
                { type: 'heading', text: '<dd>' },
                {
                  type: 'list',
                  items: [
                    'Provides the description of a term.',
                    '**Syntax**: `<dd>Markup language</dd>`',
                  ],
                },
                { type: 'heading', text: 'Example' },
                {
                  type: 'code',
                  language: 'html',
                  code: `<!DOCTYPE html>
<html>
<head>
  <title>HTML Lists</title>
</head>
<body>
  <h2>Unordered List</h2>
  <ul>
    <li>HTML</li>
    <li>CSS</li>
  </ul>

  <h2>Ordered List</h2>
  <ol type="A" start="1">
    <li>Python</li>
    <li>Java</li>
  </ol>

  <h2>Description List</h2>
  <dl>
    <dt>HTML</dt>
    <dd>Markup language</dd>
  </dl>
</body>
</html>`,
                },
              ],
            },
            {
              id: 'html-table-tags',
              title: 'Table Tags',
              summary:
                'Organizing tabular data with <table>, <tr>, <th>, <td>, <thead>, <tbody>, <tfoot>, and <caption>.',
              blocks: [
                { type: 'heading', text: 'Table Tags' },
                {
                  type: 'paragraph',
                  text: 'These tags are used to create and organize tabular data in rows and columns.',
                },
                { type: 'heading', text: '<table>' },
                {
                  type: 'list',
                  items: [
                    'Defines an HTML table.',
                    '**Syntax**: `<table> ... </table>`',
                  ],
                },
                { type: 'heading', text: '<tr>' },
                {
                  type: 'list',
                  items: [
                    'Defines a row in a table.',
                    '**Syntax**: `<tr> ... </tr>`',
                  ],
                },
                { type: 'heading', text: '<th>' },
                {
                  type: 'list',
                  items: [
                    'Defines a header cell in a table (usually bold and centered).',
                    '**Syntax**: `<th>Header</th>`',
                    '**Common Attributes**: `colspan`, `rowspan`',
                  ],
                },
                { type: 'heading', text: '<td>' },
                {
                  type: 'list',
                  items: [
                    'Defines a data cell in a table.',
                    '**Syntax**: `<td>Data</td>`',
                    '**Common Attributes**: `colspan`, `rowspan`',
                  ],
                },
                { type: 'heading', text: '<thead>' },
                {
                  type: 'list',
                  items: [
                    'Groups the header content of a table.',
                    '**Syntax**: `<thead> ... </thead>`',
                  ],
                },
                { type: 'heading', text: '<tbody>' },
                {
                  type: 'list',
                  items: [
                    'Groups the main body content of a table.',
                    '**Syntax**: `<tbody> ... </tbody>`',
                  ],
                },
                { type: 'heading', text: '<tfoot>' },
                {
                  type: 'list',
                  items: [
                    'Groups the footer content of a table.',
                    '**Syntax**: `<tfoot> ... </tfoot>`',
                  ],
                },
                { type: 'heading', text: '<caption>' },
                {
                  type: 'list',
                  items: [
                    'Defines a title or caption for a table.',
                    '**Syntax**: `<caption>Table Caption</caption>`',
                  ],
                },
                { type: 'heading', text: 'Example' },
                {
                  type: 'code',
                  language: 'html',
                  code: `<!DOCTYPE html>
<html>
<head>
  <title>HTML Table</title>
</head>
<body>
  <table border="1">
    <caption>Student Details</caption>

    <thead>
      <tr>
        <th>ID</th>
        <th>Name</th>
        <th>Marks</th>
      </tr>
    </thead>

    <tbody>
      <tr>
        <td>1</td>
        <td>Ram</td>
        <td>85</td>
      </tr>
      <tr>
        <td>2</td>
        <td>Sam</td>
        <td>90</td>
      </tr>
    </tbody>

    <tfoot>
      <tr>
        <td colspan="2">Total Students</td>
        <td>2</td>
      </tr>
    </tfoot>
  </table>
</body>
</html>`,
                },
              ],
            },
          ],
        },
        {
          id: 'html-semantic-tags',
          title: '4. Semantic HTML Tags & Structure',
          description:
            'Meaningful webpage landmarks (<header>, <footer>, <nav>, <main>, <section>, <article>, <aside>, <figure>, <figcaption>) and Semantic Structure Template.',
          tags: ['Semantic HTML', 'header', 'nav', 'main', 'section', 'article', 'aside', 'footer'],
          concepts: [
            {
              id: 'html-semantic-overview',
              title: 'Semantic Tags & Page Layout Structure',
              summary:
                'How semantic landmarks help browsers, search engines, and screen readers understand webpage sections.',
              blocks: [
                { type: 'heading', text: 'Semantic Tags' },
                {
                  type: 'paragraph',
                  text: 'These tags define the meaning and structure of different parts of a webpage. They help search engines, browsers, and screen readers understand webpage content.',
                },
                { type: 'heading', text: '<header>' },
                {
                  type: 'list',
                  items: [
                    'Defines the introductory section or header of a webpage.',
                    '**Syntax**: `<header> ... </header>`',
                  ],
                },
                { type: 'heading', text: '<footer>' },
                {
                  type: 'list',
                  items: [
                    'Defines the footer of a webpage or section (usually contains copyright and contact information).',
                    '**Syntax**: `<footer> ... </footer>`',
                  ],
                },
                { type: 'heading', text: '<nav>' },
                {
                  type: 'list',
                  items: [
                    'Defines a section containing navigation links.',
                    '**Syntax**: `<nav> ... </nav>`',
                  ],
                },
                { type: 'heading', text: '<main>' },
                {
                  type: 'list',
                  items: [
                    'Defines the main content of a webpage.',
                    '**Syntax**: `<main> ... </main>`',
                  ],
                },
                { type: 'heading', text: '<section>' },
                {
                  type: 'list',
                  items: [
                    'Groups related content into a thematic section.',
                    '**Syntax**: `<section> ... </section>`',
                  ],
                },
                { type: 'heading', text: '<article>' },
                {
                  type: 'list',
                  items: [
                    'Defines independent, self-contained content such as a blog post or news article.',
                    '**Syntax**: `<article> ... </article>`',
                  ],
                },
                { type: 'heading', text: '<aside>' },
                {
                  type: 'list',
                  items: [
                    'Defines additional content related to the main content, such as a sidebar or related links.',
                    '**Syntax**: `<aside> ... </aside>`',
                  ],
                },
                { type: 'heading', text: '<figure>' },
                {
                  type: 'list',
                  items: [
                    'Groups independent content such as images, diagrams, or illustrations.',
                    '**Syntax**: `<figure> ... </figure>`',
                  ],
                },
                { type: 'heading', text: '<figcaption>' },
                {
                  type: 'list',
                  items: [
                    'Defines a caption or description for the content inside `<figure>`.',
                    '**Syntax**: `<figcaption>Description</figcaption>`',
                  ],
                },
                {
                  type: 'image',
                  src: '/images/web/html_semantic_layout.svg',
                  alt: 'HTML5 Semantic Structure layout diagram with Header, Nav, Section, Article, Aside, and Footer',
                  title: 'Semantic Structure Example',
                },
                { type: 'heading', text: 'Semantic Template' },
                {
                  type: 'code',
                  language: 'html',
                  code: `<html>
<body>

<header>
  <!-- Website logo, navigation, top bar -->
</header>

<nav>
  <!-- Links for site navigation -->
</nav>

<main>
  <section>
    <article>
      <!-- Main article or content -->
    </article>
  </section>

  <aside>
    <!-- Sidebar info, ads, related links -->
  </aside>
</main>

<footer>
  <!-- Copyright, contact info, social links -->
</footer>

</body>
</html>`,
                },
              ],
            },
          ],
        },
        {
          id: 'html-forms',
          title: '5. HTML Forms & Registration Form',
          description:
            '<form>, <input> types (text, password, email, number, date, radio, checkbox, file), <select>/<option>, <textarea>, buttons, and complete Student Registration Form.',
          tags: ['Forms', 'Input Types', 'Select', 'Textarea', 'Buttons'],
          concepts: [
            {
              id: 'html-forms-controls',
              title: 'HTML Forms, Controls & Student Registration Program',
              summary:
                'Collecting user input with <form>, input types, radio/checkbox groups, dropdowns, textareas, file upload, buttons, and a complete registration form.',
              blocks: [
                { type: 'heading', text: 'HTML Forms' },
                {
                  type: 'paragraph',
                  text: '**HTML forms** are used to collect user information and send it to a server.',
                },
                { type: 'heading', text: '<form>' },
                {
                  type: 'list',
                  items: [
                    'Defines an HTML form to collect user input.',
                    '**`action`**: Specifies where to send form data.',
                    '**`method`**: Specifies the HTTP method (`get` or `post`).',
                  ],
                },
                {
                  type: 'code',
                  language: 'html',
                  code: `<form action="server-url" method="post">
  <!-- Input elements go here -->
</form>`,
                },
                { type: 'heading', text: '<input>' },
                {
                  type: 'list',
                  items: [
                    'Creates input fields to collect different types of user data.',
                    '**Default Text Input Syntax**: `<input type="text" name="username" placeholder="Enter name">`',
                  ],
                },
                {
                  type: 'code',
                  language: 'html',
                  code: `<!-- Text Input -->
<input type="text" name="username" placeholder="Enter name">

<!-- Password Input -->
<input type="password" name="password" required minlength="6">

<!-- Email / Number / Date -->
<input type="email" name="email">
<input type="number" name="age" min="18" max="100">
<input type="date" name="dob">`,
                },
                { type: 'heading', text: 'Radio Buttons' },
                {
                  type: 'list',
                  items: [
                    'Allows the user to select only one option from a group.',
                  ],
                },
                {
                  type: 'code',
                  language: 'html',
                  code: `<input type="radio" name="gender" value="male"> Male
<input type="radio" name="gender" value="female"> Female`,
                },
                { type: 'heading', text: 'Checkbox' },
                {
                  type: 'list',
                  items: [
                    'Allows the user to select multiple options.',
                  ],
                },
                {
                  type: 'code',
                  language: 'html',
                  code: `<input type="checkbox" name="skills" value="html"> HTML
<input type="checkbox" name="skills" value="css"> CSS`,
                },
                { type: 'heading', text: '<select> and <option>' },
                {
                  type: 'list',
                  items: [
                    'Creates a dropdown list with selectable options.',
                  ],
                },
                {
                  type: 'code',
                  language: 'html',
                  code: `<select name="country">
  <option value="india">India</option>
  <option value="usa">USA</option>
  <option value="uk">UK</option>
</select>`,
                },
                { type: 'heading', text: '<textarea>' },
                {
                  type: 'list',
                  items: [
                    'Creates a multi-line text input field.',
                  ],
                },
                {
                  type: 'code',
                  language: 'html',
                  code: `<textarea name="message" rows="5" cols="30" placeholder="Type here..."></textarea>`,
                },
                { type: 'heading', text: 'File Upload' },
                {
                  type: 'list',
                  items: [
                    'Allows users to upload files.',
                  ],
                },
                {
                  type: 'code',
                  language: 'html',
                  code: `<input type="file" name="resume" accept=".pdf,.docx">`,
                },
                { type: 'heading', text: 'Buttons' },
                {
                  type: 'list',
                  items: [
                    '**`submit`**: Submits the form data.',
                    '**`reset`**: Resets form fields to their initial values.',
                    '**`button`**: Creates a clickable button for custom actions.',
                  ],
                },
                {
                  type: 'code',
                  language: 'html',
                  code: `<input type="submit" value="Submit">
<input type="reset" value="Reset">

<button type="button" onclick="alert('Hello!')">
  Click Me
</button>`,
                },
                { type: 'heading', text: 'Common Program – Student Registration Form' },
                {
                  type: 'code',
                  language: 'html',
                  code: `<!DOCTYPE html>
<html>
<head>
  <title>Registration Form</title>
</head>
<body>
  <h2>Student Registration</h2>

  <form action="server-url" method="post">
    Name:
    <input type="text" name="username" required>
    <br><br>

    Password:
    <input type="password" name="password" required>
    <br><br>

    Email:
    <input type="email" name="email">
    <br><br>

    Age:
    <input type="number" name="age">
    <br><br>

    Gender:
    <input type="radio" name="gender" value="male"> Male
    <input type="radio" name="gender" value="female"> Female
    <br><br>

    Skills:
    <input type="checkbox" name="skills" value="html"> HTML
    <input type="checkbox" name="skills" value="css"> CSS
    <br><br>

    Country:
    <select name="country">
      <option>India</option>
      <option>USA</option>
    </select>
    <br><br>

    Message:
    <textarea name="message"></textarea>
    <br><br>

    Resume:
    <input type="file" name="resume">
    <br><br>

    <input type="submit" value="Submit">
    <input type="reset" value="Reset">
  </form>
</body>
</html>`,
                },
              ],
            },
          ],
        },
      ],
    },
  ],
};
