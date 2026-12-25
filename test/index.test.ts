import { describe, expect, it, vi } from "vitest";

import worker from "../src/index";

const lists: Record<string, string[]> = {
  "board@example.com": ["a@example.com", "b@example.com"],
};
const env = {
  FORWARD_LISTS: { get: async (key: string) => lists[key] ?? null },
} as unknown as Env;

async function deliver(to: string) {
  const forward = vi.fn();
  const setReject = vi.fn();
  const message = { to, from: "sender@example.com", forward, setReject };
  await worker.email(
    message as Partial<ForwardableEmailMessage> as ForwardableEmailMessage,
    env,
    {} as ExecutionContext,
  );
  return { forward, setReject };
}

describe("email forwarding", () => {
  it("forwards to everyone on the list, ignoring case", async () => {
    const { forward, setReject } = await deliver("Board@Example.com");
    expect(forward.mock.calls).toEqual([["a@example.com"], ["b@example.com"]]);
    expect(setReject).not.toHaveBeenCalled();
  });

  it("rejects an address with no list", async () => {
    const { forward, setReject } = await deliver("nobody@example.com");
    expect(forward).not.toHaveBeenCalled();
    expect(setReject).toHaveBeenCalledWith("Unknown destination address");
  });
});
