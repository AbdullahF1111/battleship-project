إليك ملف `README.md` احترافي باللغة الإنجليزية (المعيار المتعارف عليه على GitHub)، منسّق ليعرض بنية مشروعك المعتمدة على **TDD (Jest)** و**Webpack**، مع مكان بارز مخصص لرابط **GitHub Pages** في الأعلى. انسخ المحتوى التالي وضعه في `README.md` مع استبدال `YOUR-USERNAME` باسم مستخدمك على GitHub:

```markdown
# 🚢 Battleship

A classic naval strategy game built with vanilla JavaScript (ES Modules), HTML5, CSS3, and Webpack, developed following strict **Test-Driven Development (TDD)** principles with Jest as part of [The Odin Project](https://www.theodinproject.com/) curriculum.

## 🌐 Live Demo

👉 **[Play Battleship on GitHub Pages](https://abdullahf1111.github.io/battleship-project/)**

> *(Replace `YOUR-USERNAME` above with your GitHub username once GitHub Pages is active.)*

---

## ✨ Features

- **Strict Separation of Concerns:** Game rules (`Ship`, `Gameboard`, `Player`, `GameController`, and `shipPlacement`) are completely decoupled from the `DOM` rendering layer (`dom.js`).
- **Automated Fleet Placement:** Randomized ship positioning (`[5, 4, 3, 3, 2]`) with boundary validation, overlap prevention, and infinite-loop safeguards.
- **Smart Turn Loop & Validation:** Tracks hits, misses, sunk ships, and win conditions while preventing duplicate attacks on previously targeted coordinates.
- **Interactive UI:** Dual `10×10` grids with real-time visual feedback for player ships, hits, misses, game status updates, and instant game reset.
- **Comprehensive Unit Testing:** 23 passing Jest unit tests across 5 test suites covering core game logic and edge cases.

---

## 🛠️ Tech Stack

- **Language:** JavaScript (ES6+ Modules)
- **Bundler:** Webpack (`webpack-dev-server`, `HtmlWebpackPlugin`, `style-loader`, `css-loader`)
- **Testing:** Jest & Babel
- **Styling:** CSS3 (CSS Grid & Flexbox)
- **Deployment:** GitHub Pages

---

## 📂 Project Structure

```text
battleship-project/
├── src/
│   ├── ship.js             # Ship class (length, hit count, sunk status)
│   ├── gameboard.js        # 10x10 board state, ship placement, attack validation
│   ├── player.js           # Human & AI player logic and move tracking
│   ├── gameController.js   # Turn flow, game-over detection, and state coordination
│   ├── shipPlacement.js    # Randomized non-overlapping ship placement utility
│   ├── dom.js              # Grid rendering, event delegation, and UI updates
│   ├── style.css           # Layout, grid styling, and hit/miss visual states
│   ├── template.html       # Base HTML template bundled by Webpack
│   └── index.js            # Application entry point
├── tests/
│   ├── ship.test.js
│   ├── gameboard.test.js
│   ├── player.test.js
│   ├── gameController.test.js
│   └── shipPlacement.test.js
├── webpack.common.cjs
├── webpack.dev.cjs
├── webpack.prod.cjs
├── babel.config.json
└── package.json

```

---

## 🚀 Getting Started

### Prerequisites

* [Node.js](https://nodejs.org/) (v18 or higher recommended)
* npm

### Installation & Local Development

1. **Clone the repository:**
```bash
git clone [https://github.com/YOUR-USERNAME/battleship-project.git](https://github.com/YOUR-USERNAME/battleship-project.git)
cd battleship-project

```


2. **Install dependencies:**
```bash
npm install

```


3. **Run the development server:**
```bash
npm start

```


4. **Run the Jest test suite:**
```bash
npm test

```


5. **Build for production:**
```bash
npm run build

```



---

## 🧠 What I Learned

* **Test-Driven Development (TDD):** Designing public interfaces first and verifying behavior through isolated unit tests before writing any `DOM` code.
* **Modular Architecture:** Keeping game state inside pure JavaScript classes so the UI acts solely as a thin projection of the underlying state.
* **Webpack Configuration:** Managing separate development and production builds, CSS injection, and relative asset paths (`publicPath`) for GitHub Pages deployment.

---

## 📄 License

This project is open source and available under the [MIT License](https://www.google.com/search?q=LICENSE).

```

---
