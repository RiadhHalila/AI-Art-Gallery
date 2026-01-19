// Dans src/components/Footer.jsx

import { useState } from "react";
import { Send, Mail } from "lucide-react";
import { BrandIcon } from "./BrandIcon.jsx";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { db } from "../firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

export function Footer() {
  const [message, setMessage] = useState("");
  const [isSending, setIsSending] = useState(false);

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (message.trim() === "" || isSending) return;

    setIsSending(true);
    try {
      await addDoc(collection(db, "messages"), {
        text: message,
        createdAt: serverTimestamp(),
      });
      toast.success("Message sent! Thank you for your feedback.");
      setMessage("");
    } catch (error) {
      console.error("Sending error:", error);
      toast.error("An error occurred. Please try again.");
    } finally {
      setIsSending(false);
    }
  };

  return (
    <footer className="bg-white/50 dark:bg-gray-800/20 border-t border-gray-200 dark:border-gray-700/50 mt-20 backdrop-blur-sm">
      <div className="container mx-auto px-4 py-16 text-center">
        {/* === TITRE ET ACCROCHE === */}
        <h2 className="text-3xl font-bold text-gray-800 dark:text-gray-100">
          Let's Connect
        </h2>
        <p className="mt-3 text-lg text-gray-600 dark:text-gray-400 max-w-xl mx-auto">
          Have an idea or a project in mind? I'd love to hear from you. Reach
          out via social media or leave a quick message below.
        </p>

        <div className="mt-6 flex justify-center gap-6">
          <a
            href="https://github.com/RiadhHalila"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-violet-500 transition-colors"
          >
            <BrandIcon name="github" size={24} />
          </a>
          <a
            href="http://linkedin.com/in/riadh-halila-610081ba"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-violet-500 transition-colors"
          >
            <BrandIcon name="linkedin" size={24} />
          </a>
          <a
            href="https://www.facebook.com/riadh.halila.1"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-violet-500 transition-colors"
          >
            <BrandIcon name="facebook" size={24} />
          </a>
          <a
            href="https://www.tiktok.com/@_riadh.rh?_t=ZM-90DRqrwD6vw&_r=1"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-violet-500 transition-colors"
          >
            <BrandIcon name="tiktok" size={24} />
          </a>
        </div>

        <form
          onSubmit={handleSendMessage}
          className="mt-10 max-w-lg mx-auto flex items-center gap-2"
        >
          <input
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Leave a quick message..."
            className="w-full px-4 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-full focus:ring-2 focus:ring-violet-500 focus:outline-none transition-shadow"
            disabled={isSending}
          />
          <Button
            type="submit"
            size="icon"
            className="bg-violet-600 hover:bg-violet-700 text-white rounded-full flex-shrink-0"
            disabled={isSending}
          >
            {isSending ? (
              <span className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full"></span>
            ) : (
              <Send className="h-4 w-4" />
            )}
          </Button>
        </form>
        {/* ==================================== */}
        <p className="mt-12 text-sm text-gray-500 dark:text-gray-400">
          © {new Date().getFullYear()} Your Name. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}
