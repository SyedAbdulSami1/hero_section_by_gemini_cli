# Detailed Prompt for Generating Hero Section Website from Image using Gemini CLI

## Objective
Analyze the provided image file located at full path "D:\gemini_cli\1st_project\design.png" (a screenshot of a website hero section, similar to Canva's homepage) and generate a complete, responsive static hero section based on its design. This is for a learning assignment where only the hero section needs to be coded using basic HTML, CSS, and TypeScript/JavaScript. Output the code in separate files with full paths: "D:\gemini_cli\1st_project\index.html" for structure, "D:\gemini_cli\1st_project\styles.css" for styling, and "D:\gemini_cli\1st_project\script.ts" (or "D:\gemini_cli\1st_project\script.js" if TypeScript not supported) for any basic interactivity. The generated code should match the layout, colors, fonts, and elements in the image as closely as possible. Do not create a full website; focus only on the hero section shown. Ensure all file operations use the specified full paths to avoid any ambiguity in location.

## Image Description (for Reference)
- This is a PNG image of a hero section provided by my teacher for an assignment to learn basic web development. The image file is located at "D:\gemini_cli\1st_project\design.png".
- Key elements in the image:
  - **Background**: A gradient from purple (top, approx. #6A1B9A) to blue (bottom, approx. #00B0FF to #00E5FF). Full-width and height covering the section (use CSS linear-gradient from top to bottom).
  - **Logo**: "Canva" in a script font (white color, left-aligned in the header, approximate font-family: 'Playfair Display' or similar cursive from Google Fonts).
  - **Navigation Menu**: Horizontal links on the right: "Design", "Product", "Plans", "Business", "Education", "Help" (white text, no underlines, font-size approx. 16px, spaced evenly).
  - **Auth Buttons**: "Sign up" (rounded button with light purple background approx. #D7A1FF, white text, border-radius 20px) and "Log in" (rounded button with white border or transparent background, white text, border-radius 20px).
  - **Headline**: Large white text "A new era of imagination" (centered, bold sans-serif font like 'Montserrat' from Google Fonts, font-size approx. 80-100px, line-height 1.1).
  - **Subtext**: Smaller white text below headline: "Discover a whole new world of skills and tools designed to put your imagination to work." (centered, two lines, font-size approx. 24px, sans-serif font like 'Roboto').
  - **Call-to-Action Buttons**: Two buttons below subtext, centered horizontally:
    - "Start designing for Free" (white background #FFFFFF, dark text approx. #333333, rounded with border-radius 30px, padding 15px 30px).
    - "Explore our launches" (dark green background approx. #00695C, white text, rounded with border-radius 30px, padding 15px 30px).
  - Layout: Header at top with logo on left and nav/auth on right (use flexbox for alignment), main content (headline, subtext, buttons) centered vertically and horizontally in the hero section (use flexbox with justify-content: center and align-items: center).
  - Fonts: Import Google Fonts via <link> in HTML – 'Playfair Display' for logo, 'Montserrat' for headline, 'Roboto' for other text.
  - Overall: Modern, clean design with ample white space (padding/margin approx. 20-50px between elements). Hero section height approx. 80vh or full viewport.

If any details like exact colors (e.g., RGB values from image pixels), fonts, or dimensions are unclear from the image analysis, extract them precisely from "D:\gemini_cli\1st_project\design.png" and make close matches (e.g., use tools like color picker logic if possible in analysis).

## Requirements for Generated Code
Follow these 5 golden rules of coding to ensure the code is professional, maintainable, and educational:
1. **KISS (Keep It Simple, Stupid)**: Keep the code straightforward without unnecessary features or complexity (e.g., no extra classes or scripts beyond what's needed for this hero section).
2. **DRY (Don't Repeat Yourself)**: Avoid code duplication; use CSS variables for colors (e.g., --primary-purple: #6A1B9A;), fonts, and repeated styles.
3. **Semantic HTML**: Use appropriate HTML tags like <header> for the top bar, <nav> for menu, <h1> for headline, <p> for subtext, <button> for CTAs (avoid div soup).
4. **Accessibility First**: Add alt text if any images are added (though none in this design), ARIA labels for buttons (e.g., aria-label="Start designing for free"), ensure color contrast (white text on gradient should meet WCAG), and keyboard navigation (focus styles on links/buttons).
5. **Responsive Design**: Make it mobile-first; use media queries (e.g., @media (max-width: 768px) { font-size reductions, stack nav vertically, center everything }) to adjust for screens below 768px (e.g., hamburger menu for nav if space is tight, though optional for basic).

Additional requirements:
- **HTML (D:\gemini_cli\1st_project\index.html)**: Semantic HTML5 structure. Include <meta name="viewport" content="width=device-width, initial-scale=1.0"> for responsiveness. Link to "D:\gemini_cli\1st_project\styles.css" via <link rel="stylesheet" href="styles.css"> (relative path is fine if in same folder). Link to "D:\gemini_cli\1st_project\script.ts" or .js via <script src="script.js" type="module"></script>. Use a <section class="hero"> for the main area. Import Google Fonts: <link href="https://fonts.googleapis.com/css2?family=Playfair+Display&family=Montserrat&family=Roboto&display=swap" rel="stylesheet">.
- **CSS (D:\gemini_cli\1st_project\styles.css)**: Use Flexbox for layout (e.g., .header { display: flex; justify-content: space-between; align-items: center; }). Define gradient background: background: linear-gradient(to bottom, #6A1B9A, #00B0FF);. Make responsive with @media queries (e.g., for mobile: flex-direction: column; font-size: 0.8em;). Use CSS variables for colors, fonts, and sizes.
- **TypeScript/JavaScript (D:\gemini_cli\1st_project\script.ts or D:\gemini_cli\1st_project\script.js)**: Minimal interactivity – add basic TypeScript types (e.g., const button: HTMLButtonElement = document.querySelector('.cta-button') as HTMLButtonElement; ) and event listeners like button.addEventListener('click', () => alert('Button clicked for demo'); ) for learning. If TypeScript, include simple interfaces (e.g., interface ButtonEvent { target: HTMLElement; }). Keep it basic; no compilation needed in prompt, assume JS output if TS not directly supported.
- No external libraries or frameworks (e.g., no Bootstrap, React) – pure HTML/CSS/JS.
- Ensure the hero section is full viewport height (height: 100vh; overflow: hidden;) but responsive (use min-height for smaller screens).
- Add comments in code explaining each part (e.g., /* Hero background gradient matching image */ in CSS, // Event listener for CTA button in JS).
- Save all files using the full paths specified (e.g., use file writing with absolute paths if CLI supports, otherwise note relative but confirm location).

## Additional Instructions
- If something in the image at "D:\gemini_cli\1st_project\design.png" is unclear (e.g., exact button radius approx. 30px, padding values), make reasonable assumptions based on pixel analysis and note them in code comments (e.g., // Assumed border-radius: 30px from visual estimate).
- After generating, provide a summary in the CLI output of what was created, any assumptions, and how it adheres to the 5 golden rules.
- This code will be uploaded to GitHub (repository at https://github.com/your-username/1st_project or similar) and submitted via Google Form for the assignment. Ensure files are saved in "D:\gemini_cli\1st_project" for easy git add/commit.

## Command to Run in Gemini CLI
First, navigate to the folder in terminal: cd D:\gemini_cli\1st_project. Then run 'gemini' for interactive mode and paste this full prompt. Alternatively, use: gemini -p "Full prompt text here" – ensuring the current directory is "D:\gemini_cli\1st_project" so relative references work if full paths are not directly used in file saving.