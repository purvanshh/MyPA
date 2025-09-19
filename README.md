# MyPA

Your Personal AI Assistant - Blazingly-Fast, Open-source, and Free.

## Features

- Open Source
- Privacy first (all data stored locally in your browser)
- Bring your own API keys (we don't store them)
- Chat Navigator - Easily Navigate to any message in the chat
- Multi-model support - Google Gemini (other providers removed in this build)
- Optimized React codebase (No Unnecessary re-renders)## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 💻 Running Locally

To run MyPA locally, you'll need to follow these steps:

1. **Clone the repository:**
   ```bash
   git clone https://github.com/yourusername/mypa.git
   cd mypa
   ```

2. **Install dependencies:**
   We use `pnpm` for package management.
   ```bash
   pnpm install
   ```

3. **Run the development server:**
   ```bash
   pnpm dev
   ```

4. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000) to see the application in action.

## 🛠️ Developer notes

This fork of MyPA has OpenAI and OpenRouter support removed. The app currently supports Google Gemini models only. If you want to re-enable OpenAI/OpenRouter support, revert the following changes or re-add equivalent provider code:

- Files edited in this change:
   - `frontend/stores/APIKeyStore.ts` (removed OpenAI/OpenRouter keys and providers)
   - `frontend/components/APIKeyForm.tsx` (removed OpenAI/OpenRouter API key inputs)
   - `lib/models.ts` (kept only Google Gemini models)
   - `app/api/chat/route.ts` (removed OpenAI/OpenRouter provider handling)
   - `package.json` (removed `@ai-sdk/openai` and `@openrouter/ai-sdk-provider` dependencies)

To re-enable providers:

1. Add the packages back to `package.json` and run `pnpm install`.
2. Restore the removed provider entries in `lib/models.ts` and the switch cases in `app/api/chat/route.ts`.
3. Restore the API key fields in `frontend/components/APIKeyForm.tsx` and keys in `frontend/stores/APIKeyStore.ts`.

If you want, I can create a small feature-flagged implementation so providers can be toggled without editing these files.

## 🐛 Issues & Support

If you encounter any issues or have questions, please [open an issue](https://github.com/senbo1/chat0/issues) on GitHub.

## 💰 Buy me a coffee

- [coff.ee/senbo](https://coff.ee/senbo)
