"use server";

import { refresh } from "next/cache";
import * as accounts from "./server/accounts";
import * as admin from "./server/admin";
import * as connections from "./server/connections";
import * as documents from "./server/documents";
import { run } from "./server/errors";
import * as matches from "./server/matches";
import * as photos from "./server/photos";
import { endSession } from "./server/session";
import * as tests from "./server/tests";
import type { TestName } from "./types";

/*
 * Everything the pages can change. These are open to anyone who can send a
 * request, so each function they call checks the login and the role itself.
 * refresh() reloads the current page with the new data.
 */

/* ---------- Accounts ---------- */

export async function registerParent(form: FormData) {
  return run(async () => {
    await accounts.registerParent(form);
    return { next: "/matrimony/register/parent/payment" };
  });
}

export async function registerIndividual(form: FormData) {
  return run(async () => {
    await accounts.registerIndividual(form);
    return { next: "/matrimony/register/individual/payment" };
  });
}

export async function logIn(area: "member" | "admin", form: FormData) {
  return run(async () => ({ next: await accounts.logIn(form, area) }));
}

export async function logOut() {
  return run(endSession);
}

export async function pay(plan: string, method: string, renew: boolean) {
  return run(async () => {
    await accounts.pay(plan, method, renew);
    refresh();
  });
}

export async function saveDetails(form: FormData) {
  return run(async () => {
    const saved = await accounts.saveDetails(form);
    refresh();
    return saved;
  });
}

/* ---------- Invitations ---------- */

export async function renewInvite() {
  return run(async () => {
    await accounts.renewInvite();
    refresh();
  });
}

export async function acceptChildInvite(code: string, form: FormData) {
  return run(async () => {
    await accounts.acceptChildInvite(code, form);
    return { next: "/matrimony/tests" };
  });
}

export async function inviteParent(form: FormData) {
  return run(async () => {
    await accounts.inviteParent(form);
    refresh();
  });
}

export async function removeParent(id: number) {
  return run(async () => {
    await accounts.removeParent(id);
    refresh();
  });
}

export async function acceptParentInvite(code: string, form: FormData) {
  return run(async () => {
    await accounts.acceptParentInvite(code, form);
    return { next: "/matrimony/parent" };
  });
}

/* ---------- Tests ---------- */

export async function saveAnswer(test: TestName, questionId: number, optionId: number) {
  return run(() => tests.saveAnswer(test, questionId, optionId));
}

export async function saveDealbreakers(optionIds: number[]) {
  return run(() => tests.saveDealbreakers(optionIds));
}

export async function finishTest(test: TestName, answers: Record<number, number>, dealbreakers: number[]) {
  return run(async () => {
    await tests.finishTest(test, answers, dealbreakers);
    refresh();
    return { next: test === "personality" ? "/matrimony/tests/personality/result" : "/matrimony/tests/complete" };
  });
}

/* ---------- Matches, requests and chat ---------- */

export async function setShortlisted(id: string, on: boolean) {
  return run(async () => {
    await matches.setShortlisted(id, on);
    refresh();
  });
}

export async function sendRequest(id: string, note: string) {
  return run(async () => {
    await connections.sendRequest(id, note);
    refresh();
  });
}

export async function withdrawRequest(id: string) {
  return run(async () => {
    await connections.withdrawRequest(id);
    refresh();
  });
}

export async function answerRequest(id: string, accept: boolean) {
  return run(async () => {
    await connections.answerRequest(id, accept);
    refresh();
  });
}

export async function endConnection(id: string) {
  return run(async () => {
    await connections.endConnection(id);
    refresh();
  });
}

export async function sendMessage(id: string, text: string) {
  return run(async () => ({ message: await connections.sendMessage(id, text) }));
}

/* ---------- Photos and documents ---------- */

export async function setMainPhoto(id: number) {
  return run(async () => {
    await photos.setMainPhoto(id);
    refresh();
  });
}

export async function removePhoto(id: number) {
  return run(async () => {
    await photos.removePhoto(id);
    refresh();
  });
}

export async function submitForReview() {
  return run(async () => {
    await documents.submitForReview();
    refresh();
  });
}

/* ---------- Admin ---------- */

export async function reviewPerson(id: string, decision: "verified" | "changes" | "pending", note: string) {
  return run(async () => {
    await admin.reviewPerson(id, decision, note);
    refresh();
  });
}
