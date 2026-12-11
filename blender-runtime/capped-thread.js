/* SPDX-License-Identifier: GPL-3.0-or-later */
/* Starts one of Blender's thread workers with the same cap. Written by Five Squared Interactive; it runs in one worker with the Blender runtime beside it and is offered under that runtime's licence (see LICENSE in this folder). */
const at = new URL(self.location.href);
const folder = new URL(".", at).href;
const glue = new URL(String(at.searchParams.get("glue")), at).href;
// Only the runtime's own glue, from the folder this script is served in.
if (!glue.startsWith(folder)) throw new Error("capped-thread: the glue is not in this folder");
const asked = Number(at.searchParams.get("cores"));
const cores = asked >= 1 ? Math.min(Math.floor(asked), self.navigator.hardwareConcurrency || 1) : 0;
if (cores) Object.defineProperty(self.navigator, "hardwareConcurrency", { get: () => cores, configurable: true });
importScripts(glue);
