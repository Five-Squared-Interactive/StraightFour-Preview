/* SPDX-License-Identifier: GPL-3.0-or-later */
/* Starts a Blender run with a cap on the cores it is told of. Written by Five Squared Interactive; it runs in one worker with the Blender runtime beside it and is offered under that runtime's licence (see LICENSE in this folder). */
const asked = Number(new URL(self.location.href).searchParams.get("cores"));
const cores = asked >= 1 ? Math.min(Math.floor(asked), self.navigator.hardwareConcurrency || 1) : 0;
if (cores) {
  Object.defineProperty(self.navigator, "hardwareConcurrency", { get: () => cores, configurable: true });
  // Each thread worker has a navigator of its own: it starts from the script that caps that one too.
  const RealWorker = self.Worker;
  const threadScript = (glue) => {
    const url = new URL("capped-thread.js", self.location.href);
    url.search = "";
    url.searchParams.set("cores", String(cores));
    url.searchParams.set("glue", glue);
    return url.href;
  };
  self.Worker = function (url, options) {
    return new RealWorker(typeof url === "string" ? threadScript(url) : url, options);
  };
  self.Worker.prototype = RealWorker.prototype;
}
importScripts(new URL("run-worker.js", self.location.href).href);
