# Vim Practice App

A sleek, interactive web-based application designed to help you master Vim keybindings. Whether you're a beginner trying to learn the ropes or an advanced user looking to refine your muscle memory, this app provides a hands-on environment to practice and improve.

## Features

- **Interactive Vim Emulator**: A custom-built, React-based text editor that mimics core Vim behaviors (Normal mode, Insert mode, basic movements, and deletions).
- **Interactive Exercises**: A gamified exercise system where you complete specific tasks using Vim keybindings before time runs out!
- **Comprehensive Documentation**: A detailed, searchable index of Vim keybindings categorized by functionality, complete with interactive sandboxes to try them out.
- **Light & Dark Mode**: Fully responsive theme support using Tailwind CSS, allowing you to practice comfortably in any lighting condition.
- **Modern UI/UX**: Built with Next.js and Tailwind CSS, featuring smooth micro-animations, glassmorphism, and a polished VSCode-inspired editor aesthetic.

## Getting Started

First, ensure you have Node.js installed. Then, clone the repository and install the dependencies:

```bash
git clone https://github.com/GoyalVansh6/VIMPRAC.git
cd vim-practice
npm install
```

Run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

##  Tech Stack

- **Framework**: [Next.js](https://nextjs.org/) (App Router)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Theming**: [next-themes](https://github.com/pacocoursey/next-themes)

## Project Structure

- `src/app/page.tsx`: The main landing page.
- `src/app/exercises/`: The interactive exercises module.
- `src/app/docs/`: The dynamic keybinding documentation and sandboxes.
- `src/components/VimEditor.tsx`: The core React component powering the Vim emulation.
- `src/hooks/useVim.ts`: The custom hook containing the logic for Vim modes, cursor movement, and text manipulation.
- `src/data/`: Static data files containing the exercises and keybinding definitions.

## Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the [issues page](https://github.com/GoyalVansh6/VIMPRAC/issues) if you want to contribute.

## License

This project is open-source and available under the [MIT License](LICENSE).
