# Voice Note to Task List

A React Native and Express app that records a voice note, transcribes it using OpenAI, and converts the transcript into a structured task list.

## Features

- Record a short voice note in the app
- Upload recorded audio to an Express backend
- Transcribe audio to text using OpenAI Whisper
- Extract structured tasks from the transcript using an OpenAI LLM
- Display the transcript and extracted tasks in the UI
- Handle basic edge cases such as:
  - no recording selected
  - no tasks found
  - API failure
  - Show loading and error states during processing

## Tech stack

- React Native with Expo
- TypeScript
- Express
- OpenAI API

## Running locally 

### Installing dependencies

#### Mobile 

```bash
cd mobile 
npm install
```

#### Server

```bash
cd server
npm install
```

### Set environment variables

Create a .env file in server/:

```env
OPENAI_API_KEY=openai_api_key
```

### Start the backend

```bash
cd server
npm run dev
```
The backend runs on port 3001

### Start the mobile app

```bash
cd mobile
npx expo start --tunnel
```
Open the app using Expo Go, an emulator, or the browser.

## API URL

If running on a physical device, the mobile app may need to point to your computer's local network IP instead of localhost.

For physical device testing, update `mobile/src/services/api.ts`:
```ts
const API_BASE_URL = "http://192.168.x.x:3001";
```

## Example flow

1. Tap Start Recording
2. Record a voice note
3. Tap Stop Recording
4. Tap Process Recording
5. View the transcript and extracted tasks

## Implementation decisions

- I used a small Express backend so that the OpenAI API key stays off the mobile client.
- I split transcription and task extraction into separate backend services to keep the route logic readable.
- I used Expo / React Native because the assignment allowed for mobile or web.
- I kept the UI intentionally simple and focused as the brief prioritised functionality over polish.
