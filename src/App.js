import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// src/App.jsx
import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import MarkdownPreview from "./MarkdownPreview.jsx";
import EditorPage from "./pages/editorpage.jsx";
import PreviewPage from "./pages/PreviewPage.jsx";
import SettingsPage from "./pages/SettingsPage.jsx";
import ErrorTest from "./pages/ErrorTest.jsx";
import NotFound from "./pages/NotFound.jsx";
import ErrorBoundary from "./components/ErrorBoundary.jsx";
import { MarkdownProvider } from "./context/MarkdownContext.jsx";
import { Card, CardHeader, CardTitle, CardContent } from "./components/ui/card.jsx"; // changed from @/
import { Button } from "./components/ui/button.jsx"; // changed from @/
export default function App() {
    return (_jsx(Router, { children: _jsx(MarkdownProvider, { children: _jsxs("main", { className: "min-h-screen bg-gray-50 text-gray-800 font-sans", children: [_jsx("header", { className: "p-4 bg-blue-600 text-white shadow-md", children: _jsx("h1", { className: "text-3xl font-bold text-center", children: "\uD83D\uDCDD Markdown Previewer" }) }), _jsxs("div", { className: "max-w-5xl mx-auto p-6", children: [_jsx(ErrorBoundary, { children: _jsxs(Routes, { children: [_jsx(Route, { path: "/", element: _jsxs(Card, { className: "shadow-lg", children: [_jsx(CardHeader, { children: _jsx(CardTitle, { className: "text-xl font-semibold", children: "Write and Preview Markdown" }) }), _jsx(CardContent, { children: _jsx(MarkdownPreview, {}) })] }) }), _jsx(Route, { path: "/editor", element: _jsx(EditorPage, {}) }), _jsx(Route, { path: "/preview", element: _jsx(PreviewPage, {}) }), _jsx(Route, { path: "/settings", element: _jsx(SettingsPage, {}) }), _jsx(Route, { path: "/error-test", element: _jsx(ErrorTest, {}) }), _jsx(Route, { path: "*", element: _jsx(NotFound, {}) })] }) }), _jsxs("nav", { "aria-label": "Main navigation", className: "flex justify-center gap-4 mt-8", children: [_jsx(Link, { to: "/", "aria-label": "Go to Home page", children: _jsx(Button, { variant: "default", children: "Home" }) }), _jsx(Link, { to: "/editor", "aria-label": "Go to Editor page", children: _jsx(Button, { variant: "secondary", children: "Editor" }) }), _jsx(Link, { to: "/preview", "aria-label": "Go to Preview page", children: _jsx(Button, { variant: "secondary", children: "Preview" }) }), _jsx(Link, { to: "/settings", "aria-label": "Go to Settings page", children: _jsx(Button, { variant: "secondary", children: "Settings" }) }), _jsx(Link, { to: "/error-test", "aria-label": "Go to Error Test page", children: _jsx(Button, { variant: "secondary", children: "Error Test" }) })] })] })] }) }) }));
}
//# sourceMappingURL=App.js.map