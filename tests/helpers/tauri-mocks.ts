/**
 * Tauri IPC mock helpers for Playwright tests.
 *
 * In the test environment (VITE_PLAYWRIGHT=true), Tauri APIs are not available.
 * Use these helpers to inject mock handlers into the page before testing
 * components that call Tauri commands.
 */

import type { Page } from "@playwright/test";

/**
 * Injects a mock for `@tauri-apps/api/core` invoke() into the page.
 * The handler map keys are command names, values are the mock return values.
 */
export async function mockTauriInvoke(
  page: Page,
  handlers: Record<string, unknown>,
) {
  await page.addInitScript((h) => {
    (window as Record<string, unknown>).__TAURI_INVOKE_MOCK__ = h;
    (window as Record<string, unknown>).__TAURI_INTERNALS__ = {
      invoke: (cmd: string, args?: unknown) => {
        const mock = (
          (window as Record<string, unknown>).__TAURI_INVOKE_MOCK__ as Record<
            string,
            unknown
          >
        )[cmd];
        if (typeof mock === "function") {
          return Promise.resolve(
            (mock as (args?: unknown) => unknown)(args),
          );
        }
        if (mock !== undefined) {
          return Promise.resolve(mock);
        }
        return Promise.reject(
          new Error(`No mock for Tauri command: ${cmd}`),
        );
      },
      metadata: { currentWindow: { label: "main" }, currentWebview: { label: "main" } },
    };
  }, handlers);
}
