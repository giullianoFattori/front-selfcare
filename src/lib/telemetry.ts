type TelemetryPayload = Record<string, unknown | undefined>;

export const trackEvent = (event: string, payload: TelemetryPayload = {}): void => {
  // Placeholder for future analytics integration.
  // eslint-disable-next-line no-console
  console.info(`[telemetry] ${event}`, payload);
};
