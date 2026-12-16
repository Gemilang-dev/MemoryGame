# 🧠 Hardware Memory Challenge (8×8) — Memory Game V.2

An interactive, zero-dependency classroom & auditorium competition web app designed to introduce high school students to core computer hardware components (**CPU, RAM, SSD, GPU**) through **memory, teamwork, strategy, and mathematical logic**.

Originally developed for **IT Week at Richmond Park Sarajevo** as the general-IT evolution of *Memory Game V.1 (Memory Segmentation: Poker Edition)*.

<p align="center">
  <img src="assets/game-preview.png" alt="Hardware Memory Challenge 8x8 Board Preview" width="900" />
</p>

---

## 🎬 Video Tutorial (1-Minute Game Guide)

Click the thumbnail below to watch the full **1-minute animated tutorial** explaining the arena rules, 8×8 memorization strategy, QR code handoff, and rapid-fire quiz:

<p align="center">
  <a href="https://github.com/Gemilang-dev/MemoryGame/blob/main/assets/tutorial-video.mp4" title="Watch the 1-Minute Tutorial Video">
    <img src="assets/tutorial-thumbnail.png" alt="Watch 1-Minute Hardware Memory Challenge Tutorial" width="760" />
  </a>
</p>

<p align="center">
  🎥 <a href="assets/tutorial-video.mp4"><strong>Open / Download Tutorial Video (MP4)</strong></a>
</p>

---

## 🖼️ Official Competition Poster

Ready-to-print A4 poster for promoting the competition around your school or campus:

<p align="center">
  <img src="assets/poster.png" alt="Hardware Memory Challenge Official Poster" width="560" />
</p>

- 📄 **Printable PDF:** [HMC Poster.pdf](HMC%20Poster.pdf)
- ✏️ **Editable HTML Poster** *(click schedule/venue fields to edit before printing to PDF)*: [poster.html](poster.html)

---

## 💻 Know the 4 Hardware Cards

The **8×8 grid (64 randomized cards)** is populated with 4 fundamental computer components, each with a distinct color and icon:

| Card | Color | Role |
| :---: | :---: | :--- |
| **CPU** | 🔴 Red | Processor — executes instructions & calculations |
| **RAM** | 🔵 Blue | Memory — temporary active working memory |
| **SSD** | 🟢 Green | Storage — fast persistent data storage |
| **GPU** | 🟡 Yellow | Graphics — parallel & visual processing |

---

## 🕹️ How the Competition Works

1. **Enter & Collect Phones** — Students pair up in **teams of 2**. Before the round starts, all phones are collected by the teacher (no notes, no cameras—100% teamwork and memory).
2. **10-Minute Memorization** — All **64 random cards** on the 8×8 board flip face-up. Teams divide rows/columns, spot patterns, and memorize positions, colors, and counts together.
3. **Flip Face-Down & Scan QR Code** — When time runs out, all 64 cards flip face-down. Only **1 player per team** receives a phone back to scan the QR code and open the official Google Form.
4. **10s Countdown & Rapid-Fire Quiz** — Hit *Ready* for a 10-second countdown, then answer **30 auto-generated short-answer questions** (**45 seconds per question** before auto-advancing).

---

## 🧩 Beyond Rote Memory: 16 Dynamic Question Categories

Every shuffled board dynamically generates fresh, non-repeating questions across **16 logic & spatial categories**, including:

- **Row & Column Counts** — *"How many CPU cards are in Row 6?"*
- **Prime Number Logic** — *"Between Row 1 and Row 4, which row has a prime number (2, 3, 5, or 7) of SSD cards?"*
- **Even / Odd Parity** — *"Does Row 5 have an even or odd number of CPU cards?"*
- **Coordinates & Corners** — *"Which computer component is at Row 4, Column 3?"*
- **Relative Position (Neighbors)** — *"What color is the card directly below Row 6, Column 5?"*
- **Main & Anti-Diagonals** — *"How many GPU cards are on the main diagonal?"*
- **Combined Totals** — *"What is the total number of RAM cards in Row 3 and Row 5 combined?"*
- **Comparisons, Most Frequent & Missing Cards** — *"Which component is completely missing (0 cards) in Row 2?"*

---

## ⚙️ Teacher Features & Quick Start

No build tools, servers, or dependencies required—just pure **HTML, CSS, and Vanilla JavaScript**.

### Run Locally
1. Clone or download this repository:
   ```bash
   git clone https://github.com/Gemilang-dev/MemoryGame.git
   ```
2. Open `index.html` directly in any modern browser (Chrome, Edge, Firefox, Safari) and project it onto a classroom screen or auditorium projector.
3. Click the **⚙️ Settings** icon in the top-right corner to customize:
   - Memorization duration (default: `10 min`)
   - Ready countdown (default: `10s`)
   - Time per question (default: `45s`)
   - Number of questions (default: `30`)
   - **Upload your own Google Form QR Code** directly in the browser (or replace `qr-code.png`).
4. After the quiz ends, click **Reveal Board & Answer Key** to interactively highlight answers on the grid, or **Download Table & Q&A** to save a full printable HTML answer key for grading.

---

## 📁 Repository Structure

```text
MemoryGame/
├── index.html                  # Main interactive 8×8 competition game
├── styles.css                  # Responsive auditorium-ready UI & card flip animations
├── app.js                      # Board generator, timers, Web Audio SFX, 16 Q&A generators, report export
├── poster.html                 # Editable A4 competition poster (print to PDF)
├── HMC Poster.pdf              # Ready-to-print A4 poster PDF
├── qr-code.png                 # Default QR code placeholder (replaceable in Settings)
├── qr-video.png                # QR code linking to the video guide (used in poster.html)
├── assets/
│   ├── game-preview.png        # Gameplay screenshot
│   ├── poster.png              # Rendered poster preview for README
│   ├── tutorial-thumbnail.png  # Video tutorial thumbnail
│   └── tutorial-video.mp4      # 1-minute stickman animated tutorial video
└── README.md
```

---

## 📜 License

Free to use, adapt, and remix for classrooms, workshops, and school IT competitions. If you run this game with your students, feel free to share your experience!
