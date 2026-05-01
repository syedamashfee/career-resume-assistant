function collectErrorStrings(error: unknown, seen = new Set<unknown>()): string[] {
  if (error == null || seen.has(error)) {
    return [];
  }

  if (typeof error === "string") {
    return [error];
  }

  if (typeof error !== "object") {
    return [];
  }

  seen.add(error);

  const values: string[] = [];

  if ("message" in error && typeof error.message === "string") {
    values.push(error.message);
  }

  if ("responseBody" in error && typeof error.responseBody === "string") {
    values.push(error.responseBody);
  }

  if ("name" in error && typeof error.name === "string") {
    values.push(error.name);
  }

  if ("lastError" in error) {
    values.push(...collectErrorStrings(error.lastError, seen));
  }

  if ("error" in error) {
    values.push(...collectErrorStrings(error.error, seen));
  }

  if ("data" in error) {
    values.push(...collectErrorStrings(error.data, seen));
  }

  if ("errors" in error && Array.isArray(error.errors)) {
    for (const item of error.errors) {
      values.push(...collectErrorStrings(item, seen));
    }
  }

  return values;
}

function extractErrorMessage(error: unknown) {
  if (typeof error === "string") {
    return error;
  }

  if (error instanceof Error) {
    return error.message;
  }

  if (
    typeof error === "object" &&
    error !== null &&
    "message" in error &&
    typeof error.message === "string"
  ) {
    return error.message;
  }

  const nestedMessages = collectErrorStrings(error).join(" ");

  return nestedMessages || "An unexpected error occurred while contacting the AI provider.";
}

export function getAssistantErrorMessage(error: unknown) {
  const message = extractErrorMessage(error);
  const lowered = message.toLowerCase();

  if (lowered.includes("quota") || lowered.includes("billing")) {
    return "Your OpenAI API key does not currently have available quota or billing access. Add billing or use a funded key, then retry.";
  }

  if (
    lowered.includes("incorrect api key") ||
    lowered.includes("invalid api key") ||
    lowered.includes("authentication")
  ) {
    return "The OpenAI API key is invalid. Update OPENAI_API_KEY in .env.local and restart the dev server.";
  }

  if (lowered.includes("rate limit")) {
    return "OpenAI rate limits were hit. Wait a moment and retry.";
  }

  return message;
}
