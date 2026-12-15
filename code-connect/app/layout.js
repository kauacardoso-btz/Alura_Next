import { Prompt } from "next/font/google";
import "./globals.css";
import { Aside } from "./components/Aside/Aside";

const prompt = Prompt({
  weight: ['400', '600'],
  subsets: ['latin']
})

export const metadata = {
  title: "Code Connect",
  description: "Uma red socail para devs!",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="pt-br"
      className={prompt.className}
    >
      <body className="min-h-full flex flex-col">
        <div className="app-container">
          <Aside />
          {children}
        </div>
      </body>
    </html>
  );
}
