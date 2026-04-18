export type TaskItem = {
    task: string;
    time?: string;
};

export type ProcessAudioResponse = {
    transcript: string;
    tasks: TaskItem[];
};