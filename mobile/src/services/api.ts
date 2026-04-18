import { ProcessAudioResponse } from "../types/task";

const API_BASE_URL = "http://192.168.1.179:3001"; // http://localhost:3001

export async function processAudio(): Promise<ProcessAudioResponse> {
    const url = `${API_BASE_URL}/api/process-audio`;
    console.log("Calling API:", url);

    const response = await fetch(url, {
        method: "POST"
    });

    console.log("Recieved response status:", response.status);

    if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
    }

    const data = await response.json();
    console.log("Recieved response body:", data);

    return data;
}