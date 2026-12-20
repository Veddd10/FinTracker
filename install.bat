@echo off
echo Installing dependencies for QuantEdge Platform...

echo Installing React and Next.js...
npm install react react-dom next --no-fund --no-audit

echo Installing UI components...
npm install @radix-ui/react-dialog @radix-ui/react-label @radix-ui/react-slot @radix-ui/react-tabs --no-fund --no-audit
npm install @radix-ui/react-select @radix-ui/react-switch @radix-ui/react-toast --no-fund --no-audit
npm install @radix-ui/react-scroll-area @radix-ui/react-slider @radix-ui/react-progress --no-fund --no-audit
npm install @radix-ui/react-accordion @radix-ui/react-alert-dialog @radix-ui/react-avatar --no-fund --no-audit
npm install @radix-ui/react-dropdown-menu @radix-ui/react-separator @radix-ui/react-radio-group --no-fund --no-audit
npm install @radix-ui/react-tooltip @radix-ui/react-popover @radix-ui/react-hover-card --no-fund --no-audit

echo Installing utilities...
npm install class-variance-authority clsx tailwind-merge lucide-react --no-fund --no-audit
npm install tailwindcss postcss autoprefixer --no-fund --no-audit
npm install @tailwindcss/typography @tailwindcss/forms --no-fund --no-audit

echo Installing data visualization libraries...
npm install recharts d3 --no-fund --no-audit

echo Installing advanced trading libraries...
npm install technicalindicators trading-signals --no-fund --no-audit

echo Installing AI and machine learning libraries...
npm install @tensorflow/tfjs ml-matrix ml-regression --no-fund --no-audit

echo Running fix-jsx script...
node fix-jsx.js

echo Setup complete! Run 'npm run dev' to start the development server.
