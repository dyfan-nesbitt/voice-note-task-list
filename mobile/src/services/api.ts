import { ProcessAudioResponse } from "../types/task";

const API_BASE_URL = "http://192.168.1.179:3001"; // http://localhost:3001

function getFileName(uri: string) {
    const parts = uri.split("/");
    return parts[parts.length -1] || "recording.m4a";
}

export async function processAudio(audioUri: string): Promise<ProcessAudioResponse> {
    const url = `${API_BASE_URL}/api/process-audio`;
    console.log("Calling API:", url);
    console.log("Uploading audio URI:", audioUri);

    const formData = new FormData();

    formData.append("audio", {
        uri: audioUri,
        name: getFileName(audioUri),
        type: "audio/m4a",
    } as any);

    const response = await fetch(url, {
        method: "POST",
        body: formData,
    });

    console.log("Recieved response status:", response.status);

    if (!response.ok) {
        const errorText = await response.text();
        console.log("Recieved error body:", errorText);
        throw new Error(`Request failed with status ${response.status}`);
    }

    const data = await response.json();
    console.log("Recieved response body:", data);

    return data;
}