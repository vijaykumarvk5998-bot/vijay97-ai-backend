VIJAY97 ENHANCE AI — AI BACKEND STARTER

This is the secure backend starter for real AI photo restoration using fal.ai.
It is NOT yet connected to your existing HTML page or deployed online.

SETUP (on a computer or cloud Node.js host):
1. Install Node.js 20 or newer.
2. Extract this ZIP and open a terminal in this folder.
3. Run: npm install
4. Copy .env.example to .env
5. Create an account at https://fal.ai and generate an API key.
6. Put the key in .env as FAL_KEY=your_key
7. Run: npm start
8. Test: open http://localhost:3000/health

API:
POST /api/restore
JSON body: { "image_url": "https://..." }

IMPORTANT:
- Never share your API key or put it in public frontend code.
- The endpoint accepts HTTPS image URLs. A production upload flow still needs secure
  file upload/storage, authentication, rate limits, usage limits, and abuse protection.
- AI calls can cost money. Check the selected model's current price before public launch.
- This starter restores an image; it does not yet implement every editor button.
- Do not deploy publicly until authentication, upload validation, rate limiting,
  storage cleanup, and billing/usage controls are added.

Model docs:
https://fal.ai/models/fal-ai/image-apps-v2/photo-restoration/api
