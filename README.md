# ☕ Spice Route Café

A multi-page website built to practice and master core **Semantic HTML5** concepts, web accessibility, and structured document design.

🌐 **Live Demo:** [https://marsalshyam.github.io/spice-route-cafe/](https://marsalshyam.github.io/spice-route-cafe/)

---

## 📖 About The Project

**Spice Route Café** is a neighbourhood café website themed around a cosy Bengaluru eatery serving fresh masala chai, filter coffee, and delicious snacks. 

This project was built from scratch as a hands-on exercise to practice HTML without external frameworks, focusing on:
- Writing clean, readable, and semantic HTML5 markup.
- Implementing accessible and user-friendly web forms.
- Structuring complex tabular data (menus, schedules).
- Organizing multi-page website navigation and media embedding.

---

## 🌟 Key Pages & Features

| Page | File | Highlights & Concepts Practiced |
| :--- | :--- | :--- |
| **Home** | [`index.html`](index.html) | Semantic header/nav/main/footer, `aria-current="page"`, external links (`target="_blank"`, `rel="noopener noreferrer"`), phone & email action links (`tel:`, `mailto:`), page-jump anchors. |
| **Menu** | [`menu.html`](menu.html) | Accessible tables with `<caption>`, `scope="col"`, and `colspan` groupings, ordered ordering steps (`<ol>`), and nested combo lists (`<ul>`). |
| **Gallery** | [`gallery.html`](gallery.html) | Semantic media containers using `<figure>` and `<figcaption>`, image embedding with descriptive `alt` text, clickable image links. |
| **Contact & Booking** | [`contact.html`](contact.html) | Rich HTML5 form controls: `text`, `email`, `tel`, `date`, `time`, `number` (with `min`/`max`), radio buttons inside `<fieldset>` & `<legend>`, `<select>` dropdowns, `<textarea>`, checkboxes, and validation attributes (`required`). |
| **Bug Fix / Playground** | [`bug-fix.html`](bug-fix.html) | Sandbox page used for testing tag fixes, element structure, and path validation. |

---

## 💡 HTML5 Concepts Explored & Mastered

- **Semantic Layout**: Replacing generic `<div>` tags with meaningful layout elements (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`, `<figure>`, `<figcaption>`).
- **Form Controls & Validation**: Building structured forms with matching `<label for="...">` and `<input id="...">` pairs, grouping radio options with `<fieldset>`, and leveraging browser-native validation (`required`, constraints).
- **Tabular Data**: Structuring prices and opening hours using clean `<table>` semantics (`<caption>`, `<thead>`, `<tbody>`, `<th>`, `<td>`, `colspan`).
- **Accessibility & Best Practices**:
  - Indicating active page state with `aria-current="page"`.
  - Adding descriptive `alt` tags for all visual content.
  - Secure external links using `rel="noopener noreferrer"`.
- **Static Asset Path Handling**: Understanding strict case-sensitivity and file extension handling (`.jpeg` vs `.jpg`) across local and production deployment environments.

---

## 📁 Project Structure

```text
spice-route-cafe/
│
├── index.html            # Home page
├── menu.html             # Menu and opening hours
├── gallery.html          # Photo gallery with captions
├── contact.html          # Table booking reservation form
├── bug-fix.html          # Practice and test playground
├── README.md             # Project documentation
│
└── images/               # Café photography assets
    ├── cafe-front.jpeg
    ├── filter-coffee.jpeg
    ├── masala-chai.jpeg
    ├── our-team.jpeg
    ├── reading-corner.jpeg
    └── samosas.jpeg
```

---

## 🚀 Getting Started Locally

To run this project locally on your machine:

1. **Clone the repository:**
   ```bash
   git clone https://github.com/marsalshyam/spice-route-cafe.git
   cd spice-route-cafe
   ```

2. **Open in your browser:**
   - Double-click `index.html` to open it in your default web browser, **or**
   - Use the VS Code **Live Server** extension (right-click `index.html` -> *Open with Live Server*).

---

## 👤 Author

- **Shyam**
- GitHub: [@marsalshyam](https://github.com/marsalshyam)
- Live Site: [Spice Route Café](https://marsalshyam.github.io/spice-route-cafe/)
