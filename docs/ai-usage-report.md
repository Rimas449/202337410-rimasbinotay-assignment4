# AI Usage Report

## 1. AI Tool Used

For this assignment, I used ChatGPT as a coding assistant, learning partner, and documentation helper.

I used ChatGPT to:

- Understand the Assignment 4 requirements.
- Plan the new features before making changes.
- Continue improving the Assignment 3 portfolio.
- Add the GitHub repository search feature.
- Load public GitHub repositories dynamically.
- Sort repositories by name, stars, and update date.
- Add loading and error messages for the API request.
- Maintain the existing project filtering feature.
- Improve the contact-form validation and feedback.
- Add CSS styling for the search box and repository controls.
- Add lazy loading to project images.
- Update the README and technical documentation.
- Test the website using GitHub Pages.
- Receive guidance while uploading files and deploying the repository.

## 2. Features Added with AI Assistance

### GitHub Repository Search

ChatGPT helped me add a search box to the GitHub repositories section.

Users can search repositories by:

- Repository name.
- Repository description.

The search updates while the user types. If no repository matches the search, the website displays:

```text
No repositories match your search.
```

### GitHub API Integration

The website requests public repositories from:

```text
https://api.github.com/users/Rimas449/repos?per_page=100
```

The repositories are loaded using JavaScript `fetch()` and `async/await`.

Each repository is displayed dynamically with:

- Repository name.
- Repository description.
- Number of stars.
- Number of forks.
- A link to the repository.

### Repository Sorting

A sorting dropdown is included in the GitHub section.

Users can sort repositories by:

- Recently updated.
- Name.
- Number of stars.

The sorting option updates the displayed repository cards without refreshing the page.

The search and sorting features work together. The application first filters the repositories and then sorts the matching results.

### Loading and Error Handling

The website displays a loading message while the GitHub API request is processing.

If the request fails, the website displays an error message instead of leaving the section empty.

The repository list is also cleared if the API request cannot be completed.

### Dynamic Project Filtering

The existing project filter was kept in the project.

The filter buttons are:

- All.
- Web.
- API.

JavaScript checks the `data-category` value of each project card and hides projects that do not match the selected category.

An empty-state message is shown if no projects match the selected filter.

### Dark and Light Theme

The theme toggle was kept in the project.

The selected theme is stored using browser `localStorage`. This allows the website to remember the selected theme after the page is refreshed.

### Contact Form Validation

The contact form checks whether the name, email, and message fields are completed.

The form:

- Displays an error message when a field is empty.
- Displays a success message when the form is completed correctly.
- Prevents the page from refreshing during submission.
- Resets the form after a successful submission.

### Performance Improvements

The project images use lazy loading with the `loading="lazy"` attribute.

The website also avoids external frameworks and keeps the JavaScript file at the end of the HTML body.

## 3. Usage Log

| ID | Tool (model) | Date | Purpose | Files affected | What was changed and how it was verified |
|---|---|---|---|---|---|
| C01 | ChatGPT | November 28, 2026 | Planned and implemented the Assignment 4 improvements, including repository search, documentation updates, deployment, and testing | `index.html`, `css/styles.css`, `js/script.js`, `README.md`, `docs/technical-documentation.md`, `docs/ai-usage-report.md` | I reviewed and adapted the suggested code, committed the files to GitHub, deployed the website with GitHub Pages, and tested the search, sorting, filters, theme, form, API loading, and responsive layout |

The complete and unedited conversation for `C01` is included in the submitted AI Evidence ZIP file inside the `conversations/` folder.

## 4. Benefits of Using AI

AI assistance provided several benefits:

- It helped me understand the Assignment 4 requirements.
- It provided examples of JavaScript event listeners and DOM manipulation.
- It helped me understand how to search and filter API data.
- It helped me understand how to sort an array of repositories.
- It helped me add loading and error states.
- It helped me improve the existing project filter.
- It helped me understand how `localStorage` keeps the selected theme.
- It helped me organize the project documentation.
- It helped me troubleshoot the GitHub repository and GitHub Pages setup.
- It helped me test the website step by step.

## 5. Challenges and Manual Improvements

The AI-generated suggestions were reviewed before being used.

I made several manual decisions and improvements:

- I kept the existing portfolio design instead of rebuilding the entire website.
- I used my own GitHub username in the API request.
- I selected the sorting options used in the GitHub section.
- I decided how repository information should appear on each card.
- I added the repository search feature to the existing GitHub section.
- I kept the project filter simple and suitable for the assignment.
- I checked that the GitHub section and Contact section were separate.
- I checked that file paths matched the project folder structure.
- I tested the website using GitHub Pages.
- I tested the search box with matching and non-matching text.
- I tested the theme toggle, project filters, contact form, API loading, and repository sorting.
- I replaced the browser default styling problem by restoring the complete CSS file.
- I removed unnecessary or overly complicated suggestions.
- I edited the documentation so it describes my actual project.

## 6. Learning Outcomes

Through this assignment, I learned:

- How to use `fetch()` to request data from an external API.
- How to use `async` and `await` with JavaScript requests.
- How to check whether an API response was successful.
- How to display API data by creating HTML elements with JavaScript.
- How to use `textContent` when displaying external data.
- How to search an array of repositories using `filter()`.
- How to search text using `toLowerCase()` and `includes()`.
- How to sort arrays using JavaScript.
- How to sort text using `localeCompare()`.
- How to sort repositories using stars and update dates.
- How to display loading and error messages.
- How to display an empty-state message when there are no results.
- How to manage application state using variables and `localStorage`.
- How to use JavaScript event listeners.
- How to use `data-*` attributes for project filtering.
- How to show and hide elements using the `hidden` property.
- How to validate form input before accepting a submission.
- How to use `event.preventDefault()` to stop a form from refreshing.
- How lazy loading can improve page performance.
- How to deploy a static website using GitHub Pages.

## 7. Responsible Use of AI

I used ChatGPT as a support tool and learning assistant rather than submitting unmodified AI-generated work.

I worked through the project step by step and reviewed the suggested code before using it. I adapted the code to my existing portfolio, used my own GitHub username, selected the repository sorting options, added the search feature, and tested the features myself.

I also asked for explanations when I did not understand a step. This helped me understand how the HTML, CSS, JavaScript, and GitHub API work together.

The final project was reviewed, edited, tested, and adapted to meet the assignment requirements.

ChatGPT was also used to help explain the presentation requirements and documentation process. Any additional AI use for the presentation will be included in the final usage log and evidence ZIP.

## 8. AI Evidence

The AI Evidence ZIP is named:

```text
202337410-rimasbinotay-assignment4-ai-evidence.zip
```

It contains:

```text
conversations/
artifacts/
```

The `conversations/` folder contains the complete and unedited Assignment 4 conversation.

The `artifacts/` folder contains intermediate files or notes produced during the development process before final editing.

The AI Evidence ZIP is not committed to the GitHub repository.
## AI Use for the Presentation

ChatGPT was used to help organize the presentation structure and prepare speaking points for the application demonstration. I reviewed and adapted the content before using it in my presentation. I will create and deliver the final presentation myself.
## 9. Declaration

Name: Rimas Binotay

Student ID: 202337410

Date: November 28, 2026

I declare that this report and the attached evidence document all of my AI use in this assignment, with complete and unedited conversations, and that I understand and can explain all the code I submitted. I understand that undeclared AI use or a false declaration will be treated as plagiarism according to KFUPM regulations.
