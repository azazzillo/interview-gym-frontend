import { useState, useRef, useCallback } from "react";

/**
 * Хук для записи аудио с микрофона
 * 
 * Пример:
 *   const { startRecording, stopRecording, recording, audioBlob } = useMediaRecorder();
 */
export function useMediaRecorder() {
  const [recording, setRecording] = useState(false);
  const [audioBlob, setAudioBlob] = useState(null);
  const recorderRef = useRef(null);
  const chunksRef = useRef([]);

  const startRecording = useCallback(async (stream) => {
    chunksRef.current = [];
    const recorder = new MediaRecorder(stream, { mimeType: "audio/webm" });
    recorder.ondataavailable = (e) => chunksRef.current.push(e.data);
    recorder.start();
    recorderRef.current = recorder;
    setRecording(true);
    setAudioBlob(null);
  }, []);

  const stopRecording = useCallback(() => {
    return new Promise((resolve) => {
      const recorder = recorderRef.current;
      if (!recorder) return resolve(null);
      recorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: "audio/webm" });
        setAudioBlob(blob);
        setRecording(false);
        resolve(blob);
      };
      recorder.stop();
    });
  }, []);

  return { startRecording, stopRecording, recording, audioBlob };
}
