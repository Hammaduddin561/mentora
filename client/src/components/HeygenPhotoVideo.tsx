"use client";

import React, { useMemo, useRef, useState } from "react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

// HeyGen voice options - users can select based on their photo
const voiceOptions = [
  { id: "2d5b0e6cf36f460aa7fc47e3eee4ba54", label: "Male (Andrew)", gender: "male" },
  { id: "1bd001e7e50f421d891986aad5158bc8", label: "Female (Sara)", gender: "female" },
  { id: "c684d5b6e6e84fb38edab4b4b5a9626f", label: "Male (Paul)", gender: "male" },
  { id: "eb8ca860eb7e42f3866c2e7fb4882021", label: "Female (Ellie)", gender: "female" },
];
const defaultVoiceId = voiceOptions[0].id; // Default to male voice
const photoAvatarGroupEndpoint =
  "https://api.heygen.com/v2/photo_avatar/avatar_group/create";
const photoAvatarAddLooksEndpoint =
  "https://api.heygen.com/v2/photo_avatar/avatar_group/add";
const photoAvatarDetailsEndpoint = "https://api.heygen.com/v2/photo_avatar/{id}";
const photoAvatarAddMotionEndpoint =
  "https://api.heygen.com/v2/photo_avatar/add_motion";
const videoGenerateEndpoint = "https://api.heygen.com/v2/video/generate";
const statusEndpoint = "https://api.heygen.com/v1/video_status.get?video_id={video_id}";
const quotaEndpoint = "https://api.heygen.com/v2/user/remaining_quota";
const defaultBackground = "#FFFFFF";
const motionPrompt = "Calm teacher gestures, natural blinking, steady posture.";
const motionType = "consistent";
const avatarCacheKey = "heygenPhotoAvatarCache.v1";

type ResponseLogEntry = {
  step: string;
  endpoint: string;
  ok?: boolean;
  status?: number;
  data?: unknown;
};

type AvatarCacheEntry = {
  groupId?: string;
  lookId?: string;
  motionId?: string;
  motionBlocked?: boolean;
  updatedAt?: number;
};

type AvatarCache = Record<string, AvatarCacheEntry>;

function buildScript(topic: string) {
  const cleanTopic = topic.trim() || "the topic";
  return `Hi, I'm your AI-generated tutor with consent and curriculum grounding. Today we're learning about ${cleanTopic}.

In one sentence: ${cleanTopic} explains how key parts work together to produce a result. We'll cover the core idea, the steps, and why it matters.

Example: ${cleanTopic} shows up in everyday life whenever a process turns inputs into outcomes.

Pause and ask: which part happens first?
Micro-quiz: name one component of ${cleanTopic} and its role.`;
}

function unwrapData(payload: any) {
  if (!payload) {
    return null;
  }
  if (payload.data && payload.data.data !== undefined) {
    return payload.data.data;
  }
  if (payload.data !== undefined) {
    return payload.data;
  }
  return payload;
}

function extractErrorMessage(payload: any) {
  const inner = payload?.data;
  if (typeof inner === "string") {
    return inner;
  }
  return (
    inner?.message ||
    inner?.data?.message ||
    inner?.error?.message ||
    payload?.error ||
    payload?.message ||
    "Request failed."
  );
}

function extractVideoId(payload: any) {
  const data = unwrapData(payload);
  return (
    data?.video_id ||
    data?.videoId ||
    data?.video?.id ||
    payload?.video_id ||
    payload?.videoId ||
    null
  );
}

function extractVideoUrl(payload: any) {
  const data = unwrapData(payload);
  return (
    data?.video_url ||
    data?.videoUrl ||
    data?.video?.url ||
    payload?.video_url ||
    payload?.videoUrl ||
    null
  );
}

function extractGroupId(payload: any) {
  const data = unwrapData(payload);
  return data?.group_id || data?.groupId || data?.id || null;
}

function extractPhotoAvatarList(payload: any) {
  const data = unwrapData(payload);
  if (Array.isArray(data?.photo_avatar_list)) {
    return data.photo_avatar_list;
  }
  if (Array.isArray(data?.data?.photo_avatar_list)) {
    return data.data.photo_avatar_list;
  }
  return null;
}

function extractPhotoAvatarId(payload: any) {
  const list = extractPhotoAvatarList(payload);
  if (list && list.length > 0) {
    return list[0]?.id || null;
  }
  return null;
}

function extractAvatarId(payload: any) {
  const data = unwrapData(payload);
  return data?.id || data?.avatar_id || data?.avatarId || null;
}

function extractStatus(payload: any) {
  const data = unwrapData(payload);
  return data?.status || null;
}

function extractStatusError(payload: any) {
  const data = unwrapData(payload);
  return data?.error_msg || data?.error?.message || null;
}

function loadAvatarCache() {
  try {
    const raw = localStorage.getItem(avatarCacheKey);
    if (!raw) {
      return {};
    }
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch (error) {
    return {};
  }
}

function saveAvatarCache(cache: AvatarCache) {
  try {
    localStorage.setItem(avatarCacheKey, JSON.stringify(cache));
  } catch (error) {
    // Ignore storage failures.
  }
}

function getCachedAvatar(fingerprint: string) {
  const cache = loadAvatarCache();
  return cache[fingerprint] || null;
}

function updateCachedAvatar(fingerprint: string, patch: AvatarCacheEntry) {
  const cache = loadAvatarCache();
  const next = { ...(cache[fingerprint] || {}), ...patch, updatedAt: Date.now() };
  cache[fingerprint] = next;
  saveAvatarCache(cache);
  return next;
}

function clearCachedAvatar(fingerprint: string) {
  const cache = loadAvatarCache();
  if (cache[fingerprint]) {
    delete cache[fingerprint];
    saveAvatarCache(cache);
  }
}

async function getFileFingerprint(file: File) {
  if (typeof window !== "undefined" && window.crypto?.subtle && file.arrayBuffer) {
    const buffer = await file.arrayBuffer();
    const digest = await window.crypto.subtle.digest("SHA-256", buffer);
    const hashArray = Array.from(new Uint8Array(digest));
    return hashArray.map((byte) => byte.toString(16).padStart(2, "0")).join("");
  }
  return `${file.name}|${file.size}|${file.lastModified}`;
}

function shouldDisableMotion(errorMessage: string) {
  const message = (errorMessage || "").toLowerCase();
  return (
    message.includes("pro plan") ||
    message.includes("api pro") ||
    message.includes("feature requires") ||
    message.includes("not allowed")
  );
}

async function readFileAsDataUrl(file: File) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ""));
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
}

export function HeygenPhotoVideo() {
  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [topic, setTopic] = useState("");
  const [apiKey, setApiKey] = useState("");
  const [voiceId, setVoiceId] = useState(defaultVoiceId);
  const [statusText, setStatusText] = useState("Ready to generate.");
  const [responseLog, setResponseLog] = useState<ResponseLogEntry[]>([]);
  const [videoUrl, setVideoUrl] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const isSubmittingRef = useRef(false);

  const responseJson = useMemo(
    () => JSON.stringify(responseLog, null, 2),
    [responseLog]
  );

  const logResponse = (step: string, endpoint: string, response: any) => {
    setResponseLog((prev) => [
      ...prev,
      {
        step,
        endpoint,
        ok: response?.ok,
        status: response?.status,
        data: response?.data,
      },
    ]);
  };

  const uploadPhoto = async (file: File) => {
    const dataUrl = await readFileAsDataUrl(file);
    const base64 = dataUrl.split(",")[1];
    const response = await fetch("/api/heygen/upload", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        apiKey,
        mimeType: file.type || "application/octet-stream",
        dataBase64: base64,
      }),
    });
    const data = await response.json();
    logResponse("Upload photo", "/api/heygen/upload", data);
    if (!response.ok || data.ok === false) {
      throw new Error(extractErrorMessage(data) || "Upload failed.");
    }
    const imageKey =
      data?.data?.image_key ||
      data?.data?.key ||
      data?.data?.data?.image_key ||
      data?.data?.data?.asset_id ||
      data?.data?.data?.id ||
      data?.data?.data?.key ||
      data?.data?.asset_id ||
      data?.data?.id ||
      null;
    if (!imageKey) {
      throw new Error("Upload succeeded but image key not found.");
    }
    return imageKey;
  };

  const postHeygen = async (step: string, endpoint: string, payload: unknown) => {
    const response = await fetch("/api/heygen", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ endpoint, payload, apiKey }),
    });
    const data = await response.json();
    logResponse(step, endpoint, data);
    if (!response.ok || data.ok === false) {
      throw new Error(extractErrorMessage(data));
    }
    return data;
  };

  const getHeygen = async (step: string, endpoint: string) => {
    const response = await fetch("/api/heygen/status", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ endpoint, apiKey }),
    });
    const data = await response.json();
    logResponse(step, endpoint, data);
    if (!response.ok || data.ok === false) {
      throw new Error(extractErrorMessage(data));
    }
    return data;
  };

  const pollForAvatarReady = async (avatarId: string) => {
    if (!photoAvatarDetailsEndpoint.includes("{id}")) {
      throw new Error("Avatar details endpoint template missing {id}.");
    }
    const endpoint = photoAvatarDetailsEndpoint.replace("{id}", avatarId);
    const maxAttempts = 60;
    const intervalMs = 8000;
    for (let attempt = 0; attempt < maxAttempts; attempt += 1) {
      const data = await getHeygen("Avatar status", endpoint);
      const status = extractStatus(data);
      if (status === "completed" || status === "ready") {
        return;
      }
      if (status === "moderation_rejected") {
        throw new Error("Photo avatar rejected by moderation.");
      }
      if (status === "failed") {
        throw new Error(extractStatusError(data) || "Avatar processing failed.");
      }
      setStatusText(`Preparing avatar... (${attempt + 1}/${maxAttempts})`);
      await new Promise((resolve) => setTimeout(resolve, intervalMs));
    }
    throw new Error("Timed out waiting for avatar readiness.");
  };

  const pollForVideo = async (videoId: string) => {
    if (!statusEndpoint.includes("{video_id}")) {
      setStatusText("Status endpoint template missing {video_id}.");
      return;
    }
    setStatusText("Polling for video status...");
    const maxAttempts = 90;
    const intervalMs = 8000;
    for (let attempt = 0; attempt < maxAttempts; attempt += 1) {
      await new Promise((resolve) => setTimeout(resolve, intervalMs));
      const endpoint = statusEndpoint.replace("{video_id}", videoId);
      const data = await getHeygen("Video status", endpoint);
      const status = extractStatus(data);
      if (status === "failed") {
        setStatusText(extractStatusError(data) || "Video failed.");
        return;
      }
      const url = extractVideoUrl(data);
      if (url) {
        setVideoUrl(url);
        setStatusText("Video ready.");
        return;
      }
      setStatusText(`Still processing... (${attempt + 1}/${maxAttempts})`);
    }
    setStatusText("Timed out waiting for video.");
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (isSubmittingRef.current) {
      setStatusText("A request is already running.");
      return;
    }
    if (!topic.trim()) {
      setStatusText("Lesson topic is required.");
      return;
    }
    // if (!apiKey.trim()) {
    //   setStatusText("API key is required.");
    //   return;
    // }
    if (!photoFile) {
      setStatusText("Avatar photo is required.");
      return;
    }

    isSubmittingRef.current = true;
    setIsSubmitting(true);
    setStatusText("Preparing request...");
    setResponseLog([]);
    setVideoUrl("");

    try {
      setStatusText("Checking API access...");
      await getHeygen("Quota check", quotaEndpoint);

      const fingerprint = await getFileFingerprint(photoFile);
      let cached = getCachedAvatar(fingerprint);
      let groupId = cached?.groupId || null;
      let lookId = cached?.lookId || null;
      let motionId = cached?.motionId || null;
      let motionBlocked = cached?.motionBlocked === true;

      if (lookId) {
        setStatusText("Reusing existing avatar...");
        try {
          await pollForAvatarReady(lookId);
        } catch (error) {
          clearCachedAvatar(fingerprint);
          groupId = null;
          lookId = null;
          motionId = null;
          motionBlocked = false;
        }
      }

      if (!lookId) {
        setStatusText("Uploading photo to HeyGen...");
        const imageKey = await uploadPhoto(photoFile);

        setStatusText("Creating photo avatar...");
        const groupPayload = {
          name: `${topic} Photo Avatar`,
          image_key: imageKey,
        };
        const groupData = await postHeygen(
          "Create photo avatar group",
          photoAvatarGroupEndpoint,
          groupPayload
        );
        groupId = extractGroupId(groupData);
        if (!groupId) {
          throw new Error("Photo avatar creation failed: missing group ID.");
        }

        setStatusText("Adding avatar look...");
        const lookPayload = {
          group_id: groupId,
          image_keys: [imageKey],
          name: `${topic} Look`,
        };
        const lookData = await postHeygen(
          "Add avatar look",
          photoAvatarAddLooksEndpoint,
          lookPayload
        );
        lookId = extractPhotoAvatarId(lookData);
        if (!lookId) {
          throw new Error("Photo avatar look creation failed.");
        }

        updateCachedAvatar(fingerprint, {
          groupId,
          lookId,
          motionId: undefined,
          motionBlocked: false,
        });

        setStatusText("Preparing avatar...");
        await pollForAvatarReady(lookId);
      }

      let talkingPhotoId = lookId;
      if (motionId) {
        try {
          setStatusText("Reusing motion avatar...");
          await pollForAvatarReady(motionId);
          talkingPhotoId = motionId;
        } catch (error) {
          motionId = null;
          updateCachedAvatar(fingerprint, { motionId: undefined });
        }
      }

      if (!motionId && !motionBlocked) {
        try {
          setStatusText("Adding motion to avatar...");
          const motionData = await postHeygen(
            "Add motion",
            photoAvatarAddMotionEndpoint,
            {
              id: lookId,
              prompt: motionPrompt,
              motion_type: motionType,
            }
          );
          motionId = extractAvatarId(motionData);
          if (motionId) {
            updateCachedAvatar(fingerprint, { motionId });
            talkingPhotoId = motionId;
            await pollForAvatarReady(motionId);
          }
        } catch (error: any) {
          if (shouldDisableMotion(error?.message || "")) {
            updateCachedAvatar(fingerprint, { motionBlocked: true });
          }
          setStatusText("Motion generation failed. Using base photo avatar...");
        }
      }

      setStatusText("Generating lesson video...");
      const videoPayload = {
        dimension: { width: 1280, height: 720 },
        video_inputs: [
          {
            character: {
              type: "talking_photo",
              talking_photo_id: talkingPhotoId,
              talking_style: "stable",
              expression: "default",
            },
            voice: {
              type: "text",
              voice_id: voiceId,
              input_text: buildScript(topic),
            },
            background: {
              type: "color",
              value: defaultBackground,
            },
          },
        ],
      };
      const videoData = await postHeygen(
        "Generate video",
        videoGenerateEndpoint,
        videoPayload
      );
      const url = extractVideoUrl(videoData);
      const videoId = extractVideoId(videoData);
      if (url) {
        setVideoUrl(url);
        setStatusText("Video ready.");
        return;
      }
      if (videoId) {
        await pollForVideo(videoId);
      } else {
        setStatusText("No video ID returned.");
      }
    } catch (error: any) {
      setStatusText(error?.message || "Request failed.");
    } finally {
      isSubmittingRef.current = false;
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-4">
      <Card className="p-4 space-y-4">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid gap-4 md:grid-cols-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Avatar photo</label>
              <Input
                type="file"
                accept="image/*"
                disabled={isSubmitting}
                onChange={(event) => setPhotoFile(event.target.files?.[0] || null)}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Lesson topic</label>
              <Input
                type="text"
                placeholder="e.g. Photosynthesis"
                value={topic}
                disabled={isSubmitting}
                onChange={(event) => setTopic(event.target.value)}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Voice</label>
              <select
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                value={voiceId}
                disabled={isSubmitting}
                onChange={(event) => setVoiceId(event.target.value)}
              >
                {voiceOptions.map((voice) => (
                  <option key={voice.id} value={voice.id}>
                    {voice.label}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">HeyGen API key</label>
              <Input
                type="password"
                placeholder="Check .env or enter manually..."
                value={apiKey}
                disabled={isSubmitting}
                onChange={(event) => setApiKey(event.target.value)}
              />
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Generating..." : "Generate video"}
            </Button>
            <span className="text-xs text-muted-foreground">{statusText}</span>
          </div>
        </form>
        <div className="aspect-video w-full overflow-hidden rounded-md bg-black">
          {videoUrl ? (
            <video
              src={videoUrl}
              controls
              className="h-full w-full"
              preload="metadata"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-sm text-zinc-500">
              Video preview will appear here.
            </div>
          )}
        </div>
      </Card>
      <Card className="p-4">
        <div className="text-sm font-semibold mb-2">HeyGen response log</div>
        <pre className="max-h-64 overflow-auto rounded-md bg-muted/40 p-3 text-xs text-muted-foreground">
          {responseJson || "[]"}
        </pre>
      </Card>
    </div>
  );
}
