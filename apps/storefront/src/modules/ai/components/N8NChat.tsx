"use client";

import { useEffect } from "react";
import { createChat } from "@n8n/chat";

export default function N8NChat() {
  useEffect(() => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "https://cdn.jsdelivr.net/npm/@n8n/chat/dist/style.css";
    document.head.appendChild(link);

    const style = document.createElement("style");
    style.innerHTML = `
      :root {
        --chat--color-primary: #000000;
        --chat--color-primary-shade-50: #111111;
        --chat--color-primary-shade-100: #222222;
        --chat--color-secondary: #000000;
        --chat--color-white: #ffffff;
        --chat--color-light: #f5f5f5;
        --chat--color-dark: #000000;
        --chat--header--background: #000000;
        --chat--header--color: #ffffff;
        --chat--toggle--background: #000000;
        --chat--toggle--hover--background: #222222;
        --chat--message--bot--background: #f5f5f5;
        --chat--message--bot--color: #000000;
        --chat--message--user--background: #000000;
        --chat--message--user--color: #ffffff;
      }
    `;
    document.head.appendChild(style);

    createChat({
      webhookUrl:
        "http://localhost:5678/webhook/049ddfed-b56e-4cde-80b0-72f3528e0d3a/chat",
      initialMessages: [
        "Hi, I’m Mercur AI. How can I help you today?",
      ],
      i18n: {
        en: {
          title: "Mercur AI",
          subtitle: "Ask about products, sellers, orders, or support.",
          inputPlaceholder: "Type your question...",
        },
      },
    });
  }, []);

  return null;
}
