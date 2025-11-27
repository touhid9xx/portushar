// components/ThemeStyles.tsx (Updated)
"use client";

export default function ThemeStyles() {
  return (
    <style jsx global>{`
      /* Apply dynamic background color to the body element */
      body {
        background-color: var(--color-background-body);
        transition: background-color 0.3s ease; /* Smooth transition for background */
      }
      /* Ensures text uses the defined CSS variables */
      .text-primary {
        color: var(--color-primary);
        text-shadow: 0 0 5px var(--color-primary), 0 0 10px var(--color-primary),
          0 0 15px var(--color-primary);
      }
      .text-body-color {
        color: var(--color-text-body);
      }
      h1,
      h2,
      h3,
      h4,
      h5,
      h6 {
        font-family: var(--font-heading);
      }
      .font-title {
        font-family: var(--font-title);
      }
      .font-body {
        font-family: var(--font-body);
      }
      /* Apply background color and shadow using the new variables */
      .card-bg {
        background-color: var(--color-background-card);
        box-shadow: 0 4px 6px var(--color-shadow);
      }
    `}</style>
  );
}
