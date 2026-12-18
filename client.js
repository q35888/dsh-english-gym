/* Generated from src/client/ — do not edit directly. Run `npm run build:client`. */
window.__ModuleLoader__.load({
  id: 'dsh-english-gym-z',
  factory(require) {
    var module = { exports: {} };
    var exports = module.exports;
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/client/index.js
var index_exports = {};
__export(index_exports, {
  apply: () => apply,
  inject: () => inject
});
module.exports = __toCommonJS(index_exports);

// src/client/shell/EnglishGymPill.jsx
var import_react6 = __toESM(require("react"), 1);

// src/client/core/style.js
var import_react = require("react");

// src/client/styles/tokens.css
var tokens_default = '/* Hallmark · component: english-gym panel · genre: editorial · theme: in-place (dsh tokens) · states: 8 · contrast: pass · v3.0.0\n * critique: the drill is a study desk — crisp sans for Chinese & UI, Charter/Georgia for English reading, tactile micro-motion throughout.\n * waive: none\n */\n.eg-root, .eg-panel {\n  --eg-font: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif;\n  --eg-en: "Charter", "Iowan Old Style", "Georgia", "Times New Roman", "PingFang SC", serif;\n  --eg-ipa: "Lucida Sans Unicode", "Segoe UI", "PingFang SC", -apple-system, BlinkMacSystemFont, sans-serif;\n  --eg-serif: var(--eg-en);\n  --eg-ink: var(--dsw-alias-label-primary, #1f2328);\n  --eg-ink-2: var(--dsw-alias-label-secondary, #5a6069);\n  --eg-bg: var(--dsw-alias-bg-layer-1, #ffffff);\n  --eg-bg-2: var(--dsw-alias-bg-layer-2, rgba(23, 26, 31, .045));\n  --eg-bg-3: color-mix(in srgb, var(--eg-ink) 8%, transparent);\n  --eg-seg-bg: color-mix(in srgb, var(--eg-ink) 6.5%, var(--eg-bg));\n  --eg-seg-thumb-border: color-mix(in srgb, var(--eg-ink) 12%, transparent);\n  --eg-seg-thumb-shadow: 0 1px 3px rgba(17, 22, 31, .12), 0 1px 1px rgba(17, 22, 31, .05);\n  --eg-line: var(--dsw-alias-border-l1, rgba(23, 26, 31, .12));\n  --eg-line-2: var(--dsw-alias-border-l2, rgba(23, 26, 31, .24));\n  --eg-accent: var(--dsw-alias-brand-primary, #2f6fed);\n  --eg-accent-ink: var(--eg-accent);\n  --eg-on-accent: var(--dsw-alias-label-on-brand, var(--dsw-alias-label-inverse, var(--dsw-alias-bg-layer-1, #ffffff)));\n  --eg-ok: var(--dsw-alias-state-success-primary, #1a7f37);\n  --eg-bad: var(--dsw-alias-state-error-primary, #cf222e);\n  --eg-warn: var(--dsw-alias-state-warn-primary, #bf8700);\n  --eg-warn-strong: var(--eg-warn);\n  --eg-hl-bg: color-mix(in srgb, #f5c518 28%, transparent);\n  --eg-hl-bg-active: color-mix(in srgb, #f5c518 46%, transparent);\n  --eg-hl-line: color-mix(in srgb, var(--eg-warn) 58%, transparent);\n  --eg-r: 16px;\n  --eg-r-sm: 10px;\n  --eg-shadow: 0 20px 56px rgba(17, 22, 31, .22), 0 2px 8px rgba(17, 22, 31, .08);\n  --eg-dur: .16s;\n  --eg-ease: cubic-bezier(.22, 1, .36, 1);\n  --eg-spring: cubic-bezier(.34, 1.45, .64, 1);\n  --eg-fs-xs: 12px; --eg-fs-sm: 13px; --eg-fs-md: 15px; --eg-fs-lg: 19px; --eg-fs-xl: 32px;\n  --eg-confetti-1: var(--eg-accent); --eg-confetti-2: var(--eg-bad); --eg-confetti-3: var(--eg-ok);\n  --eg-confetti-4: var(--eg-warn); --eg-confetti-5: #c9407e; --eg-confetti-6: #1b7c83;\n  -webkit-font-smoothing: antialiased;\n  -moz-osx-font-smoothing: grayscale;\n}\n.eg-root { font: var(--eg-fs-sm)/1.5 var(--eg-font); color: var(--eg-ink); }\n/* place the composer-strip pill at the far right of the dock row (after the context meter) */\n.eg-root.eg-entry { order: 999; flex: 0 0 auto; }\n.eg-root *, .eg-panel * { box-sizing: border-box; }\n\n';

// src/client/styles/shell.css
var shell_default = '/* ===== pill (composer strip) ===== */\n.eg-pill {\n  display: inline-flex; align-items: center; gap: 0; height: 26px; padding: 2px;\n  background: var(--eg-bg); border: 1px solid var(--eg-line); border-radius: 999px;\n  box-shadow: 0 1px 2px rgba(17, 22, 31, .04);\n  color: var(--eg-ink-2); font-family: var(--eg-font); font-size: var(--eg-fs-sm); text-align: left; white-space: nowrap;\n  transition: background var(--eg-dur) ease, border-color var(--eg-dur) ease, box-shadow var(--eg-dur) ease, transform .12s ease;\n}\n.eg-pill:has(.eg-pill-item) { padding-right: 4px; }\n.eg-pill:hover {\n  background: var(--eg-bg);\n  border-color: var(--eg-line-2);\n  box-shadow: 0 1px 3px rgba(17, 22, 31, .07);\n}\n.eg-pill[data-expanded="true"] {\n  background: var(--eg-bg);\n  border-color: var(--eg-line-2);\n  box-shadow: 0 1px 4px rgba(17, 22, 31, .09);\n}\n.eg-pill:active { transform: scale(.985); }\n.eg-pill:has(.eg-pill-main:focus-visible) { outline: 2px solid var(--eg-accent); outline-offset: 2px; }\n.eg-pill-main {\n  appearance: none; -webkit-appearance: none;\n  display: inline-flex; align-items: center; gap: 0;\n  border: 0; background: transparent; padding: 0; margin: 0;\n  color: inherit; font: inherit; cursor: pointer;\n}\n.eg-pill-main:focus-visible { outline: none; }\n.eg-mono {\n  width: 20px; height: 20px; border-radius: 999px; flex: 0 0 auto;\n  background: var(--eg-accent); color: var(--eg-on-accent);\n  display: flex; align-items: center; justify-content: center;\n  font: 700 10px/1 var(--eg-font); letter-spacing: .02em;\n}\n.eg-pill-item {\n  appearance: none; -webkit-appearance: none; border: 0; background: transparent;\n  position: relative; display: inline-flex; align-items: center; gap: 4px;\n  height: 20px; padding: 0 6px; border-radius: 999px;\n  font-family: inherit; font-size: 11.5px; line-height: 1; font-variant-numeric: tabular-nums;\n  cursor: pointer;\n  transition: background var(--eg-dur) ease, color var(--eg-dur) ease;\n}\n.eg-pill-item:focus-visible { outline: 2px solid var(--eg-accent); outline-offset: 1px; }\n.eg-mono + .eg-pill-item,\n.eg-pill-main + .eg-pill-item { margin-left: 2px; }\n.eg-pill-main:has(.eg-pill-item) + .eg-pill-item,\n.eg-pill-item + .eg-pill-item { margin-left: 5px; }\n.eg-pill-main:has(.eg-pill-item) + .eg-pill-item::before,\n.eg-pill-item + .eg-pill-item::before {\n  content: ""; position: absolute; left: -3px; top: 50%;\n  width: 1px; height: 10px; transform: translateY(-50%);\n  background: var(--eg-line); pointer-events: none;\n}\n.eg-pill-item.eg-streak { color: var(--eg-ink-2); font-weight: 500; }\n.eg-pill-item.is-review { color: var(--eg-warn); font-weight: 600; }\n.eg-pill-item.is-review:hover { background: color-mix(in srgb, var(--eg-warn) 10%, transparent); }\n.eg-pill-item.is-coach { gap: 5px; font-weight: 600; }\n.eg-pill-item.is-coach.is-idle { color: var(--eg-ink-2); font-weight: 500; }\n.eg-pill-item.is-coach.is-idle:hover { background: color-mix(in srgb, var(--eg-ink) 5%, transparent); color: var(--eg-ink); }\n.eg-pill-item.is-coach.is-analyzing { color: var(--eg-accent-ink); }\n.eg-pill-item.is-coach.is-analyzing:hover { background: color-mix(in srgb, var(--eg-accent) 12%, transparent); }\n.eg-pill-item.is-coach.info {\n  color: var(--eg-accent-ink);\n  background: color-mix(in srgb, var(--eg-accent) 10%, transparent);\n}\n.eg-pill-item.is-coach.info:hover { background: color-mix(in srgb, var(--eg-accent) 16%, transparent); }\n.eg-pill-item.is-coach.ok {\n  color: var(--eg-ok);\n  background: color-mix(in srgb, var(--eg-ok) 10%, transparent);\n}\n.eg-pill-item.is-coach.ok:hover { background: color-mix(in srgb, var(--eg-ok) 16%, transparent); }\n.eg-pill-item.is-coach.warn {\n  color: var(--eg-warn);\n  background: color-mix(in srgb, var(--eg-warn) 12%, transparent);\n}\n.eg-pill-item.is-coach.warn:hover { background: color-mix(in srgb, var(--eg-warn) 18%, transparent); }\n.eg-coach-dot {\n  display: inline-block; width: 6px; height: 6px; border-radius: 50%; flex: 0 0 auto;\n  background: currentColor;\n}\n.eg-pill-item.is-coach.is-analyzing .eg-coach-dot,\n.eg-coach-listen-pill .eg-coach-dot,\n.eg-pill-item.is-weekly.is-generating .eg-weekly-pill-dot {\n  animation: eg-coach-pulse 1.3s ease-in-out infinite;\n}\n.eg-pill-item.is-weekly {\n  gap: 5px; font-weight: 600;\n  color: var(--eg-accent-ink);\n  background: color-mix(in srgb, var(--eg-accent) 11%, transparent);\n}\n.eg-pill-item.is-weekly:hover {\n  background: color-mix(in srgb, var(--eg-accent) 17%, transparent);\n}\n.eg-weekly-pill-dot {\n  display: inline-block; width: 6px; height: 6px; border-radius: 50%; flex: 0 0 auto;\n  background: currentColor;\n}\n@keyframes eg-coach-pulse {\n  0%, 100% { opacity: 1; transform: scale(1); }\n  50% { opacity: .4; transform: scale(.78); }\n}\n\n/* ===== panel ===== */\n.eg-panel {\n  position: fixed; z-index: 2147483000; pointer-events: auto;\n  -webkit-app-region: no-drag; app-region: no-drag;\n  display: flex; flex-direction: column;\n  background: var(--eg-bg); border: 1px solid var(--eg-line); border-radius: var(--eg-r);\n  box-shadow: var(--eg-shadow); overflow: hidden;\n  font: var(--eg-fs-sm)/1.5 var(--eg-font); color: var(--eg-ink);\n  transform-origin: bottom center; animation: eg-pop .2s var(--eg-ease) both;\n  transition: box-shadow .18s ease, border-color .18s ease;\n}\n.eg-panel.is-dragging {\n  cursor: grabbing;\n  border-color: var(--eg-line-2);\n  box-shadow: 0 28px 68px rgba(17, 22, 31, .28), 0 4px 12px rgba(17, 22, 31, .12);\n}\n.eg-panel.is-dragging .eg-head,\n.eg-panel.is-dragging .eg-grip { cursor: grabbing; }\n.eg-panel.is-resizing {\n  border-color: color-mix(in srgb, var(--eg-accent) 42%, var(--eg-line-2));\n}\n.eg-panel.is-closing {\n  animation: eg-pop-out .14s cubic-bezier(.4, 0, 1, 1) forwards;\n  pointer-events: none;\n}\n@keyframes eg-pop { from { opacity: 0; transform: scale(.95) translateY(8px); } to { opacity: 1; transform: none; } }\n@keyframes eg-pop-out { from { opacity: 1; transform: none; } to { opacity: 0; transform: scale(.96) translateY(6px); } }\n.eg-head {\n  display: flex; align-items: stretch; gap: 5px; padding: 0 8px 0 10px; min-height: 44px;\n  border-bottom: 1px solid var(--eg-line); flex: 0 0 auto; cursor: move; user-select: none; touch-action: none;\n  background: var(--eg-bg); position: relative;\n}\n.eg-grip { align-self: center; color: var(--eg-ink-2); opacity: .7; font-size: var(--eg-fs-xs); letter-spacing: -2px; cursor: grab; width: 10px; flex: 0 0 auto; transition: opacity var(--eg-dur) ease; }\n.eg-head:hover .eg-grip { opacity: 1; }\n.eg-tabs {\n  position: relative; display: flex; flex-wrap: nowrap; align-items: center; align-self: stretch;\n  gap: 2px; margin-left: 0; padding: 8px 0; min-width: 0; flex: 0 1 auto; overflow-x: auto; scrollbar-width: none;\n}\n.eg-tabs::-webkit-scrollbar { display: none; }\n.eg-tabs.has-fade-right {\n  -webkit-mask-image: linear-gradient(to right, #000 calc(100% - 18px), transparent 100%);\n  mask-image: linear-gradient(to right, #000 calc(100% - 18px), transparent 100%);\n}\n.eg-tabs.has-fade-left {\n  -webkit-mask-image: linear-gradient(to right, transparent 0, #000 18px, #000 100%);\n  mask-image: linear-gradient(to right, transparent 0, #000 18px, #000 100%);\n}\n.eg-tabs.has-fade-left.has-fade-right {\n  -webkit-mask-image: linear-gradient(to right, transparent 0, #000 18px, #000 calc(100% - 18px), transparent 100%);\n  mask-image: linear-gradient(to right, transparent 0, #000 18px, #000 calc(100% - 18px), transparent 100%);\n}\n.eg-tab {\n  position: relative; display: inline-flex; align-items: center; gap: 4px;\n  padding: 5px 7px; border: none; background: transparent; cursor: pointer; white-space: nowrap;\n  color: var(--eg-ink-2); font: 600 var(--eg-fs-xs)/1.2 var(--eg-font); border-radius: 7px;\n  transition: color var(--eg-dur) ease, background var(--eg-dur) ease;\n}\n.eg-tab:hover { color: var(--eg-ink); background: var(--eg-bg-2); }\n.eg-tab:focus-visible { outline: 2px solid var(--eg-accent); outline-offset: 1px; }\n.eg-tab.active { color: var(--eg-ink); }\n.eg-tab-badge {\n  display: inline-flex; align-items: center; justify-content: center;\n  min-width: 15px; height: 15px; padding: 0 4px; border-radius: 999px;\n  background: color-mix(in srgb, var(--eg-warn) 18%, transparent);\n  color: var(--eg-warn); font: 700 10px/1 var(--eg-font); font-variant-numeric: tabular-nums;\n}\n.eg-tab-dot {\n  width: 5px; height: 5px; border-radius: 50%; flex: 0 0 auto;\n  background: var(--eg-accent);\n}\n.eg-tab-dot.is-pulse { animation: eg-coach-pulse 1.3s ease-in-out infinite; }\n.eg-tabs:not(.has-slider) .eg-tab.active::after {\n  content: ""; position: absolute; left: 5px; right: 5px; bottom: -8px; height: 2px; border-radius: 2px; background: var(--eg-accent);\n}\n.eg-tab-indicator {\n  position: absolute; left: 0; bottom: 0; height: 2px; border-radius: 2px;\n  background: var(--eg-accent); pointer-events: none;\n  transition: transform .24s var(--eg-ease), width .24s var(--eg-ease), opacity .16s ease;\n  will-change: transform, width;\n}\n.eg-head-right { align-self: center; margin-left: auto; display: flex; align-items: center; gap: 6px; }\n.eg-close { appearance: none; -webkit-appearance: none;\n  border: none; background: transparent; color: var(--eg-ink-2); cursor: pointer;\n  width: 26px; height: 26px; border-radius: 7px; font-size: 14px; line-height: 1; display: flex; align-items: center; justify-content: center;\n  transition: background var(--eg-dur) ease, color var(--eg-dur) ease, transform .14s ease;\n}\n.eg-close:hover { background: var(--eg-bg-2); color: var(--eg-ink); }\n.eg-close:active { transform: scale(.9); }\n.eg-close:focus-visible { outline: 2px solid var(--eg-accent); outline-offset: 1px; }\n.eg-body { padding: 20px 22px 0; overflow-y: auto; flex: 1 1 auto; display: flex; flex-direction: column; }\n.eg-body:has(> .eg-view > .eg-word),\n.eg-body:has(.eg-fb.is-phrase) {\n  overflow-y: hidden;\n}\n.eg-body > * { width: 100%; max-width: 640px; margin-left: auto; margin-right: auto; }\n\n/* ===== shared motion primitives ===== */\n.eg-view {\n  width: 100%; max-width: 640px; margin-left: auto; margin-right: auto;\n  display: flex; flex-direction: column; flex: 1 0 auto; padding-bottom: 24px;\n}\n.eg-view > * {\n  animation: eg-view-in .18s var(--eg-ease) both;\n}\n.eg-view[data-dir="next"] > * {\n  animation: eg-view-next .2s var(--eg-ease) both;\n}\n.eg-view[data-dir="prev"] > * {\n  animation: eg-view-prev .2s var(--eg-ease) both;\n}\n.eg-view:has(> .eg-word),\n.eg-view:has(.eg-fb.is-phrase) {\n  flex: 1 1 0; min-height: 0;\n}\n.eg-stage-in { animation: eg-stage-in .22s var(--eg-ease) both; }\n@keyframes eg-view-in { from { opacity: 0; transform: translateY(4px); } to { opacity: 1; transform: none; } }\n@keyframes eg-view-next { from { opacity: 0; transform: translateX(10px); } to { opacity: 1; transform: none; } }\n@keyframes eg-view-prev { from { opacity: 0; transform: translateX(-10px); } to { opacity: 1; transform: none; } }\n@keyframes eg-stage-in { from { opacity: 0; transform: translateY(7px); } to { opacity: 1; transform: none; } }\n.eg-collapse {\n  display: grid; grid-template-rows: 0fr; opacity: 0;\n  transition: grid-template-rows .24s var(--eg-ease), opacity .2s ease;\n}\n.eg-collapse.open { grid-template-rows: 1fr; opacity: 1; }\n.eg-collapse-inner { overflow: hidden; min-height: 0; }\n.eg-seg-indicator {\n  position: absolute; top: 2px; bottom: 2px; left: 0; z-index: 0;\n  border-radius: 999px; background: var(--eg-bg);\n  border: 1px solid var(--eg-seg-thumb-border);\n  box-shadow: var(--eg-seg-thumb-shadow); pointer-events: none;\n  transition: transform .24s var(--eg-ease), width .24s var(--eg-ease), opacity .16s ease;\n  will-change: transform, width;\n}\n.eg-scroll-fade.has-fade-bottom {\n  -webkit-mask-image: linear-gradient(to bottom, #000 calc(100% - 22px), transparent 100%);\n  mask-image: linear-gradient(to bottom, #000 calc(100% - 22px), transparent 100%);\n}\n.eg-scroll-fade.has-fade-top {\n  -webkit-mask-image: linear-gradient(to bottom, transparent 0, #000 16px, #000 100%);\n  mask-image: linear-gradient(to bottom, transparent 0, #000 16px, #000 100%);\n}\n.eg-scroll-fade.has-fade-top.has-fade-bottom {\n  -webkit-mask-image: linear-gradient(to bottom, transparent 0, #000 16px, #000 calc(100% - 22px), transparent 100%);\n  mask-image: linear-gradient(to bottom, transparent 0, #000 16px, #000 calc(100% - 22px), transparent 100%);\n}\n\n/* ===== misc ===== */\n.eg-loading { display: flex; align-items: center; gap: 9px; color: var(--eg-ink-2); padding: 10px 0; font-size: var(--eg-fs-sm); }\n.eg-loading.is-stage {\n  flex: 1 1 auto; width: 100%; min-height: 180px;\n  flex-direction: column; justify-content: center; gap: 14px;\n  padding: 0 0 14px; text-align: center;\n  font-size: 14px; font-weight: 500; color: var(--eg-ink-2);\n}\n.eg-spin { display: inline-block; width: 15px; height: 15px; border: 2px solid var(--eg-line-2); border-top-color: var(--eg-accent); border-radius: 50%; animation: eg-spin .7s linear infinite; }\n.eg-loading.is-stage .eg-spin { width: 28px; height: 28px; border-width: 2.5px; }\n@keyframes eg-spin { to { transform: rotate(360deg); } }\n.eg-resize { position: absolute; right: 0; bottom: 0; width: 18px; height: 18px; cursor: nwse-resize; touch-action: none; }\n.eg-resize::after { content: ""; position: absolute; right: 4px; bottom: 4px; width: 9px; height: 9px; border-right: 2px solid var(--eg-line-2); border-bottom: 2px solid var(--eg-line-2); border-bottom-right-radius: 3px; opacity: .7; transition: opacity var(--eg-dur) ease, border-color var(--eg-dur) ease; }\n.eg-resize:hover::after,\n.eg-panel.is-resizing .eg-resize::after { opacity: 1; border-color: var(--eg-accent); }\n\n';

// src/client/styles/phrase.css
var phrase_default = `/* ===== drill ===== */
@property --eg-rule-color {
  syntax: '<color>';
  inherits: true;
  initial-value: rgba(23, 26, 31, .24);
}
.eg-cap { color: var(--eg-ink-2); font-size: var(--eg-fs-xs); font-weight: 600; letter-spacing: .02em; }
.eg-zh {
  margin-top: 14px; font-family: var(--eg-font); font-size: 18px; line-height: 1.6; font-weight: 650;
  letter-spacing: -.005em; color: var(--eg-ink); overflow-wrap: break-word;
}
.eg-zh.is-pending { color: var(--eg-ink-2); font-weight: 500; }
.eg-hintbtn { appearance: none; -webkit-appearance: none;
  margin-top: 14px; display: inline-flex; align-items: center; gap: 6px; min-height: 30px; padding: 5px 11px;
  border: 1px solid var(--eg-line); background: var(--eg-bg); border-radius: 999px;
  color: var(--eg-ink-2); font: 600 var(--eg-fs-xs)/1 var(--eg-font); cursor: pointer;
  transition: border-color var(--eg-dur) ease, color var(--eg-dur) ease, background var(--eg-dur) ease;
}
.eg-hintbtn:hover { border-color: var(--eg-line-2); background: var(--eg-bg-2); color: var(--eg-ink); }
.eg-hintbtn:focus-visible { outline: 2px solid var(--eg-accent); outline-offset: 1px; }
.eg-hintbtn .caret { display: inline-block; transition: transform .22s var(--eg-ease); }
.eg-hintbtn[aria-expanded="true"] .caret { transform: rotate(90deg); }
.eg-hint-collapse { width: 100%; }
.eg-hintbox {
  max-width: 520px; margin: 10px auto 0; padding: 2px 8px;
  color: var(--eg-ink-2); font-family: var(--eg-en); font-size: var(--eg-fs-sm); line-height: 1.6;
  text-align: center; overflow-wrap: break-word;
}
.eg-inputwrap { position: relative; margin-top: 22px; }
.eg-input {
  --eg-line-h: 40px;
  --eg-rule-color: var(--eg-line-2);
  display: block;
  width: 100%;
  height: var(--eg-line-h);
  min-height: var(--eg-line-h);
  resize: none;
  overflow: hidden;
  padding: 0 4px;
  border: none;
  border-radius: 0;
  background-color: transparent;
  background-image: repeating-linear-gradient(
    to bottom,
    transparent 0,
    transparent calc(var(--eg-line-h) - 1.5px),
    var(--eg-rule-color) calc(var(--eg-line-h) - 1.5px),
    var(--eg-rule-color) var(--eg-line-h)
  );
  background-size: 100% var(--eg-line-h);
  background-position: 0 0;
  background-attachment: local;
  color: var(--eg-ink);
  font: 400 16px/var(--eg-line-h) var(--eg-font);
  outline: none;
  transition: color var(--eg-dur) ease, --eg-rule-color .18s var(--eg-ease), height .14s var(--eg-ease);
}
.eg-input::placeholder { color: var(--eg-ink-2); opacity: .68; }
.eg-input:hover { --eg-rule-color: var(--eg-ink-2); }
.eg-input:focus { --eg-rule-color: var(--eg-accent); background-color: transparent; box-shadow: none; }
.eg-input.error { --eg-rule-color: var(--eg-bad); box-shadow: none; }
.eg-foot { display: flex; align-items: center; gap: 10px; margin-top: 16px; }
.eg-foot .eg-kbd { margin-left: auto; }
.eg-err { color: var(--eg-bad); font-size: var(--eg-fs-xs); margin-top: 8px; }
.eg-kbd { color: var(--eg-ink-2); font-size: var(--eg-fs-xs); white-space: nowrap; }
.eg-kbd kbd {
  font: 600 11.5px/1 var(--eg-font); padding: 2px 5px; border: 1px solid var(--eg-line); border-bottom-width: 2px;
  border-radius: 4px; background: var(--eg-bg); color: var(--eg-ink-2);
}
.eg-actions { display: flex; gap: 8px; margin-top: 16px; }
.eg-btn {
  display: inline-flex; align-items: center; justify-content: center; gap: 6px;
  min-height: 36px; min-width: 76px; padding: 0 15px; border-radius: var(--eg-r-sm); cursor: pointer;
  appearance: none; -webkit-appearance: none;
  font: 600 var(--eg-fs-sm)/1 var(--eg-font);
  transition: background var(--eg-dur) ease, filter var(--eg-dur) ease, border-color var(--eg-dur) ease, transform .26s var(--eg-spring);
  border: 1px solid var(--eg-line-2); background: var(--eg-bg); color: var(--eg-ink);
}
.eg-btn:hover { background: var(--eg-bg-2); }
.eg-btn:focus-visible { outline: 2px solid var(--eg-accent); outline-offset: 2px; }
.eg-btn:active { transform: scale(.94); transition-duration: .06s; }
.eg-btn.is-bouncing { animation: eg-btn-bounce .34s var(--eg-spring); }
@keyframes eg-btn-bounce {
  0% { transform: scale(.93); }
  55% { transform: scale(1.04); }
  100% { transform: scale(1); }
}
.eg-btn.primary { border-color: transparent; background: var(--eg-accent); color: var(--eg-on-accent); }
.eg-btn.primary:hover { filter: brightness(1.08); }
.eg-btn:disabled { opacity: .48; cursor: not-allowed; pointer-events: none; }
.eg-btn.primary:disabled {
  opacity: 1;
  background: var(--eg-bg-2);
  color: var(--eg-ink-2);
  border-color: var(--eg-line);
}
.eg-btn.primary.is-loading:disabled {
  opacity: .88;
  background: var(--eg-accent);
  color: transparent;
  border-color: transparent;
}
.eg-btn:not(.primary):disabled { background: var(--eg-bg-2); color: var(--eg-ink-2); border-color: var(--eg-line); }
.eg-btn.primary.is-loading { color: transparent; position: relative; }
.eg-btn.primary.is-loading::after {
  content: ""; position: absolute; width: 15px; height: 15px; border-radius: 50%;
  border: 2px solid color-mix(in srgb, var(--eg-on-accent) 40%, transparent);
  border-top-color: var(--eg-on-accent);
  animation: eg-spin .7s linear infinite;
}
.eg-btn.ghost { border-color: transparent; background: transparent; color: var(--eg-ink-2); padding: 0 10px; }
.eg-btn.ghost:hover { background: var(--eg-bg-2); color: var(--eg-ink); }

/* ===== confetti ===== */
.eg-confetti { position: absolute; inset: 0; z-index: 6; pointer-events: none; overflow: hidden; border-radius: inherit; }
.eg-confetti-piece {
  position: absolute; display: block; border-radius: 1.5px; opacity: 0;
  transform: translate(-50%, -50%) rotate(var(--r0, 0deg));
  animation: eg-confetti-fly var(--dur, 900ms) cubic-bezier(.15, .7, .3, 1) var(--delay, 0ms) forwards;
  will-change: transform, opacity;
}
@keyframes eg-confetti-fly {
  0%   { opacity: 1; transform: translate(-50%, -50%) rotate(var(--r0, 0deg)) scale(.65); }
  18%  { opacity: 1; }
  100% { opacity: 0; transform: translate(calc(-50% + var(--dx, 0px)), calc(-50% + var(--dy, 0px))) rotate(calc(var(--r0, 0deg) + var(--rot, 360deg))) scale(1); }
}

/* ===== feedback ===== */
.eg-fb {
  --eg-tone: var(--eg-line-2);
  margin-top: 8px; padding: 18px 20px; border: 1px solid var(--eg-line);
  border-top: 3px solid var(--eg-line); border-radius: 12px; background: var(--eg-bg);
  text-align: left; animation: eg-stage-in .24s var(--eg-ease) both;
}
.eg-fb.ok { --eg-tone: var(--eg-ok); border-top-color: var(--eg-ok); }
.eg-fb.warn { --eg-tone: var(--eg-warn); border-top-color: var(--eg-warn); }
.eg-fb.bad { --eg-tone: var(--eg-bad); border-top-color: var(--eg-bad); }
.eg-fb-top { display: flex; align-items: baseline; gap: 10px; }
.eg-score { font: 700 var(--eg-fs-xl)/1 var(--eg-font); font-variant-numeric: tabular-nums; letter-spacing: -.02em; color: var(--eg-tone); }
.eg-score small { font-size: var(--eg-fs-xs); font-weight: 700; opacity: .9; color: inherit; margin-left: 2px; }
.eg-fb-status { font-weight: 700; font-size: 16px; color: var(--eg-tone); line-height: 1.25; }
.eg-fb-ref {
  margin-top: 14px; padding: 12px 14px; border-radius: 10px; background: var(--eg-bg-2);
  font-family: var(--eg-en); font-size: 17px; line-height: 1.65; color: var(--eg-ink); overflow-wrap: break-word;
  animation: eg-view-in .24s var(--eg-ease) .05s both;
}
.eg-fb-ref .lbl { display: block; font: 600 11.5px/1 var(--eg-font); color: var(--eg-ink-2); letter-spacing: .02em; margin-bottom: 6px; }
.eg-fb-tip {
  margin-top: 12px; padding-top: 12px; border-top: 1px solid var(--eg-line);
  color: var(--eg-ink-2); font-size: var(--eg-fs-sm); line-height: 1.65;
  display: flex; gap: 8px; align-items: flex-start;
  animation: eg-view-in .24s var(--eg-ease) .1s both;
}
.eg-fb-tip .b {
  padding: 2px 7px; border-radius: 6px; background: var(--eg-bg-2); border: 1px solid var(--eg-line);
  color: var(--eg-ink); font-size: 11px; font-weight: 650; line-height: 1.3;
  white-space: nowrap; flex: 0 0 auto; margin-top: 2px;
}
.eg-fb-actions { margin-top: 16px; display: flex; gap: 10px; animation: eg-view-in .24s var(--eg-ease) .14s both; }

/* phrase feedback: frameless editorial canvas matching word practice & daily report */
.eg-fb.is-phrase {
  container-type: inline-size;
  display: flex; flex-direction: column;
  flex: 1 1 0; height: auto; min-height: 0; max-height: 100%;
  margin-top: 0; padding: 0; border: none; border-radius: 0;
  background: transparent; box-shadow: none; overflow: hidden;
}
.eg-fb-hero {
  flex: 0 0 auto;
  display: flex; align-items: center; gap: 14px; padding: 2px 0 14px;
  background: transparent;
  border-bottom: 1px solid var(--eg-line);
}
.eg-ring {
  position: relative; width: 46px; height: 46px; flex: 0 0 auto;
  display: flex; align-items: center; justify-content: center;
}
.eg-ring svg { width: 46px; height: 46px; display: block; }
.eg-ring-track { fill: transparent; stroke: color-mix(in srgb, var(--eg-tone) 15%, var(--eg-line)); stroke-width: 3.5; }
.eg-ring-arc {
  fill: none; stroke: var(--eg-tone); stroke-width: 3.5; stroke-linecap: round;
  transform: rotate(-90deg); transform-origin: 50% 50%;
  transition: stroke-dashoffset .55s var(--eg-ease);
}
.eg-ring-val {
  position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center;
  color: var(--eg-tone); font-variant-numeric: tabular-nums; pointer-events: none;
}
.eg-ring-val strong { font: 750 15px/1 var(--eg-font); letter-spacing: -.03em; }
.eg-ring-val small { font: 650 9px/1 var(--eg-font); opacity: .78; margin-top: 2px; }
.eg-fb-verdict { min-width: 0; flex: 1 1 auto; }
.eg-fb-headline { display: flex; align-items: center; flex-wrap: wrap; gap: 7px; }
.eg-fb-pill {
  display: inline-flex; align-items: center; gap: 3px;
  padding: 2px 8px; border-radius: 999px;
  background: var(--eg-bg-2); border: none;
  color: var(--eg-ink-2); font: 600 11px/1.35 var(--eg-font); font-variant-numeric: tabular-nums;
}
.eg-fb-pill.tone {
  background: color-mix(in srgb, var(--eg-tone) 12%, transparent);
  color: var(--eg-tone);
}
.eg-fb-pill.up {
  background: color-mix(in srgb, var(--eg-ok) 12%, transparent);
  color: var(--eg-ok);
}
.eg-fb-sub { margin-top: 3px; color: var(--eg-ink-2); font-size: var(--eg-fs-xs); line-height: 1.45; }
.eg-fb-body {
  flex: 1 1 auto; min-height: 0; overflow-y: auto; overscroll-behavior: contain;
  padding: 16px 0 18px; display: flex; flex-direction: column; gap: 15px;
  scrollbar-width: none; -ms-overflow-style: none;
}
.eg-fb-body::-webkit-scrollbar { display: none; width: 0; height: 0; }
.eg-fb-body > * { flex: 0 0 auto; }
.eg-fb-prompt {
  display: flex; align-items: baseline; gap: 9px;
  padding-bottom: 0; border-bottom: none;
}
.eg-fb-tag {
  flex: 0 0 auto; padding: 2px 7px; border-radius: 5px;
  background: var(--eg-bg-2); border: none;
  color: var(--eg-ink-2); font: 650 11px/1.35 var(--eg-font); letter-spacing: .02em;
}
.eg-fb-zh { font-size: 15.5px; font-weight: 650; color: var(--eg-ink); line-height: 1.55; overflow-wrap: break-word; min-width: 0; }
.eg-fb-boxhead { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-bottom: 5px; flex-wrap: wrap; }
.eg-fb-boxhead-left { display: flex; align-items: center; gap: 7px; flex-wrap: wrap; min-width: 0; }
.eg-fb.is-phrase .lbl {
  display: inline-flex; align-items: center; gap: 5px; margin-bottom: 0;
  font: 650 11.5px/1.2 var(--eg-font); color: var(--eg-ink-2); letter-spacing: .02em;
}
.eg-fb-mine {
  padding: 9px 14px; border: none;
  border-left: 2.5px solid color-mix(in srgb, var(--eg-tone) 75%, transparent);
  border-radius: 0 9px 9px 0;
  background: color-mix(in srgb, var(--eg-tone) 4.5%, transparent);
  animation: eg-view-in .22s var(--eg-ease) .03s both;
}
.eg-fb-mine .lbl { color: var(--eg-tone); }
.eg-fb-mine-text { font-family: var(--eg-en); font-size: 14.5px; line-height: 1.55; color: var(--eg-ink); overflow-wrap: break-word; }
.eg-fb-mine-text.empty { font-family: var(--eg-font); font-size: var(--eg-fs-sm); color: var(--eg-ink-2); font-style: italic; }
.eg-fb.is-phrase .eg-fb-ref {
  margin-top: 0; padding: 12px 15px; border: none; border-radius: 10px;
  background: var(--eg-bg-2);
  font-family: var(--eg-font); font-size: var(--eg-fs-sm); line-height: 1.5;
  animation: eg-view-in .24s var(--eg-ease) .06s both;
}
.eg-fb-ref-text { font-family: var(--eg-en); font-size: 17px; line-height: 1.62; color: var(--eg-ink); overflow-wrap: break-word; }
.eg-fb-banktag {
  display: inline-flex; align-items: center; padding: 1px 7px; border-radius: 999px;
  background: color-mix(in srgb, var(--eg-accent) 10%, var(--eg-bg));
  border: none;
  color: var(--eg-ink-2); font: 600 10.5px/1.4 var(--eg-font);
}
.eg-copybtn {
  appearance: none; -webkit-appearance: none;
  display: inline-flex; align-items: center; gap: 4px;
  height: 22px; padding: 0 9px; border-radius: 999px;
  border: none; background: color-mix(in srgb, var(--eg-ink) 6%, transparent); color: var(--eg-ink-2);
  font: 600 11px/1 var(--eg-font); cursor: pointer;
  transition: color var(--eg-dur) ease, background var(--eg-dur) ease;
}
.eg-copybtn:hover { background: color-mix(in srgb, var(--eg-ink) 11%, transparent); color: var(--eg-ink); }
.eg-copybtn.copied { background: color-mix(in srgb, var(--eg-ok) 12%, transparent); color: var(--eg-ok); }
.eg-copybtn:focus-visible { outline: 2px solid var(--eg-accent); outline-offset: 1px; }
.eg-fb-corr {
  padding: 9px 14px; border: none;
  border-left: 2.5px solid var(--eg-accent);
  border-radius: 0 9px 9px 0;
  background: color-mix(in srgb, var(--eg-accent) 4.5%, transparent);
  animation: eg-view-in .24s var(--eg-ease) .08s both;
}
.eg-fb-corr-text { font-family: var(--eg-en); font-size: 15px; line-height: 1.55; color: var(--eg-ink); overflow-wrap: break-word; }
.eg-fb-analysis {
  flex: 0 0 auto;
  border: 1px solid var(--eg-line); border-radius: 10px;
  background: var(--eg-bg);
  animation: eg-view-in .24s var(--eg-ease) .09s both;
  overflow: hidden;
}
.eg-fb-analysis-toggle {
  appearance: none; -webkit-appearance: none;
  width: 100%; display: flex; align-items: center; justify-content: space-between; gap: 10px;
  padding: 9px 12px; border: none; background: transparent;
  color: var(--eg-ink); font: 650 var(--eg-fs-xs)/1.3 var(--eg-font); cursor: pointer;
  text-align: left;
  transition: background var(--eg-dur) ease, color var(--eg-dur) ease;
}
.eg-fb-analysis-toggle:hover:not(:disabled) { background: var(--eg-bg-2); }
.eg-fb-analysis-toggle:disabled { cursor: wait; opacity: .78; }
.eg-fb-analysis-toggle:focus-visible { outline: 2px solid var(--eg-accent); outline-offset: -2px; }
.eg-fb-analysis-left { display: inline-flex; align-items: center; gap: 6px; min-width: 0; }
.eg-fb-analysis-toggle .caret {
  display: inline-block; color: var(--eg-ink-2);
  transition: transform .2s var(--eg-ease), color var(--eg-dur) ease;
}
.eg-fb-analysis.is-open .eg-fb-analysis-toggle { border-bottom: 1px solid var(--eg-line); background: var(--eg-bg-2); }
.eg-fb-analysis.is-open .eg-fb-analysis-toggle .caret { transform: rotate(90deg); color: var(--eg-accent-ink); }
.eg-fb-analysis-toggle .meta {
  flex: 0 0 auto; color: var(--eg-ink-2); font-weight: 600; font-size: 11px; white-space: nowrap;
}
.eg-fb-analysis-body {
  padding: 11px 12px; display: flex; flex-direction: column; gap: 10px;
}
.eg-analysis-sub {
  margin-bottom: 6px;
  font: 650 11px/1.2 var(--eg-font); color: var(--eg-ink-2); letter-spacing: .02em;
}
.eg-order-sec { display: flex; flex-direction: column; }
.eg-order-list {
  margin: 0; padding: 0; list-style: none;
  display: flex; flex-direction: column; gap: 6px;
}
.eg-order-step {
  display: flex; align-items: flex-start; gap: 8px;
  padding: 7px 9px; border-radius: 8px;
  background: var(--eg-bg-2);
}
.eg-order-num {
  flex: 0 0 auto; width: 18px; height: 18px; margin-top: 2px; border-radius: 50%;
  display: inline-flex; align-items: center; justify-content: center;
  background: color-mix(in srgb, var(--eg-accent) 14%, var(--eg-bg));
  color: var(--eg-accent-ink); font: 700 10.5px/1 var(--eg-font); font-variant-numeric: tabular-nums;
}
.eg-order-main { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; gap: 2px; }
.eg-order-top { display: flex; align-items: baseline; flex-wrap: wrap; gap: 6px; }
.eg-order-role {
  flex: 0 0 auto; padding: 1px 6px; border-radius: 4px;
  background: var(--eg-bg); border: 1px solid var(--eg-line);
  color: var(--eg-ink-2); font: 600 10.5px/1.35 var(--eg-font);
}
.eg-order-en {
  font-family: var(--eg-en); font-size: 14px; font-weight: 700; line-height: 1.45;
  color: var(--eg-ink); overflow-wrap: anywhere;
}
.eg-order-zh { font-size: var(--eg-fs-xs); line-height: 1.45; color: var(--eg-ink-2); overflow-wrap: anywhere; }
.eg-analysis-note {
  display: flex; align-items: flex-start; gap: 8px;
  font-size: var(--eg-fs-xs); line-height: 1.62; color: var(--eg-ink);
}
.eg-analysis-note .b {
  flex: 0 0 auto; margin-top: 2px; padding: 1px 6px; border-radius: 5px;
  background: color-mix(in srgb, var(--eg-accent) 10%, var(--eg-bg-2));
  color: var(--eg-accent-ink); font: 650 10.5px/1.35 var(--eg-font); white-space: nowrap;
}
.eg-analysis-note .txt { flex: 1 1 auto; min-width: 0; overflow-wrap: anywhere; }
.eg-analysis-pts {
  margin: 0; padding: 8px 0 0; border-top: 1px solid var(--eg-line); list-style: none;
  display: flex; flex-direction: column; gap: 5px;
  font-size: var(--eg-fs-xs); line-height: 1.55;
}
.eg-analysis-pt { overflow-wrap: anywhere; }
.eg-analysis-pt .focus { font-family: var(--eg-en); font-weight: 700; color: var(--eg-ink); margin-right: 6px; }
.eg-analysis-pt .note { color: var(--eg-ink-2); }
.eg-analysis-loading {
  display: flex; align-items: center; gap: 7px;
  color: var(--eg-ink-2); font-size: var(--eg-fs-xs); line-height: 1.5;
}
.eg-analysis-loading .eg-spin { width: 12px; height: 12px; border-width: 1.5px; }
.eg-analysis-err {
  display: flex; align-items: center; justify-content: space-between; gap: 8px;
  color: var(--eg-bad); font-size: var(--eg-fs-xs); line-height: 1.5;
}
.eg-fb-analysis-retry {
  appearance: none; -webkit-appearance: none;
  flex: 0 0 auto; height: 22px; padding: 0 9px; border-radius: 999px;
  border: 1px solid var(--eg-line); background: var(--eg-bg); color: var(--eg-ink);
  font: 600 11px/1 var(--eg-font); cursor: pointer;
  transition: background var(--eg-dur) ease, border-color var(--eg-dur) ease;
}
.eg-fb-analysis-retry:hover { background: var(--eg-bg-2); border-color: var(--eg-line-2); }
.eg-fb-analysis-retry:focus-visible { outline: 2px solid var(--eg-accent); outline-offset: 1px; }
.eg-fb.is-phrase .eg-fb-tip {
  margin-top: 0; padding: 2px 0 0; border: none; border-radius: 0;
  background: transparent;
  color: var(--eg-ink-2); font-size: var(--eg-fs-sm); line-height: 1.68;
  display: flex; gap: 9px; align-items: flex-start;
  animation: eg-view-in .24s var(--eg-ease) .1s both;
}
.eg-fb.is-phrase .eg-fb-tip .b {
  background: color-mix(in srgb, var(--eg-tone) 10%, transparent);
  border: none;
  color: var(--eg-tone); margin-top: 2px;
}
.eg-fb-hl { display: flex; flex-direction: column; gap: 7px; animation: eg-view-in .24s var(--eg-ease) .12s both; }
.eg-fb-hl-lbl { font: 650 11.5px/1.2 var(--eg-font); color: var(--eg-ink-2); letter-spacing: .02em; }
.eg-fb-hl-list { display: flex; flex-wrap: wrap; gap: 6px; }
.eg-hl-chip {
  display: inline-flex; align-items: baseline; gap: 6px; padding: 4px 10px; border-radius: 8px;
  background: var(--eg-bg-2); border: none;
  font-size: var(--eg-fs-xs); line-height: 1.4; max-width: 100%;
}
.eg-hl-chip .en { font-family: var(--eg-en); font-weight: 700; font-size: 13px; color: var(--eg-ink); }
.eg-hl-chip .zh { color: var(--eg-ink-2); }
.eg-fb.is-phrase .eg-fb-actions {
  flex: 0 0 auto;
  margin-top: 6px; padding: 10px 0 0;
  border-top: 1px solid var(--eg-line); background: transparent;
  display: flex; align-items: center; justify-content: center; gap: 8px; flex-wrap: wrap;
}
.eg-fb.is-phrase .eg-fb-actions .eg-btn { padding: 0 14px; }
.eg-fb.is-phrase .eg-fb-actions .eg-kbd { margin-left: 4px; }
@container (max-width: 340px) {
  .eg-fb-hero { padding: 0 0 11px; gap: 10px; }
  .eg-fb-body { padding: 12px 0 14px; gap: 12px; }
  .eg-fb-analysis-toggle { padding: 8px 10px; }
  .eg-fb-analysis-body { padding: 9px 10px; gap: 8px; }
  .eg-order-step { padding: 6px 8px; gap: 7px; }
  .eg-fb.is-phrase .eg-fb-actions { padding: 9px 0 0; }
  .eg-fb.is-phrase .eg-fb-actions .eg-kbd { display: none; }
}
.eg-cap-row { display: inline-flex; align-items: center; justify-content: center; gap: 7px; flex-wrap: wrap; }
.eg-attempt-pill, .eg-source-pill {
  display: inline-flex; align-items: center; gap: 5px; padding: 2px 8px; border-radius: 999px;
  background: color-mix(in srgb, var(--eg-accent) 10%, var(--eg-bg));
  border: 1px solid color-mix(in srgb, var(--eg-accent) 22%, transparent);
  color: var(--eg-ink-2); font: 600 11px/1.3 var(--eg-font); font-variant-numeric: tabular-nums;
}
.eg-source-pill { color: var(--eg-ink); }
.eg-source-pill::before {
  content: ""; width: 6px; height: 6px; border-radius: 50%; flex: 0 0 auto;
  background: var(--eg-accent);
}
.eg-stream-pill {
  display: inline-flex; align-items: center; gap: 5px; padding: 2px 8px; border-radius: 999px;
  background: color-mix(in srgb, var(--eg-accent) 10%, var(--eg-bg));
  border: 1px solid color-mix(in srgb, var(--eg-accent) 22%, transparent);
  color: var(--eg-accent); font: 600 11px/1.3 var(--eg-font); font-variant-numeric: tabular-nums;
}
.eg-stream-pill::before {
  content: ""; width: 6px; height: 6px; border-radius: 50%; flex: 0 0 auto;
  background: var(--eg-accent);
  animation: eg-stream-pulse 1.1s ease-in-out infinite;
}
@keyframes eg-stream-pulse {
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: .35; transform: scale(.75); }
}
.eg-stream-caret {
  display: inline-block; width: 2px; height: 1.05em; margin-left: 3px;
  vertical-align: -0.14em; border-radius: 1px; background: var(--eg-accent);
  animation: eg-caret-blink .85s steps(1, end) infinite;
}
@keyframes eg-caret-blink {
  0%, 49% { opacity: 1; }
  50%, 100% { opacity: .15; }
}

/* phrase drill: centred prompt, left-aligned reading feedback */
.eg-drill { flex: 1 0 auto; width: 100%; max-width: 640px; display: flex; flex-direction: column; align-items: center; justify-content: flex-start; text-align: center; padding-top: 0; }
.eg-view:has(.eg-fb.is-phrase) .eg-drill { flex: 1 1 0; height: 100%; min-height: 0; }
.eg-drill > div { width: 100%; }
.eg-drill-stage { width: 100%; margin: auto 0; padding: 12px 0 22px; }
.eg-drill .eg-zh { max-width: 540px; margin-left: auto; margin-right: auto; text-wrap: balance; }
.eg-drill .eg-cap { justify-content: center; }
.eg-drill .eg-foot { justify-content: center; width: 100%; margin-top: 22px; }
.eg-drill .eg-foot .eg-kbd { margin-left: 0; }
.eg-drill .eg-inputwrap { width: 100%; max-width: 520px; margin: 22px auto 0; }
.eg-drill .eg-input { text-align: left; }
.eg-drill .eg-err { text-align: center; }

/* ===== phrase mode bar & instant chunk quiz ===== */
.eg-phrase-bar {
  flex: 0 0 auto;
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 5px;
  padding: 2px 2px 10px;
  margin: 0 0 6px;
  border-bottom: 1px solid var(--eg-line);
}
.eg-phrase-modes {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 3px;
  padding: 2px;
  border-radius: 999px;
  background: var(--eg-seg-bg);
  border: 1px solid var(--eg-line);
}
.eg-phrase-indicator {
  position: absolute;
  top: 2px;
  bottom: 2px;
  left: 0;
  z-index: 0;
  border-radius: 999px;
  background: var(--eg-bg);
  border: 1px solid var(--eg-seg-thumb-border);
  box-shadow: var(--eg-seg-thumb-shadow);
  pointer-events: none;
  transition: transform .24s var(--eg-ease), width .24s var(--eg-ease), opacity .16s ease;
  will-change: transform, width;
}
.eg-phrase-mode {
  position: relative;
  z-index: 1;
  appearance: none;
  -webkit-appearance: none;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 24px;
  padding: 0 11px;
  border: none;
  border-radius: 999px;
  background: transparent;
  color: var(--eg-ink-2);
  font: 500 11.5px/1 var(--eg-font);
  cursor: pointer;
  white-space: nowrap;
  transition: background var(--eg-dur) ease, color var(--eg-dur) ease;
}
.eg-phrase-mode:hover:not(.active):not(:disabled) { color: var(--eg-ink); }
.eg-phrase-mode.active { color: var(--eg-ink); font-weight: 650; }
.eg-phrase-modes:not(.has-slider) .eg-phrase-mode.active {
  background: var(--eg-bg);
  border: 1px solid var(--eg-seg-thumb-border);
  box-shadow: var(--eg-seg-thumb-shadow);
}
.eg-phrase-mode:disabled { opacity: .6; cursor: not-allowed; }
.eg-phrase-mode:focus-visible { outline: 2px solid var(--eg-accent); outline-offset: 1px; }
.eg-phrase-hint {
  min-height: 16px;
  font: 400 11px/1.4 var(--eg-font);
  color: var(--eg-ink-2);
  text-align: center;
}

.eg-chunk {
  container-type: inline-size;
  width: 100%;
  flex: 1 0 auto;
  display: flex;
  flex-direction: column;
  align-items: center;
}
.eg-chunk-controls {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  flex-wrap: wrap;
  padding: 2px 0 8px;
}
.eg-chunk-cats {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  flex-wrap: wrap;
}
.eg-chunk-cat {
  appearance: none;
  -webkit-appearance: none;
  border: 1px solid transparent;
  background: transparent;
  color: var(--eg-ink-2);
  font: 500 11px/1.2 var(--eg-font);
  padding: 4px 8px;
  border-radius: 999px;
  cursor: pointer;
  transition: background var(--eg-dur) ease, color var(--eg-dur) ease, border-color var(--eg-dur) ease;
}
.eg-chunk-cat:hover:not(.active):not(:disabled) {
  background: var(--eg-bg-2);
  color: var(--eg-ink);
}
.eg-chunk-cat.active {
  background: color-mix(in srgb, var(--eg-accent) 10%, var(--eg-bg));
  border-color: color-mix(in srgb, var(--eg-accent) 26%, transparent);
  color: var(--eg-accent-ink);
  font-weight: 650;
}
.eg-chunk-cat:disabled { opacity: .55; cursor: not-allowed; }

.eg-chunk-stage {
  width: 100%;
  margin: auto 0;
  padding: 10px 0 18px;
  display: flex;
  flex-direction: column;
  align-items: center;
  animation: eg-view-in .18s var(--eg-ease) both;
}
.eg-chunk-pill {
  display: inline-flex;
  align-items: center;
  padding: 2px 8px;
  border-radius: 999px;
  background: var(--eg-bg-2);
  border: 1px solid var(--eg-line);
  color: var(--eg-ink-2);
  font: 600 11px/1.3 var(--eg-font);
}
.eg-chunk-pill.is-review {
  background: color-mix(in srgb, var(--eg-accent) 10%, var(--eg-bg));
  border-color: color-mix(in srgb, var(--eg-accent) 24%, transparent);
  color: var(--eg-accent-ink);
}
.eg-chunk-subcap {
  color: var(--eg-ink-2);
  font: 500 11.5px/1.3 var(--eg-font);
}

.eg-chunk-sentence {
  max-width: 540px;
  margin: 14px auto 0;
  font-family: var(--eg-en);
  font-size: 18px;
  line-height: 1.65;
  font-weight: 600;
  color: var(--eg-ink);
  text-align: center;
  text-wrap: balance;
  overflow-wrap: break-word;
}
.eg-chunk-blank {
  display: inline-block;
  min-width: 78px;
  padding: 0 7px 1px;
  margin: 0 2px;
  border-bottom: 2px solid var(--eg-accent);
  border-radius: 4px 4px 0 0;
  background: color-mix(in srgb, var(--eg-accent) 8%, transparent);
  color: var(--eg-accent-ink);
  font-weight: 700;
  transition: background var(--eg-dur) ease, border-color var(--eg-dur) ease, color var(--eg-dur) ease;
}
.eg-chunk-blank.is-empty {
  color: transparent;
  user-select: none;
}
.eg-chunk-blank.is-ok {
  border-bottom-color: var(--eg-ok);
  background: color-mix(in srgb, var(--eg-ok) 12%, transparent);
  color: var(--eg-ok);
}
.eg-chunk-blank.is-bad {
  border-bottom-color: var(--eg-bad);
  background: color-mix(in srgb, var(--eg-bad) 10%, transparent);
  color: var(--eg-bad);
}

.eg-chunk-zh-line {
  max-width: 520px;
  margin: 8px auto 0;
  font-size: 13.5px;
  line-height: 1.55;
  color: var(--eg-ink-2);
  text-align: center;
}

.eg-chunk-opts {
  width: 100%;
  max-width: 520px;
  margin: 18px auto 0;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
}
@container (max-width: 340px) {
  .eg-chunk-opts { grid-template-columns: minmax(0, 1fr); }
}
.eg-chunk-opt {
  appearance: none;
  -webkit-appearance: none;
  display: flex;
  align-items: center;
  gap: 8px;
  min-height: 40px;
  padding: 7px 11px;
  border: 1px solid var(--eg-line);
  border-radius: 10px;
  background: var(--eg-bg);
  color: var(--eg-ink);
  font-family: var(--eg-en);
  font-size: 14px;
  font-weight: 600;
  text-align: left;
  cursor: pointer;
  transition: border-color var(--eg-dur) ease, background var(--eg-dur) ease, color var(--eg-dur) ease, transform .14s var(--eg-spring), opacity var(--eg-dur) ease;
}
.eg-chunk-opt:hover:not(:disabled) {
  border-color: color-mix(in srgb, var(--eg-accent) 42%, var(--eg-line));
  background: color-mix(in srgb, var(--eg-accent) 5%, var(--eg-bg-2));
}
.eg-chunk-opt:active:not(:disabled) { transform: scale(.97); }
.eg-chunk-opt:focus-visible { outline: 2px solid var(--eg-accent); outline-offset: 1px; }
.eg-chunk-opt kbd {
  flex: 0 0 auto;
  width: 19px;
  height: 19px;
  border-radius: 5px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: var(--eg-bg-2);
  border: 1px solid var(--eg-line);
  color: var(--eg-ink-2);
  font: 650 11px/1 var(--eg-font);
}
.eg-chunk-opt .txt {
  min-width: 0;
  overflow-wrap: anywhere;
  line-height: 1.3;
}
.eg-chunk-opt.is-correct {
  border-color: var(--eg-ok);
  background: color-mix(in srgb, var(--eg-ok) 11%, var(--eg-bg));
  color: var(--eg-ok);
  opacity: 1;
}
.eg-chunk-opt.is-correct kbd {
  border-color: color-mix(in srgb, var(--eg-ok) 40%, transparent);
  background: color-mix(in srgb, var(--eg-ok) 15%, transparent);
  color: var(--eg-ok);
}
.eg-chunk-opt.is-wrong {
  border-color: var(--eg-bad);
  background: color-mix(in srgb, var(--eg-bad) 9%, var(--eg-bg));
  color: var(--eg-bad);
  opacity: 1;
}
.eg-chunk-opt.is-wrong kbd {
  border-color: color-mix(in srgb, var(--eg-bad) 40%, transparent);
  background: color-mix(in srgb, var(--eg-bad) 14%, transparent);
  color: var(--eg-bad);
}
.eg-chunk-opt.is-dim { opacity: .48; }
.eg-chunk-opt:disabled { cursor: default; }

.eg-chunk-reveal {
  width: 100%;
  max-width: 520px;
  margin: 14px auto 0;
  display: flex;
  flex-direction: column;
  gap: 12px;
  animation: eg-view-in .18s var(--eg-ease) both;
}

.eg-chunk-card {
  text-align: left;
  padding: 12px 14px;
  border-radius: 11px;
  border: 1px solid var(--eg-line);
  background: var(--eg-bg-2);
  display: flex;
  flex-direction: column;
  gap: 9px;
}
.eg-chunk-card-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 8px;
  flex-wrap: wrap;
}
.eg-chunk-card-title {
  display: flex;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 7px;
}
.eg-chunk-card-title .en {
  font-family: var(--eg-en);
  font-size: 15px;
  font-weight: 750;
  color: var(--eg-ink);
}
.eg-chunk-card-title .zh {
  font-size: 12.5px;
  color: var(--eg-ink-2);
}
.eg-chunk-schedule {
  font-size: 11px;
  font-weight: 600;
  color: var(--eg-ink-2);
  opacity: .82;
}
.eg-chunk-tip {
  display: flex;
  align-items: flex-start;
  gap: 7px;
  font-size: 12.5px;
  line-height: 1.55;
  color: var(--eg-ink);
}
.eg-chunk-tip .b,
.eg-chunk-alt-head .b {
  flex: 0 0 auto;
  margin-top: 2px;
  padding: 1px 6px;
  border-radius: 5px;
  background: color-mix(in srgb, var(--eg-accent) 11%, var(--eg-bg));
  color: var(--eg-accent-ink);
  font: 650 10.5px/1.3 var(--eg-font);
}
.eg-chunk-alt {
  padding-top: 8px;
  border-top: 1px dashed var(--eg-line);
  display: flex;
  flex-direction: column;
  gap: 3px;
}
.eg-chunk-alt-en {
  font-family: var(--eg-en);
  font-size: 13.5px;
  line-height: 1.55;
  color: var(--eg-ink);
}
.eg-chunk-alt-zh {
  font-size: 12px;
  line-height: 1.45;
  color: var(--eg-ink-2);
}

.eg-chunk-foot {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  flex-wrap: wrap;
}
.eg-chunk-master-btn.is-mastered { color: var(--eg-ok); }

.eg-chunk-done {
  padding: 24px 12px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
}
.eg-chunk-done-title { font-size: 16px; font-weight: 700; color: var(--eg-ink); }
.eg-chunk-done-sub { font-size: 13px; color: var(--eg-ink-2); }


`;

// src/client/styles/report.css
var report_default = '/* ===== report ===== */\n.eg-report { position: relative; text-align: left; width: 100%; }\n.eg-report .r-top { display: flex; align-items: flex-start; justify-content: space-between; gap: 12px; }\n.eg-rtitle {\n  font-family: var(--eg-en); font-size: 22px; line-height: 1.32; font-weight: 700;\n  letter-spacing: -.01em; margin: 0; overflow-wrap: break-word; min-width: 0; text-align: left; color: var(--eg-ink);\n}\n.eg-rmeta-row {\n  display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap;\n  margin-top: 9px;\n}\n.eg-rmeta-left {\n  display: inline-flex; align-items: center; gap: 7px; flex-wrap: wrap; min-width: 0;\n}\n.eg-rmeta {\n  display: inline-flex; align-items: center; gap: 6px;\n  padding: 3px 10px; border-radius: 999px; background: var(--eg-bg-2); border: 1px solid var(--eg-line);\n  color: var(--eg-ink-2); font-size: 11.5px; font-weight: 600; font-variant-numeric: tabular-nums;\n}\n.eg-renrich-pill {\n  display: inline-flex; align-items: center; gap: 5px;\n  padding: 3px 9px; border-radius: 999px;\n  background: color-mix(in srgb, var(--eg-accent) 9%, var(--eg-bg));\n  border: 1px solid color-mix(in srgb, var(--eg-accent) 24%, transparent);\n  color: var(--eg-accent-ink); font-size: 11.5px; font-weight: 600; line-height: 1.3;\n}\n.eg-renrich-pill .eg-spin { width: 10px; height: 10px; border-width: 1.5px; }\n.eg-rrefresh {\n  appearance: none; -webkit-appearance: none;\n  display: inline-flex; align-items: center; gap: 5px;\n  height: 26px; padding: 0 10px; border-radius: 999px;\n  border: 1px solid var(--eg-line); background: var(--eg-bg); color: var(--eg-ink-2);\n  font: 600 11.5px/1 var(--eg-font); cursor: pointer;\n  transition: border-color var(--eg-dur) ease, color var(--eg-dur) ease, background var(--eg-dur) ease, transform .14s ease;\n}\n.eg-rrefresh:hover:not(:disabled) { border-color: var(--eg-line-2); background: var(--eg-bg-2); color: var(--eg-ink); }\n.eg-rrefresh:active:not(:disabled) { transform: scale(.96); }\n.eg-rrefresh:disabled { opacity: .48; cursor: not-allowed; }\n.eg-rrefresh:focus-visible { outline: 2px solid var(--eg-accent); outline-offset: 2px; }\n.eg-rnotice {\n  margin: 12px 0 0; padding: 8px 12px;\n  display: flex; align-items: center; justify-content: space-between; gap: 10px;\n  border: 1px solid color-mix(in srgb, var(--eg-warn) 35%, var(--eg-line)); border-radius: 9px;\n  background: color-mix(in srgb, var(--eg-warn) 8%, var(--eg-bg-2));\n  color: var(--eg-ink-2); font-size: var(--eg-fs-xs); line-height: 1.5;\n}\n.eg-rnotice-text { flex: 1 1 auto; min-width: 0; overflow-wrap: anywhere; }\n.eg-rnotice.is-err {\n  border-color: color-mix(in srgb, var(--eg-bad) 32%, var(--eg-line));\n  background: color-mix(in srgb, var(--eg-bad) 7%, var(--eg-bg-2));\n  color: var(--eg-bad);\n}\n.eg-rsum {\n  margin: 14px 0 0; padding: 11px 14px;\n  border: 1px solid var(--eg-line); border-left: 3px solid var(--eg-accent); border-radius: 10px;\n  background: var(--eg-bg-2); color: var(--eg-ink-2);\n  font-family: var(--eg-font); font-size: var(--eg-fs-sm); line-height: 1.65; text-align: left;\n}\n.eg-rp {\n  margin: 15px 0 0; width: 100%;\n  font-family: var(--eg-en); font-size: 15.5px; line-height: 1.78; color: var(--eg-ink); text-align: left;\n}\n.eg-rword {\n  display: inline;\n  padding: 0 3px;\n  border-radius: 4px;\n  background: var(--eg-hl-bg);\n  color: inherit;\n  border-bottom: 1.5px dotted var(--eg-hl-line);\n  cursor: pointer;\n  transition: background var(--eg-dur) ease, border-color var(--eg-dur) ease;\n}\n.eg-rword:hover,\n.eg-rword.is-active {\n  background: var(--eg-hl-bg-active);\n  border-bottom-style: solid;\n  border-bottom-color: var(--eg-warn);\n}\n.eg-rword:focus-visible {\n  outline: 2px solid var(--eg-accent);\n  outline-offset: 1px;\n}\n/* ----- progressive translation: sentence → slot under the paragraph ----- */\n.eg-rsent {\n  border-radius: 4px;\n  -webkit-box-decoration-break: clone;\n  box-decoration-break: clone;\n  transition: background var(--eg-dur) ease;\n}\n.eg-rsent.can-reveal { cursor: pointer; }\n.eg-rsent.can-reveal:hover:not(:has(.eg-rword:hover)) { background: var(--eg-bg-2); }\n.eg-rsent.is-open { background: color-mix(in srgb, var(--eg-accent) 7%, transparent); }\n.eg-rsent.is-open:hover:not(:has(.eg-rword:hover)) { background: color-mix(in srgb, var(--eg-accent) 12%, transparent); }\n.eg-rsent:focus-visible { outline: 2px solid var(--eg-accent); outline-offset: 2px; }\n.eg-rslash {\n  margin: 0 1px 0 4px;\n  color: var(--eg-accent-ink);\n  font-family: var(--eg-font);\n  font-weight: 600;\n  font-size: .86em;\n  opacity: .62;\n  user-select: none;\n  pointer-events: none;\n}\n.eg-rcore {\n  font-weight: 650;\n  text-decoration: underline;\n  text-decoration-color: color-mix(in srgb, var(--eg-accent) 44%, transparent);\n  text-decoration-thickness: 1.5px;\n  text-underline-offset: 3px;\n}\n.eg-rword.is-core { font-weight: 650; }\n.eg-rsent-n {\n  margin-left: 2px;\n  font: 700 9.5px/1 var(--eg-font);\n  color: var(--eg-accent-ink);\n  font-variant-numeric: tabular-nums;\n}\n.eg-rgist-btn {\n  appearance: none; -webkit-appearance: none;\n  display: inline-flex; align-items: center;\n  height: 19px; margin-left: 7px; padding: 0 7px; vertical-align: 2px;\n  border-radius: 999px; border: 1px solid var(--eg-line); background: transparent;\n  color: var(--eg-ink-2); font: 600 10.5px/1 var(--eg-font); cursor: pointer;\n  transition: background var(--eg-dur) ease, border-color var(--eg-dur) ease, color var(--eg-dur) ease;\n}\n.eg-rgist-btn:hover { background: var(--eg-bg-2); border-color: var(--eg-line-2); color: var(--eg-ink); }\n.eg-rgist-btn[aria-expanded="true"] {\n  background: color-mix(in srgb, var(--eg-accent) 9%, var(--eg-bg));\n  border-color: color-mix(in srgb, var(--eg-accent) 32%, transparent);\n  color: var(--eg-accent-ink);\n}\n.eg-rgist-btn:focus-visible { outline: 2px solid var(--eg-accent); outline-offset: 2px; }\n.eg-rslot-collapse {\n  transition: grid-template-rows .24s var(--eg-ease), opacity .2s ease, margin-top .24s var(--eg-ease);\n}\n.eg-rslot-collapse.open { margin-top: 8px; }\n.eg-rslot {\n  margin: 0; padding: 5px 8px 5px 10px;\n  display: flex; flex-direction: column; gap: 0;\n  border: 1px solid var(--eg-line); border-radius: 10px; background: var(--eg-bg-2);\n}\n.eg-rslot-row {\n  display: flex; align-items: flex-start; gap: 8px;\n  padding: 3px 0;\n  font: 500 var(--eg-fs-sm)/1.6 var(--eg-font); color: var(--eg-ink); text-align: left;\n}\n.eg-rslot-tag {\n  flex: 0 0 auto; min-width: 20px; height: 18px; margin-top: 2px; padding: 0 5px; box-sizing: border-box;\n  display: inline-flex; align-items: center; justify-content: center;\n  border-radius: 5px; font: 700 10.5px/1 var(--eg-font); font-variant-numeric: tabular-nums;\n  background: color-mix(in srgb, var(--eg-accent) 12%, var(--eg-bg)); color: var(--eg-accent-ink);\n}\n.eg-rslot-row.is-gist .eg-rslot-tag { background: var(--eg-bg); border: 1px solid var(--eg-line); color: var(--eg-ink-2); }\n.eg-rslot-row.is-gist .eg-rslot-zh { color: var(--eg-ink-2); }\n.eg-rslot-body { flex: 1 1 auto; min-width: 0; }\n.eg-rslot-zh { flex: 1 1 auto; min-width: 0; overflow-wrap: anywhere; }\n.eg-rslot-zh.is-pending { display: inline-flex; align-items: center; gap: 7px; color: var(--eg-ink-2); }\n.eg-rslot-zh.is-pending .eg-spin { width: 12px; height: 12px; border-width: 1.5px; }\n.eg-rslot-zh .eg-rslot-btn { margin-left: 7px; vertical-align: 1px; height: 20px; }\n.eg-rslot-btn {\n  appearance: none; -webkit-appearance: none;\n  flex: 0 0 auto;\n  display: inline-flex; align-items: center; justify-content: center;\n  height: 21px; padding: 0 8px; border-radius: 999px;\n  border: 1px solid var(--eg-line); background: var(--eg-bg); color: var(--eg-ink-2);\n  font: 600 11px/1 var(--eg-font); cursor: pointer;\n  transition: background var(--eg-dur) ease, border-color var(--eg-dur) ease, color var(--eg-dur) ease;\n}\n.eg-rslot-btn:hover:not(:disabled) { border-color: var(--eg-line-2); color: var(--eg-ink); }\n.eg-rslot-btn.is-active {\n  background: color-mix(in srgb, var(--eg-accent) 9%, var(--eg-bg));\n  border-color: color-mix(in srgb, var(--eg-accent) 32%, transparent);\n  color: var(--eg-accent-ink);\n}\n.eg-rslot-btn:disabled { opacity: .55; cursor: wait; }\n.eg-rslot-btn:focus-visible { outline: 2px solid var(--eg-accent); outline-offset: 2px; }\n.eg-rexplain-collapse {\n  transition: grid-template-rows .22s var(--eg-ease), opacity .18s ease, margin-top .22s var(--eg-ease);\n}\n.eg-rexplain-collapse.open { margin-top: 7px; }\n.eg-rexplain {\n  margin-top: 0; padding: 8px 10px; border-radius: 8px;\n  border: 1px solid var(--eg-line); background: var(--eg-bg);\n  display: flex; flex-direction: column; gap: 6px;\n  font-size: var(--eg-fs-xs); line-height: 1.6;\n}\n.eg-rexplain-sec { display: flex; align-items: flex-start; gap: 7px; }\n.eg-rexplain-label {\n  flex: 0 0 auto; margin-top: 2px; padding: 1px 6px; border-radius: 4px;\n  background: var(--eg-bg-2); border: 1px solid var(--eg-line);\n  color: var(--eg-ink-2); font: 600 10.5px/1.3 var(--eg-font);\n}\n.eg-rexplain-text { flex: 1 1 auto; min-width: 0; color: var(--eg-ink); overflow-wrap: anywhere; }\n.eg-rexplain-pts { margin: 0; padding: 0; list-style: none; display: flex; flex-direction: column; gap: 4px; }\n.eg-rexplain-pt { overflow-wrap: anywhere; }\n.eg-rexplain-phrase {\n  font-family: var(--eg-en); font-weight: 700; color: var(--eg-ink); margin-right: 6px;\n}\n.eg-rexplain-note { color: var(--eg-ink-2); }\n.eg-rexplain-loading { display: flex; align-items: center; gap: 7px; color: var(--eg-ink-2); }\n.eg-rexplain-loading .eg-spin { width: 12px; height: 12px; border-width: 1.5px; }\n.eg-rexplain-err { display: flex; align-items: center; justify-content: space-between; gap: 8px; color: var(--eg-bad); }\n.eg-rslot-x {\n  appearance: none; -webkit-appearance: none;\n  flex: 0 0 auto; width: 20px; height: 20px; margin-top: 1px; padding: 0;\n  display: inline-flex; align-items: center; justify-content: center;\n  border: none; border-radius: 5px; background: transparent; color: var(--eg-ink-2);\n  font: 600 13px/1 var(--eg-font); cursor: pointer; opacity: 0;\n  transition: opacity var(--eg-dur) ease, background var(--eg-dur) ease, color var(--eg-dur) ease;\n}\n.eg-rslot-row:hover .eg-rslot-x, .eg-rslot-x:focus-visible { opacity: 1; }\n.eg-rslot-x:hover { background: var(--eg-bg-3); color: var(--eg-ink); }\n.eg-rslot-x:focus-visible { outline: 2px solid var(--eg-accent); outline-offset: 1px; }\n@media (hover: none) { .eg-rslot-x { opacity: 1; } }\n.eg-practice { margin-top: 24px; padding-top: 18px; border-top: 1px solid var(--eg-line); }\n.eg-ptitle {\n  display: flex; align-items: center; justify-content: flex-start; gap: 7px;\n  font-size: var(--eg-fs-xs); font-weight: 650; letter-spacing: .03em; color: var(--eg-ink-2);\n  margin-bottom: 10px;\n}\n.eg-q {\n  margin: 0; padding: 13px 15px; border: 1px solid var(--eg-line); border-radius: 11px;\n  background: var(--eg-bg); transition: border-color var(--eg-dur) ease;\n}\n.eg-q + .eg-q { margin-top: 10px; }\n.eg-q.reveal { border-color: var(--eg-line-2); }\n.eg-q-head { display: flex; gap: 9px; align-items: flex-start; justify-content: flex-start; text-align: left; }\n.eg-q-n {\n  flex: 0 0 auto; width: 20px; height: 20px; margin-top: 1px; border-radius: 6px;\n  background: var(--eg-bg-2); border: 1px solid var(--eg-line); color: var(--eg-ink);\n  display: inline-flex; align-items: center; justify-content: center;\n  font: 700 11px/1 var(--eg-font); font-variant-numeric: tabular-nums;\n}\n.eg-q-zh { font-size: var(--eg-fs-sm); font-weight: 500; line-height: 1.6; color: var(--eg-ink); text-align: left; }\n.eg-q-toggle {\n  appearance: none; -webkit-appearance: none;\n  margin-top: 10px; display: inline-flex; align-items: center; gap: 5px;\n  min-height: 27px; padding: 4px 10px; border-radius: 7px;\n  background: var(--eg-bg); border: 1px solid var(--eg-line); color: var(--eg-ink-2);\n  cursor: pointer; font: 600 var(--eg-fs-xs)/1 var(--eg-font);\n  transition: background var(--eg-dur) ease, color var(--eg-dur) ease, border-color var(--eg-dur) ease;\n}\n.eg-q-toggle:hover { background: var(--eg-bg-2); border-color: var(--eg-line-2); color: var(--eg-ink); }\n.eg-q-toggle:focus-visible { outline: 2px solid var(--eg-accent); outline-offset: 2px; }\n.eg-q-toggle .caret { display: inline-block; transition: transform .22s var(--eg-ease); }\n.eg-q.reveal .eg-q-toggle .caret { transform: rotate(90deg); }\n.eg-q-en {\n  margin-top: 10px; padding: 10px 13px; border-radius: 8px;\n  border: 1px solid var(--eg-line); border-left: 2.5px solid var(--eg-accent);\n  background: var(--eg-bg-2); font-family: var(--eg-en); font-size: 14.5px; line-height: 1.6;\n  color: var(--eg-ink); text-align: left;\n}\n.eg-practice-pending {\n  display: flex; align-items: center; gap: 8px; padding: 12px 14px;\n  border: 1px solid var(--eg-line); border-radius: 11px; background: var(--eg-bg-2);\n  color: var(--eg-ink-2); font-size: var(--eg-fs-xs);\n}\n.eg-practice-pending .eg-spin { width: 12px; height: 12px; border-width: 1.5px; }\n.eg-practice-err {\n  display: flex; align-items: center; justify-content: space-between; gap: 10px; padding: 11px 14px;\n  border: 1px solid var(--eg-line); border-radius: 11px; background: var(--eg-bg-2);\n  color: var(--eg-bad); font-size: var(--eg-fs-xs);\n}\n.eg-report-foot {\n  margin-top: 22px; padding-top: 16px; border-top: 1px solid var(--eg-line);\n  display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap;\n}\n.eg-report-foot-hint { color: var(--eg-ink-2); font-size: var(--eg-fs-xs); line-height: 1.4; }\n.eg-report-foot-err { display: inline-flex; align-items: center; gap: 8px; color: var(--eg-bad); font-size: var(--eg-fs-xs); line-height: 1.4; }\n.eg-report .eg-actions { justify-content: flex-start; margin-top: 18px; }\n';

// src/client/styles/word.css
var word_default = "/* ===== word training ===== */\n.eg-letters { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 24px; }\n.eg-letters.is-bad { animation: eg-shake .32s cubic-bezier(.36, .07, .19, .97) both; }\n@keyframes eg-shake {\n  0%, 100% { transform: translateX(0); }\n  20% { transform: translateX(-5px); }\n  42% { transform: translateX(5px); }\n  64% { transform: translateX(-3px); }\n  84% { transform: translateX(2px); }\n}\n.eg-letter {\n  flex: 1 1 0; min-width: 8px; max-width: 38px; width: auto; height: 48px; padding: 0; text-align: center;\n  border: none; border-bottom: 2px solid var(--eg-line-2); border-radius: 6px 6px 0 0;\n  background: transparent; color: var(--eg-ink);\n  font: 600 22px/1 var(--eg-font); text-transform: lowercase; outline: none;\n  transition: border-color var(--eg-dur) ease, background var(--eg-dur) ease, color var(--eg-dur) ease, box-shadow var(--eg-dur) ease, transform .14s var(--eg-spring);\n}\n.eg-letter:hover { border-bottom-color: var(--eg-ink-2); background: var(--eg-bg-2); }\n.eg-letter:focus { border-bottom-color: var(--eg-accent); background: var(--eg-bg-2); box-shadow: 0 3px 0 -1px color-mix(in srgb, var(--eg-accent) 26%, transparent); }\n.eg-letter.is-pop { animation: eg-letter-pop .16s var(--eg-spring); }\n@keyframes eg-letter-pop {\n  0% { transform: scale(.9); }\n  55% { transform: scale(1.1); }\n  100% { transform: scale(1); }\n}\n.eg-letter.ok { border-bottom-color: var(--eg-ok); color: var(--eg-ok); }\n.eg-letters.is-ok .eg-letter.ok {\n  animation: eg-letter-ok .34s var(--eg-spring) calc(var(--i, 0) * 34ms) both;\n}\n@keyframes eg-letter-ok {\n  0% { transform: translateY(0) scale(1); }\n  45% { transform: translateY(-5px) scale(1.08); }\n  100% { transform: translateY(0) scale(1); }\n}\n.eg-letter.bad {\n  border-bottom-color: var(--eg-bad);\n  color: var(--eg-bad);\n  background: color-mix(in srgb, var(--eg-bad) 7%, transparent);\n}\n.eg-letter.miss {\n  border-bottom-color: color-mix(in srgb, var(--eg-bad) 55%, var(--eg-line-2));\n  color: color-mix(in srgb, var(--eg-bad) 78%, var(--eg-ink-2));\n  background: color-mix(in srgb, var(--eg-bad) 4%, transparent);\n}\n.eg-letter.has-hint::placeholder {\n  color: color-mix(in srgb, var(--eg-accent) 55%, var(--eg-ink-2));\n  opacity: .68;\n  font-weight: 500;\n}\n.eg-letters.answered .eg-letter { cursor: default; }\n/* 小到容不下固定头尾时，整张题卡滚动，不让输入和答案消失。 */\n.eg-panel:has(.eg-word) { container: eg-board / size; }\n@container eg-board (max-height: 330px) {\n  .eg-body:has(> .eg-view > .eg-word) { padding: 8px 12px; }\n  .eg-view:has(> .eg-word) { padding-bottom: 0; }\n  .eg-view > .eg-word { overflow-y: auto; scrollbar-width: thin; scrollbar-gutter: stable; padding-inline-end: 6px; }\n  .eg-word .eg-word-main { min-height: 96px; }\n}\n/* 新词卡复用原来的发音、例句和构词控件，主操作固定在题卡外。 */\n.eg-study-title { display: flex; align-items: center; justify-content: center; gap: 7px; width: 100%; }\n.eg-study-title strong { min-width: 0; font: 650 clamp(22px, 8cqw, 32px)/1.25 var(--eg-en); letter-spacing: -.02em; overflow-wrap: anywhere; color: var(--eg-ink); }\n.eg-study-card .eg-phonetics-wrap { margin-top: 4px; }\n.eg-study-meaning { text-wrap: balance; margin-top: 9px; font: 600 17px/1.45 var(--eg-font); color: var(--eg-ink); overflow-wrap: anywhere; }\n.eg-study-meaning span { margin-right: 7px; font: 500 12px/1.4 var(--eg-font); color: var(--eg-ink-2); }\n.eg-study-spelling { margin-top: 4px; color: var(--eg-ink-2); font-size: 12px; }\n.eg-study-spelling b { margin-left: 3px; font: 650 14px/1 var(--eg-en); color: var(--eg-accent-ink); }\n.eg-letters .eg-letter.is-given { color: var(--eg-ink-2); opacity: 1; -webkit-text-fill-color: currentColor; background: transparent; border-color: transparent; }\n.eg-enter-icon { display: none; }\n.eg-lesson-foot kbd, .eg-word-foot .eg-enter-icon { font: 600 14px/1 var(--eg-font); margin-left: 3px; }\n.eg-word-foot .eg-btn:focus-visible { outline: 2px solid var(--eg-accent); outline-offset: 2px; }\n@container (min-width: 344px) and (max-width: 368px) {\n  .eg-word-foot .eg-enter-icon { display: inline; }\n}\n@container (max-height: 396px) {\n  .eg-word:has(.eg-study-card) .eg-srs-bar { margin-bottom: 2px; padding-bottom: 6px; }\n  .eg-word-main:has(.eg-study-card) { padding-bottom: 5px; }\n  .eg-study-card .eg-morph { margin-top: 6px; }\n  .eg-word:has(.eg-study-card .eg-respell-row) .eg-srs-meta { display: none; }\n  .eg-study-card .eg-eg.done { margin-top: 7px; }\n  .eg-study-card .eg-study-meaning { margin-top: 5px; font-size: 16px; }\n}\n@container (max-height: 175px) {\n  .eg-word .eg-word-main { min-height: min(96px, calc(100cqh - 42px)); }\n  .eg-word .eg-letters:not(.answered) .eg-letter { height: 34px; }\n}\n@container (max-width: 220px) and (max-height: 300px) {\n  .eg-word:has(.eg-lesson-foot) .eg-zh { margin-top: 2px; font-size: 17px; }\n  .eg-word:has(.eg-lesson-foot) .eg-word-pre-eg .eg-eg { margin-top: 6px; padding-block: 5px; font-size: 14px; }\n  .eg-word:has(.eg-lesson-foot) .eg-letters { margin-top: 5px; }\n  .eg-word:has(.eg-lesson-foot) .eg-letter { height: 34px; }\n}\n/* word training: centred column */\n.eg-word {\n  container-type: size;\n  width: 100%; max-width: 640px; margin-left: auto; margin-right: auto;\n  height: 100%; min-height: 0; display: flex; flex-direction: column; align-items: stretch; text-align: center;\n}\n.eg-word-main {\n  flex: 1 1 auto; display: flex; flex-direction: column; align-items: center; justify-content: flex-start; text-align: center;\n  min-height: 0; overflow-y: auto; overscroll-behavior: contain; padding: 10px 0 14px;\n  scrollbar-width: none; -ms-overflow-style: none;\n}\n.eg-word-main::-webkit-scrollbar { display: none; width: 0; height: 0; }\n.eg-word-stage { width: 100%; margin: auto 0; display: flex; flex-direction: column; align-items: center; animation: eg-view-in .18s var(--eg-ease) both; }\n.eg-word .eg-pos {\n  display: inline-flex; align-items: center; margin: 0 0 4px; padding: 3px 10px;\n  border-radius: 999px; background: var(--eg-bg-2); border: 1px solid var(--eg-line);\n  color: var(--eg-ink-2); font: 600 11.5px/1.2 var(--eg-font);\n}\n.eg-word .eg-zh {\n  max-width: 500px;\n  font-family: var(--eg-font); font-size: 23px; font-weight: 700; letter-spacing: -.01em; line-height: 1.42;\n  margin-top: 6px; color: var(--eg-ink); text-wrap: balance; overflow-wrap: break-word;\n}\n.eg-word .eg-zh.is-long { font-size: 20px; }\n.eg-word .eg-zh.is-xlong { font-size: 18px; line-height: 1.48; }\n.eg-word .eg-letters { justify-content: center; margin-top: 18px; width: 100%; }\n.eg-word .eg-foot { justify-content: center; width: 100%; margin-top: 24px; }\n.eg-word .eg-foot .eg-kbd { margin-left: 0; }\n.eg-word .eg-fb {\n  width: 100%; text-align: center; margin-top: 14px; padding: 0; border: none; border-radius: 0; background: transparent;\n}\n.eg-word .eg-fb-top { justify-content: center; align-items: center; flex-wrap: wrap; gap: 8px; }\n.eg-word .eg-fb-actions { justify-content: center; }\n.eg-word .eg-fb > .eg-fb-actions:first-child { margin-top: 0; gap: 8px; flex-wrap: wrap; justify-content: center; }\n.eg-word .eg-fb-actions .eg-btn { padding: 0 10px; }\n.eg-word-miss-wrap {\n  width: 100%;\n  pointer-events: none;\n  transition: grid-template-rows .13s var(--eg-ease) .08s, opacity .08s ease;\n}\n.eg-word-miss-wrap.open {\n  pointer-events: auto;\n  transition: grid-template-rows .14s var(--eg-ease) .1s, opacity .14s ease .16s;\n}\n.eg-word-miss { padding-top: 12px; font-size: var(--eg-fs-xs); font-weight: 550; color: var(--eg-bad); }\n.eg-word-miss.is-reveal { padding-top: 2px; margin-bottom: 4px; }\n.eg-word-reveal {\n  width: 100%;\n  pointer-events: none;\n  transition: grid-template-rows .14s var(--eg-ease) .095s, opacity .09s ease;\n}\n.eg-word-reveal .eg-collapse-inner {\n  transform: translateY(-4px);\n  transition: transform .09s ease;\n}\n.eg-word-reveal.open {\n  pointer-events: auto;\n  transition: grid-template-rows .14s var(--eg-ease), opacity .14s ease .12s;\n}\n.eg-word-reveal.open .eg-collapse-inner {\n  transform: none;\n  transition: transform .15s var(--eg-ease) .12s;\n}\n.eg-word-foot { flex: 0 0 auto; display: flex; justify-content: center; align-items: center; gap: 8px; flex-wrap: wrap; margin-top: 6px; padding-top: 10px; border-top: 1px solid var(--eg-line); }\n.eg-word-foot .eg-btn { padding: 0 12px; }\n.eg-word-foot .eg-kbd { margin-left: 2px; }\n.eg-word-pre-eg { width: 100%; }\n/* 在原始小窗里给输入格、音标和例句留空间，避免回车提示独占一行。 */\n@container (max-width: 368px) {\n  .eg-word-foot .eg-kbd { display: none; }\n}\n@container (max-width: 340px) {\n  .eg-word-foot { gap: 5px; }\n  .eg-word-foot .eg-btn { min-width: 0; padding-inline: 8px; }\n  .eg-fsrs-rate .eg-fsrs-key { display: none; }\n  .eg-fsrs-rate .eg-fsrs-btn { padding-inline: 4px; }\n}\n@container (max-height: 396px) {\n  .eg-srs-bar .eg-srs-hint { display: none; }\n  .eg-word .eg-letters { margin-top: 10px; }\n  .eg-word-main { padding-block: 6px 10px; }\n  .eg-word:has(.eg-fb.ok .eg-respell-row) .eg-srs-meta { display: none; }\n  .eg-word .eg-letters.is-ok .eg-letter { height: 36px; }\n  .eg-word .eg-fb.ok { margin-top: 7px; }\n  .eg-word .eg-fb.ok :is(.eg-fsrs-rate, .eg-phonetics-wrap, .eg-eg.done) { margin-top: 6px; }\n  .eg-word .eg-eg.done { padding-block: 7px; }\n}\n@container (max-height: 286px) {\n  .eg-srs-bar .eg-srs-meta { display: none; }\n  .eg-word .eg-srs-bar { margin-bottom: 0; padding-block: 0 4px; }\n  .eg-word .eg-word-foot { margin-top: 0; padding-top: 4px; }\n  .eg-word-foot .eg-btn { height: 30px; padding-inline: 5px; font-size: 12px; }\n}\n.eg-word .eg-fb-ref {\n  margin-top: 8px; padding: 0; background: transparent; font-family: var(--eg-en); font-size: 24px; font-weight: 600; text-align: center;\n}\n.eg-phonetics-wrap {\n  display: flex; flex-direction: column; align-items: center; gap: 4px; margin-top: 10px;\n}\n.eg-fb-ref + .eg-phonetics-wrap {\n  margin-top: 4px;\n}\n.eg-phonetics {\n  display: flex; flex-wrap: wrap; justify-content: center; align-items: center; gap: 6px 12px;\n}\n.eg-phonetic {\n  display: inline-flex; align-items: center; gap: 5px; color: var(--eg-ink-2);\n}\n.eg-phonetic-tag {\n  display: inline-flex; align-items: center; justify-content: center; padding: 1px 5px; border-radius: 4px;\n  background: var(--eg-bg-2); border: 1px solid var(--eg-line);\n  color: var(--eg-ink-2); font: 600 10.5px/1.25 var(--eg-font);\n}\n.eg-phonetic-tag.is-respell {\n  background: color-mix(in srgb, var(--eg-accent) 9%, var(--eg-bg-2));\n  border-color: color-mix(in srgb, var(--eg-accent) 24%, var(--eg-line));\n  color: var(--eg-ink);\n}\n.eg-phonetic-ipa {\n  font-family: var(--eg-ipa); font-size: 13.5px; line-height: 1.4; letter-spacing: .01em;\n  color: var(--eg-ink-2); user-select: text;\n}\n.eg-respell-word {\n  font-family: var(--eg-font); font-size: 13.5px; line-height: 1.4; letter-spacing: .015em;\n  color: var(--eg-ink-2); user-select: text;\n}\n.eg-respell-syl.is-stress {\n  color: var(--eg-ink); font-weight: 700;\n}\n.eg-respell-sep {\n  opacity: .45; margin: 0 .5px;\n}\n.eg-phonetic-tools {\n  display: inline-flex; align-items: center; gap: 4px;\n}\n.eg-phonetic-toggle,\n.eg-phonetic-help {\n  appearance: none; -webkit-appearance: none;\n  display: inline-flex; align-items: center; justify-content: center;\n  height: 20px; padding: 0 7px; border-radius: 999px;\n  background: transparent; border: 1px solid var(--eg-line);\n  color: var(--eg-ink-2); font: 500 11px/1 var(--eg-font); cursor: pointer;\n  transition: background var(--eg-dur) ease, border-color var(--eg-dur) ease, color var(--eg-dur) ease;\n}\n.eg-phonetic-help {\n  width: 20px; padding: 0; font-weight: 650;\n}\n.eg-phonetic-toggle:hover,\n.eg-phonetic-help:hover,\n.eg-phonetic-help.active {\n  background: var(--eg-bg-2); border-color: var(--eg-line-2); color: var(--eg-ink);\n}\n.eg-phonetic-toggle:focus-visible,\n.eg-phonetic-help:focus-visible {\n  outline: 2px solid var(--eg-accent); outline-offset: 1px;\n}\n.eg-respell-collapse {\n  width: 100%;\n}\n.eg-respell-guide {\n  width: 100%; max-width: 440px; margin: 6px auto 0; padding: 10px 14px;\n  border-radius: 10px; background: var(--eg-bg-2); border: 1px solid var(--eg-line);\n  text-align: left;\n}\n.eg-respell-guide-head {\n  position: relative; display: flex; align-items: center; justify-content: center;\n  padding: 0 24px 7px; margin-bottom: 8px; border-bottom: 1px solid var(--eg-line);\n  font-size: 11.5px; color: var(--eg-ink-2); text-align: center;\n}\n.eg-respell-guide-head strong { color: var(--eg-ink); font-weight: 700; }\n.eg-respell-guide-head code {\n  padding: 0 4px; border-radius: 4px; background: var(--eg-bg); border: 1px solid var(--eg-line);\n  font: 600 11px/1.3 var(--eg-font); color: var(--eg-ink);\n}\n.eg-respell-guide-close {\n  appearance: none; -webkit-appearance: none; position: absolute; right: 0; top: -1px;\n  width: 20px; height: 20px; border: none; border-radius: 5px; background: transparent;\n  color: var(--eg-ink-2); font-size: 14px; line-height: 1; cursor: pointer;\n  display: inline-flex; align-items: center; justify-content: center;\n}\n.eg-respell-guide-close:hover { background: var(--eg-bg-3); color: var(--eg-ink); }\n.eg-respell-search-wrap {\n  position: relative; margin-bottom: 8px;\n}\n.eg-respell-search {\n  width: 100%; height: 28px; padding: 0 26px 0 9px;\n  border: 1px solid var(--eg-line); border-radius: 7px;\n  background: var(--eg-bg); color: var(--eg-ink);\n  font: 400 11.5px/1 var(--eg-font); outline: none;\n  transition: border-color var(--eg-dur) ease, box-shadow var(--eg-dur) ease;\n}\n.eg-respell-search::placeholder { color: var(--eg-ink-2); opacity: .75; }\n.eg-respell-search:focus {\n  border-color: var(--eg-accent);\n  box-shadow: 0 0 0 2px color-mix(in srgb, var(--eg-accent) 16%, transparent);\n}\n.eg-respell-search-clear {\n  appearance: none; -webkit-appearance: none; position: absolute; right: 4px; top: 50%; transform: translateY(-50%);\n  width: 20px; height: 20px; border: none; border-radius: 5px; background: transparent;\n  color: var(--eg-ink-2); font-size: 13px; line-height: 1; cursor: pointer;\n  display: inline-flex; align-items: center; justify-content: center;\n}\n.eg-respell-search-clear:hover { background: var(--eg-bg-3); color: var(--eg-ink); }\n.eg-respell-guide-body {\n  max-height: 208px; overflow-y: auto; overscroll-behavior: contain; padding-right: 2px;\n}\n.eg-respell-guide-group + .eg-respell-guide-group {\n  margin-top: 9px; padding-top: 8px; border-top: 1px dashed var(--eg-line);\n}\n.eg-respell-guide-group-title {\n  margin-bottom: 6px; font: 600 11px/1.2 var(--eg-font); color: var(--eg-ink-2); text-align: center;\n}\n.eg-respell-guide-empty {\n  padding: 12px 0; font-size: 11.5px; color: var(--eg-ink-2); text-align: center;\n}\n.eg-respell-guide-grid {\n  width: fit-content; max-width: 100%; margin: 0 auto;\n  display: grid; grid-template-columns: repeat(2, minmax(0, auto)); gap: 5px 22px;\n}\n@container (max-width: 310px) {\n  .eg-respell-guide-grid { grid-template-columns: minmax(0, auto); }\n}\n.eg-respell-guide-item {\n  display: flex; align-items: baseline; gap: 6px; font-size: 11.5px; line-height: 1.45;\n}\n.eg-respell-guide-code {\n  flex: 0 0 auto; min-width: 44px; font-weight: 700; color: var(--eg-ink); font-family: var(--eg-font);\n}\n.eg-respell-guide-note {\n  min-width: 0; color: var(--eg-ink-2); overflow: hidden; text-overflow: ellipsis; white-space: nowrap;\n}\n.eg-word .eg-eg {\n  width: 100%; max-width: 480px; margin: 12px auto 0; padding: 10px 15px;\n  border: none; border-radius: 10px; background: var(--eg-bg-2); text-align: center;\n  transition: background var(--eg-dur) ease;\n}\n.eg-word .eg-eg.done { animation: eg-view-in .22s var(--eg-ease) both; }\n.eg-word .eg-word-reveal .eg-fb-ref,\n.eg-word .eg-word-reveal .eg-eg.done {\n  animation: none;\n}\n.eg-word .eg-eg-en { font: 15px/1.65 var(--eg-en); color: var(--eg-ink); overflow-wrap: anywhere; }\n.eg-word .eg-eg-zh { margin-top: 5px; font: var(--eg-fs-xs)/1.6 var(--eg-font); color: var(--eg-ink-2); }\n.eg-eg-hit {\n  padding: 1px 4px; border-radius: 4px;\n  background: color-mix(in srgb, var(--eg-accent) 13%, transparent);\n  color: var(--eg-ink); font-weight: 700;\n}\n/* ===== word bank bar ===== */\n.eg-bankbar { width: 100%; display: flex; justify-content: center; align-items: center; gap: 8px; padding: 0 0 10px; margin: 0; border-bottom: 1px solid var(--eg-line); }\n.eg-srs-bar {\n  width: 100%; display: flex; flex-direction: column; align-items: center; gap: 5px;\n  padding: 2px 2px 10px; margin: 0 0 6px; border-bottom: 1px solid var(--eg-line);\n}\n.eg-srs-hint {\n  min-height: 16px;\n  font: 400 11px/1.4 var(--eg-font); color: var(--eg-ink-2); text-align: center;\n}\n.eg-srs-meta {\n  font: 500 11px/1.3 var(--eg-font); color: var(--eg-ink-2); font-variant-numeric: tabular-nums;\n  opacity: .82; text-align: center;\n}\n.eg-srs-modes {\n  position: relative; display: inline-flex; align-items: center; gap: 3px; padding: 2px;\n  border-radius: 999px; background: var(--eg-seg-bg); border: 1px solid var(--eg-line);\n}\n.eg-srs-indicator {\n  position: absolute; top: 2px; bottom: 2px; left: 0; z-index: 0;\n  border-radius: 999px; background: var(--eg-bg);\n  border: 1px solid var(--eg-seg-thumb-border);\n  box-shadow: var(--eg-seg-thumb-shadow); pointer-events: none;\n  transition: transform .24s var(--eg-ease), width .24s var(--eg-ease), opacity .16s ease;\n  will-change: transform, width;\n}\n.eg-srs-mode {\n  position: relative; z-index: 1;\n  appearance: none; -webkit-appearance: none;\n  display: inline-flex; align-items: center; gap: 5px; height: 24px; padding: 0 10px;\n  border: none; border-radius: 999px; background: transparent; color: var(--eg-ink-2);\n  font: 500 11.5px/1 var(--eg-font); cursor: pointer; white-space: nowrap;\n  transition: background var(--eg-dur) ease, color var(--eg-dur) ease;\n}\n.eg-srs-mode:hover:not(.active):not(:disabled) { color: var(--eg-ink); }\n.eg-srs-mode.active { color: var(--eg-ink); font-weight: 650; }\n.eg-srs-modes:not(.has-slider) .eg-srs-mode.active {\n  background: var(--eg-bg);\n  border: 1px solid var(--eg-seg-thumb-border);\n  box-shadow: var(--eg-seg-thumb-shadow);\n}\n.eg-srs-mode:disabled { opacity: .6; cursor: not-allowed; }\n.eg-srs-mode:focus-visible { outline: 2px solid var(--eg-accent); outline-offset: 1px; }\n.eg-srs-due {\n  display: inline-flex; align-items: center; justify-content: center;\n  min-width: 16px; height: 16px; padding: 0 4px; border-radius: 999px;\n  background: color-mix(in srgb, var(--eg-warn) 18%, transparent);\n  color: var(--eg-warn); font: 700 10.5px/1 var(--eg-font); font-variant-numeric: tabular-nums;\n}\n.eg-word-meta {\n  display: inline-flex; align-items: center; justify-content: center; flex-wrap: wrap; gap: 6px; margin: 0 0 2px;\n  color: var(--eg-ink-2); font: 500 12px/1.3 var(--eg-font);\n}\n.eg-pos-text { color: var(--eg-ink-2); }\n.eg-meta-sep { opacity: .45; }\n.eg-srs-tag {\n  display: inline-flex; align-items: center; gap: 6px;\n  color: var(--eg-ink-2); font: 500 12px/1.3 var(--eg-font);\n}\n.eg-srs-tag.is-review {\n  color: var(--eg-warn); font-weight: 600;\n}\n.eg-srs-dots { display: inline-flex; align-items: center; gap: 2.5px; }\n.eg-srs-dot {\n  width: 4.5px; height: 4.5px; border-radius: 50%; background: var(--eg-line-2); display: inline-block;\n}\n.eg-srs-dot.on { background: currentColor; }\n.eg-srs-hard {\n  display: inline-flex; align-items: center; padding: 1px 6px; border-radius: 999px;\n  background: color-mix(in srgb, var(--eg-bad) 10%, transparent);\n  border: 1px solid color-mix(in srgb, var(--eg-bad) 26%, transparent);\n  color: var(--eg-bad); font: 600 10.5px/1.25 var(--eg-font);\n}\n.eg-srs-next {\n  display: inline-flex; align-items: center; padding: 2px 9px; border-radius: 999px;\n  background: color-mix(in srgb, var(--eg-ok) 12%, var(--eg-bg));\n  border: 1px solid color-mix(in srgb, var(--eg-ok) 26%, transparent);\n  color: var(--eg-ok); font: 600 11.5px/1.3 var(--eg-font);\n}\n.eg-srs-next.is-pulse {\n  animation: eg-srs-pulse .34s var(--eg-spring) both;\n}\n@keyframes eg-srs-pulse {\n  0% { transform: scale(1); box-shadow: 0 0 0 0 color-mix(in srgb, var(--eg-ok) 32%, transparent); }\n  50% { transform: scale(1.09); box-shadow: 0 0 0 4px color-mix(in srgb, var(--eg-ok) 14%, transparent); }\n  100% { transform: scale(1); box-shadow: 0 0 0 0 transparent; }\n}\n.eg-fsrs-rate {\n  display: inline-flex; align-items: center; justify-content: center; flex-wrap: wrap; gap: 7px;\n  margin-top: 9px; padding: 4px 8px; border-radius: 999px;\n  background: var(--eg-bg-2); border: 1px solid var(--eg-line);\n}\n.eg-fsrs-rate-lbl {\n  font: 600 11px/1 var(--eg-font); color: var(--eg-ink-2); padding-left: 2px;\n}\n.eg-fsrs-rate-btns {\n  display: inline-flex; align-items: center; flex-wrap: wrap; justify-content: center; gap: 4px;\n}\n.eg-fsrs-btn {\n  appearance: none; -webkit-appearance: none;\n  display: inline-flex; align-items: center; gap: 4px; height: 24px; padding: 0 8px;\n  border: 1px solid transparent; border-radius: 999px; background: transparent; color: var(--eg-ink-2);\n  font: 600 11.5px/1 var(--eg-font); cursor: pointer;\n  transition: background var(--eg-dur) ease, border-color var(--eg-dur) ease, color var(--eg-dur) ease, transform .12s ease;\n}\n.eg-fsrs-btn:hover:not(.active):not(:disabled) {\n  background: var(--eg-bg); border-color: var(--eg-line); color: var(--eg-ink);\n}\n.eg-fsrs-btn:active:not(:disabled) { transform: scale(.96); }\n.eg-fsrs-btn.active {\n  background: var(--eg-bg); border-color: color-mix(in srgb, var(--eg-accent) 42%, var(--eg-line));\n  color: var(--eg-ink); box-shadow: 0 1px 2px rgba(17, 22, 31, .08);\n}\n.eg-fsrs-btn:disabled { opacity: .6; cursor: not-allowed; }\n.eg-fsrs-btn:focus-visible { outline: 2px solid var(--eg-accent); outline-offset: 1px; }\n.eg-fsrs-key {\n  display: inline-flex; align-items: center; justify-content: center;\n  min-width: 14px; height: 14px; padding: 0 3px; border-radius: 4px;\n  background: var(--eg-bg-2); border: 1px solid var(--eg-line);\n  font: 600 10px/1 var(--eg-font); color: var(--eg-ink-2);\n}\n.eg-fsrs-btn.active .eg-fsrs-key {\n  background: color-mix(in srgb, var(--eg-accent) 12%, var(--eg-bg));\n  border-color: color-mix(in srgb, var(--eg-accent) 30%, transparent);\n  color: var(--eg-accent);\n}\n.eg-fsrs-iv {\n  font: 500 11px/1 var(--eg-font); color: var(--eg-ink-2); font-variant-numeric: tabular-nums;\n}\n.eg-fsrs-btn.active .eg-fsrs-iv { color: var(--eg-ok); font-weight: 600; }\n.eg-srs-done {\n  margin: auto; padding: 22px 20px; max-width: 380px; width: 100%;\n  border: 1px solid var(--eg-line); border-radius: 12px; background: var(--eg-bg-2);\n  display: flex; flex-direction: column; align-items: center; gap: 10px; text-align: center;\n  animation: eg-view-in .18s var(--eg-ease) both;\n}\n.eg-srs-done-title { font: 700 15px/1.35 var(--eg-font); color: var(--eg-ink); }\n.eg-srs-done-sub { font: 500 var(--eg-fs-xs)/1.5 var(--eg-font); color: var(--eg-ink-2); font-variant-numeric: tabular-nums; }\n.eg-banklabel { flex: 0 0 auto; font-size: var(--eg-fs-xs); font-weight: 600; color: var(--eg-ink-2); }\n@container (max-width: 315px) {\n  .eg-banklabel { display: none; }\n}\n.eg-select {\n  flex: 1 1 auto; min-width: 0; max-width: 280px; height: 34px; padding: 0 26px 0 12px; border: 1px solid var(--eg-line);\n  border-radius: 999px; background: var(--eg-bg-2); color: var(--eg-ink); cursor: pointer;\n  font: 600 var(--eg-fs-xs)/1 var(--eg-font); outline: none; appearance: none;\n  background-image: linear-gradient(45deg, transparent 50%, var(--eg-ink-2) 50%), linear-gradient(135deg, var(--eg-ink-2) 50%, transparent 50%);\n  background-position: calc(100% - 13px) 13px, calc(100% - 9px) 13px; background-size: 4px 4px, 4px 4px; background-repeat: no-repeat;\n  transition: border-color var(--eg-dur) ease, background-color var(--eg-dur) ease;\n}\n.eg-select:hover { border-color: var(--eg-line-2); }\n.eg-select:focus-visible { outline: 2px solid var(--eg-accent); outline-offset: 1px; }\n.eg-bankbtn { appearance: none; -webkit-appearance: none;\n  flex: 0 0 auto; display: inline-flex; align-items: center; justify-content: center; gap: 4px;\n  min-height: 34px; padding: 0 12px; border: 1px solid var(--eg-line); border-radius: 999px;\n  background: var(--eg-bg); color: var(--eg-ink-2); cursor: pointer;\n  font: 600 var(--eg-fs-xs)/1 var(--eg-font);\n  transition: border-color var(--eg-dur) ease, color var(--eg-dur) ease, background var(--eg-dur) ease, transform .14s ease;\n}\n.eg-bankbtn:hover { border-color: var(--eg-line-2); color: var(--eg-ink); background: var(--eg-bg-2); }\n.eg-bankbtn:active { transform: scale(.95); }\n.eg-bankbtn:focus-visible { outline: 2px solid var(--eg-accent); outline-offset: 1px; }\n.eg-notice { margin: 0 0 12px; padding: 8px 11px; border-radius: 9px; background: color-mix(in srgb, var(--eg-ok) 9%, transparent); border: 1px solid color-mix(in srgb, var(--eg-ok) 28%, transparent); color: var(--eg-ink); font-size: var(--eg-fs-xs); line-height: 1.5; animation: eg-view-in .2s var(--eg-ease) both; }\n\n/* ===== word bank import ===== */\n.eg-import { width: 100%; max-width: 520px; margin: 0 auto; text-align: left; animation: eg-view-in .2s var(--eg-ease) both; }\n.eg-import-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 8px; }\n.eg-import-title { font-size: var(--eg-fs-md); font-weight: 700; color: var(--eg-ink); line-height: 1.3; }\n.eg-import-actions { flex: 0 0 auto; display: flex; align-items: center; gap: 6px; }\n.eg-import-back, .eg-filebtn { appearance: none; -webkit-appearance: none;\n  flex: 0 0 auto; display: inline-flex; align-items: center; min-height: 30px; padding: 4px 10px;\n  border: 1px solid var(--eg-line); border-radius: 8px; background: var(--eg-bg);\n  color: var(--eg-ink-2); cursor: pointer; font: 600 var(--eg-fs-xs)/1 var(--eg-font); white-space: nowrap;\n  transition: border-color var(--eg-dur) ease, color var(--eg-dur) ease, background var(--eg-dur) ease;\n}\n.eg-import-back:hover, .eg-filebtn:hover { border-color: var(--eg-line-2); background: var(--eg-bg-2); color: var(--eg-ink); }\n.eg-import-back:focus-visible, .eg-filebtn:focus-visible { outline: 2px solid var(--eg-accent); outline-offset: 1px; }\n.eg-import-sub { margin-top: 4px; color: var(--eg-ink-2); font-size: var(--eg-fs-xs); line-height: 1.5; }\n.eg-field { margin-top: 10px; }\n.eg-field label { display: block; margin-bottom: 6px; font-size: var(--eg-fs-xs); font-weight: 600; color: var(--eg-ink-2); }\n.eg-text {\n  width: 100%; height: 34px; padding: 0 11px; border: 1px solid var(--eg-line); border-radius: 8px;\n  background: var(--eg-bg-2); color: var(--eg-ink); font: var(--eg-fs-sm)/1 var(--eg-font); outline: none;\n  transition: border-color var(--eg-dur) ease, background var(--eg-dur) ease, box-shadow var(--eg-dur) ease;\n}\n.eg-text:hover { border-color: var(--eg-line-2); }\n.eg-text:focus { border-color: var(--eg-accent); background: var(--eg-bg); box-shadow: 0 0 0 3px color-mix(in srgb, var(--eg-accent) 16%, transparent); }\n.eg-textarea-wrap { position: relative; margin-top: 10px; }\n.eg-textarea {\n  width: 100%; min-height: 86px; resize: vertical; padding: 9px 11px; border: 1px solid var(--eg-line); border-radius: 10px;\n  background: var(--eg-bg-2); color: var(--eg-ink); font: var(--eg-fs-xs)/1.6 ui-monospace, SFMono-Regular, Menlo, monospace; outline: none;\n  transition: border-color var(--eg-dur) ease, background var(--eg-dur) ease, box-shadow var(--eg-dur) ease;\n}\n.eg-textarea-wrap.over .eg-textarea, .eg-textarea-wrap:hover .eg-textarea { border-color: var(--eg-accent); background: color-mix(in srgb, var(--eg-accent) 5%, var(--eg-bg-2)); }\n.eg-textarea:focus { border-color: var(--eg-accent); background: var(--eg-bg); box-shadow: 0 0 0 3px color-mix(in srgb, var(--eg-accent) 16%, transparent); }\n.eg-preview { margin-top: 12px; border: 1px solid var(--eg-line); border-radius: 10px; overflow: hidden; animation: eg-view-in .2s var(--eg-ease) both; }\n.eg-preview-top { display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 8px 10px; background: var(--eg-bg-2); font-size: var(--eg-fs-xs); color: var(--eg-ink-2); }\n.eg-preview-top strong { color: var(--eg-ink); }\n.eg-preview-row { display: flex; flex-wrap: wrap; gap: 10px; padding: 7px 10px; border-top: 1px solid var(--eg-line); font-size: var(--eg-fs-xs); line-height: 1.5; }\n.eg-preview-row .w { flex: 0 0 38%; font-weight: 650; overflow-wrap: anywhere; }\n.eg-preview-row .ph { font-family: var(--eg-ipa); color: var(--eg-ink-2); font-size: 11.5px; margin-left: 6px; font-weight: 400; }\n.eg-preview-row .m { flex: 1 1 auto; color: var(--eg-ink-2); overflow-wrap: anywhere; }\n.eg-preview-row .ex { flex: 1 0 100%; color: var(--eg-ink-2); font-family: var(--eg-en); font-style: italic; overflow-wrap: anywhere; }\n.eg-preview-errors { margin-top: 8px; padding: 8px 10px; border-radius: 8px; background: color-mix(in srgb, var(--eg-bad) 7%, transparent); border: 1px solid color-mix(in srgb, var(--eg-bad) 24%, transparent); }\n.eg-preview-errors .er { font-size: var(--eg-fs-xs); line-height: 1.55; color: var(--eg-bad); }\n.eg-import-foot { display: flex; gap: 8px; margin-top: 10px; }\n\n/* ===== word morpheme breakdown ===== */\n.eg-morph {\n  width: 100%; max-width: 480px; margin: 10px auto 0;\n  border: 1px solid var(--eg-line); border-radius: 10px;\n  background: var(--eg-bg); text-align: center; overflow: hidden;\n  transition: border-color var(--eg-dur) ease;\n}\n.eg-morph-toggle {\n  appearance: none; -webkit-appearance: none;\n  width: 100%; display: flex; align-items: center; justify-content: space-between; gap: 10px;\n  padding: 8px 12px; border: none; background: transparent;\n  color: var(--eg-ink); font: 650 var(--eg-fs-xs)/1.3 var(--eg-font); cursor: pointer;\n  text-align: left;\n  transition: background var(--eg-dur) ease, color var(--eg-dur) ease;\n}\n.eg-morph-toggle:hover:not(:disabled) { background: var(--eg-bg-2); }\n.eg-morph-toggle:disabled { cursor: wait; opacity: .78; }\n.eg-morph-toggle:focus-visible { outline: 2px solid var(--eg-accent); outline-offset: -2px; }\n.eg-morph-toggle-left { display: inline-flex; align-items: center; gap: 6px; min-width: 0; }\n.eg-morph-toggle .caret {\n  display: inline-block; color: var(--eg-ink-2);\n  transition: transform .2s var(--eg-ease), color var(--eg-dur) ease;\n}\n.eg-morph.is-open .eg-morph-toggle { border-bottom: 1px solid var(--eg-line); background: var(--eg-bg-2); }\n.eg-morph.is-open .eg-morph-toggle .caret { transform: rotate(90deg); color: var(--eg-accent-ink); }\n.eg-morph-toggle .meta {\n  flex: 0 0 auto; color: var(--eg-ink-2); font-weight: 600; font-size: 11px; white-space: nowrap;\n}\n.eg-morph-body {\n  padding: 12px 14px; display: flex; flex-direction: column; align-items: center; gap: 10px; text-align: center;\n}\n.eg-morph-loading {\n  display: flex; align-items: center; justify-content: center; gap: 8px;\n  font-size: var(--eg-fs-xs); color: var(--eg-ink-2);\n}\n.eg-morph-loading.is-sub { padding: 4px 0; font-size: 11.5px; }\n.eg-morph-err {\n  width: 100%; display: flex; align-items: center; justify-content: center; flex-wrap: wrap; gap: 8px;\n  font-size: var(--eg-fs-xs); color: var(--eg-bad);\n}\n.eg-morph-err.is-inline {\n  padding: 6px 8px; border-radius: 7px;\n  background: color-mix(in srgb, var(--eg-bad) 7%, transparent);\n}\n.eg-morph-retry {\n  appearance: none; -webkit-appearance: none;\n  flex: 0 0 auto; height: 22px; padding: 0 8px;\n  border: 1px solid color-mix(in srgb, var(--eg-bad) 35%, transparent); border-radius: 6px;\n  background: var(--eg-bg); color: var(--eg-bad);\n  font: 600 11px/1 var(--eg-font); cursor: pointer;\n}\n.eg-morph-retry:hover { background: color-mix(in srgb, var(--eg-bad) 8%, var(--eg-bg)); }\n.eg-morph-parts {\n  width: 100%; display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 6px;\n}\n.eg-morph-plus {\n  font: 600 12px/1 var(--eg-font); color: var(--eg-ink-2); opacity: .6; user-select: none;\n}\n.eg-morph-part {\n  appearance: none; -webkit-appearance: none;\n  display: inline-flex; flex-direction: column; align-items: center; gap: 2px;\n  padding: 6px 10px; border-radius: 8px;\n  border: 1px solid var(--eg-line); background: var(--eg-bg);\n  color: var(--eg-ink); cursor: pointer; text-align: center;\n  transition: border-color var(--eg-dur) ease, background var(--eg-dur) ease, box-shadow var(--eg-dur) ease;\n}\n.eg-morph-part:hover { border-color: var(--eg-line-2); background: var(--eg-bg-2); }\n.eg-morph-part:focus-visible { outline: 2px solid var(--eg-accent); outline-offset: 1px; }\n.eg-morph-part.is-active,\n.eg-morph-part.is-active:hover {\n  border-color: var(--eg-accent);\n  background: color-mix(in srgb, var(--eg-accent) 12%, var(--eg-bg));\n  box-shadow: 0 0 0 1px color-mix(in srgb, var(--eg-accent) 24%, transparent);\n}\n.eg-morph-part-top { display: inline-flex; align-items: baseline; justify-content: center; gap: 5px; }\n.eg-morph-kind {\n  font: 600 10px/1 var(--eg-font); color: var(--eg-ink-2); opacity: .88;\n}\n.eg-morph-part.is-root .eg-morph-kind { color: var(--eg-accent-ink); font-weight: 700; opacity: 1; }\n.eg-morph-text { font: 700 13px/1.2 var(--eg-en); color: var(--eg-ink); }\n.eg-morph-meaning { font: 500 11px/1.25 var(--eg-font); color: var(--eg-ink-2); }\n.eg-morph-drawer {\n  width: 100%; padding: 10px 12px; border-radius: 8px;\n  background: var(--eg-bg-2); border: 1px solid var(--eg-line);\n  display: flex; flex-direction: column; align-items: center; gap: 6px; text-align: center;\n}\n.eg-morph-drawer-head {\n  position: relative; width: 100%; display: flex; align-items: center; justify-content: center; padding: 0 24px;\n}\n.eg-morph-drawer-title {\n  display: inline-flex; align-items: center; justify-content: center; flex-wrap: wrap; gap: 6px;\n}\n.eg-morph-drawer-key { font: 700 13px/1.2 var(--eg-en); color: var(--eg-ink); }\n.eg-morph-drawer-kind,\n.eg-morph-drawer-origin {\n  display: inline-flex; align-items: center; padding: 1px 6px; border-radius: 999px;\n  background: var(--eg-bg); border: 1px solid var(--eg-line);\n  font: 600 10.5px/1.3 var(--eg-font); color: var(--eg-ink-2);\n}\n.eg-morph-drawer-close {\n  appearance: none; -webkit-appearance: none;\n  position: absolute; right: 0; top: 50%; transform: translateY(-50%);\n  width: 20px; height: 20px; border: none; border-radius: 5px; background: transparent;\n  color: var(--eg-ink-2); font-size: 14px; line-height: 1; cursor: pointer;\n  display: inline-flex; align-items: center; justify-content: center;\n}\n.eg-morph-drawer-close:hover { background: var(--eg-bg-3); color: var(--eg-ink); }\n.eg-morph-drawer-def { font: 500 12px/1.45 var(--eg-font); color: var(--eg-ink); }\n.eg-morph-drawer-note { color: var(--eg-ink-2); font-weight: 400; }\n.eg-morph-drawer-empty { font: 400 11.5px/1.4 var(--eg-font); color: var(--eg-ink-2); }\n.eg-morph-mnemonic { font: 500 12.5px/1.55 var(--eg-font); color: var(--eg-ink); }\n.eg-morph-etym { font: 400 11.5px/1.45 var(--eg-font); color: var(--eg-ink-2); }\n.eg-morph-family { width: 100%; display: flex; flex-direction: column; align-items: center; gap: 6px; padding-top: 2px; }\n.eg-morph-family-lbl { font: 650 11px/1.2 var(--eg-font); color: var(--eg-ink-2); }\n.eg-morph-chips { width: 100%; display: flex; flex-wrap: wrap; justify-content: center; gap: 6px; }\n.eg-morph-chip {\n  display: inline-flex; align-items: baseline; gap: 5px;\n  padding: 3px 8px; border-radius: 999px;\n  background: var(--eg-bg-2); border: 1px solid var(--eg-line);\n  font-size: 11.5px; line-height: 1.35;\n}\n.eg-morph-drawer .eg-morph-chip { background: var(--eg-bg); }\n.eg-morph-chip .w { font-family: var(--eg-en); font-weight: 650; color: var(--eg-ink); }\n.eg-morph-chip .m { font-family: var(--eg-font); color: var(--eg-ink-2); font-size: 11px; }\n.eg-morph-native { width: 100%; display: flex; flex-direction: column; align-items: center; gap: 6px; }\n.eg-morph-native-row { display: flex; align-items: baseline; justify-content: center; flex-wrap: wrap; gap: 7px; }\n.eg-morph-native-tag {\n  flex: 0 0 auto; padding: 1px 7px; border-radius: 999px;\n  background: var(--eg-bg-2); border: 1px solid var(--eg-line);\n  font: 600 10.5px/1.35 var(--eg-font); color: var(--eg-ink-2);\n}\n.eg-morph-foot {\n  width: 100%; display: flex; align-items: center; justify-content: space-between; gap: 8px;\n  padding-top: 6px; border-top: 1px dashed var(--eg-line);\n}\n.eg-morph-src { font: 500 10.5px/1 var(--eg-font); color: var(--eg-ink-2); opacity: .82; }\n.eg-morph-regen {\n  appearance: none; -webkit-appearance: none;\n  padding: 2px 7px; border: none; border-radius: 5px; background: transparent;\n  color: var(--eg-ink-2); font: 500 11px/1.2 var(--eg-font); cursor: pointer;\n  transition: background var(--eg-dur) ease, color var(--eg-dur) ease;\n}\n.eg-morph-regen:hover:not(:disabled) { background: var(--eg-bg-2); color: var(--eg-ink); }\n.eg-morph-regen:disabled { opacity: .6; cursor: wait; }\n\n\n";

// src/client/styles/coach.css
var coach_default = "/* ===== live spoken coach (口语伴随) ===== */\n.eg-coach {\n  display: flex;\n  flex-direction: column;\n  flex: 1 1 auto;\n  min-height: 0;\n  gap: 12px;\n}\n\n.eg-coach-bar {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n  flex-wrap: wrap;\n  padding-bottom: 10px;\n  border-bottom: 1px solid var(--eg-line);\n}\n\n.eg-coach-bar.is-minimal {\n  padding-bottom: 8px;\n}\n\n.eg-coach-status {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  font: 600 12px/1.2 var(--eg-font);\n  color: var(--eg-accent-ink);\n}\n\n.eg-coach-status .eg-coach-dot {\n  animation: eg-coach-pulse 1.6s ease-in-out infinite;\n}\n\n.eg-coach-segs {\n  position: relative;\n  display: inline-flex;\n  align-items: center;\n  gap: 2px;\n  padding: 2px;\n  border-radius: 8px;\n  background: var(--eg-seg-bg);\n  border: 1px solid var(--eg-line);\n}\n\n.eg-coach-seg-ind {\n  border-radius: 6px;\n}\n\n.eg-coach-seg {\n  position: relative;\n  z-index: 1;\n  appearance: none;\n  -webkit-appearance: none;\n  border: none;\n  background: transparent;\n  color: var(--eg-ink-2);\n  font: 500 11.5px/1.2 var(--eg-font);\n  padding: 4px 8px;\n  border-radius: 6px;\n  cursor: pointer;\n  white-space: nowrap;\n  transition: background var(--eg-dur) ease, color var(--eg-dur) ease;\n}\n\n.eg-coach-seg:hover:not(.active) {\n  color: var(--eg-ink);\n}\n\n.eg-coach-seg.active {\n  color: var(--eg-ink);\n  font-weight: 650;\n}\n\n.eg-coach-segs:not(.has-slider) .eg-coach-seg.active {\n  background: var(--eg-bg);\n  border: 1px solid var(--eg-seg-thumb-border);\n  box-shadow: var(--eg-seg-thumb-shadow);\n}\n\n.eg-coach-bar-right {\n  display: flex;\n  align-items: center;\n  gap: 7px;\n  margin-left: auto;\n}\n\n.eg-coach-scope-btn {\n  appearance: none;\n  -webkit-appearance: none;\n  border: 1px solid var(--eg-line);\n  background: transparent;\n  color: var(--eg-ink-2);\n  font: 600 11.5px/1.2 var(--eg-font);\n  padding: 4px 8px;\n  border-radius: 7px;\n  cursor: pointer;\n  white-space: nowrap;\n  transition: background var(--eg-dur) ease, border-color var(--eg-dur) ease, color var(--eg-dur) ease;\n}\n\n.eg-coach-scope-btn:hover:not(.active) {\n  background: var(--eg-bg-2);\n  color: var(--eg-ink);\n}\n\n.eg-coach-scope-btn.active {\n  background: color-mix(in srgb, var(--eg-accent) 11%, var(--eg-bg));\n  border-color: color-mix(in srgb, var(--eg-accent) 32%, transparent);\n  color: var(--eg-accent-ink);\n}\n\n.eg-coach-clear {\n  appearance: none;\n  -webkit-appearance: none;\n  border: none;\n  background: transparent;\n  color: var(--eg-ink-2);\n  font: 600 11.5px/1.2 var(--eg-font);\n  padding: 4px 6px;\n  border-radius: 6px;\n  cursor: pointer;\n  transition: background var(--eg-dur) ease, color var(--eg-dur) ease;\n}\n\n.eg-coach-clear:hover:not(:disabled) {\n  background: color-mix(in srgb, var(--eg-bad) 8%, transparent);\n  color: var(--eg-bad);\n}\n\n.eg-coach-clear.is-confirm {\n  background: color-mix(in srgb, var(--eg-bad) 12%, var(--eg-bg));\n  color: var(--eg-bad);\n  font-weight: 650;\n}\n\n.eg-coach-clear:disabled {\n  opacity: .5;\n  cursor: not-allowed;\n}\n\n.eg-coach-switch {\n  transform: scale(.9);\n  transform-origin: right center;\n}\n\n/* ===== centered editorial empty / onboarding stage ===== */\n.eg-coach-stage {\n  width: 100%;\n  max-width: 390px;\n  margin: auto;\n  padding: 10px 4px 16px;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  text-align: center;\n  gap: 13px;\n  animation: eg-view-in .2s var(--eg-ease) both;\n}\n\n.eg-coach-stage.is-compact {\n  gap: 10px;\n}\n\n.eg-coach-eyebrow {\n  display: inline-flex;\n  align-items: center;\n  padding: 3px 10px;\n  border-radius: 999px;\n  background: var(--eg-bg-2);\n  border: 1px solid var(--eg-line);\n  color: var(--eg-ink-2);\n  font: 600 11.5px/1.25 var(--eg-font);\n}\n\n.eg-coach-title {\n  margin: 0;\n  font-size: 19px;\n  font-weight: 700;\n  letter-spacing: -.015em;\n  line-height: 1.3;\n  color: var(--eg-ink);\n}\n\n.eg-coach-sub {\n  margin: 0;\n  max-width: 330px;\n  font-size: 12.5px;\n  line-height: 1.6;\n  color: var(--eg-ink-2);\n}\n\n.eg-coach-hints {\n  width: 100%;\n  display: flex;\n  flex-direction: column;\n  gap: 7px;\n  padding: 11px 13px;\n  border-radius: 11px;\n  background: var(--eg-bg-2);\n  text-align: left;\n}\n\n.eg-coach-hint-row {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 12px;\n  line-height: 1.5;\n  color: var(--eg-ink-2);\n}\n\n.eg-coach-hint-row .eg-coach-dir {\n  flex: 0 0 auto;\n}\n\n.eg-coach-mode-seg {\n  position: relative;\n  width: 100%;\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: 3px;\n  padding: 3px;\n  border-radius: 10px;\n  background: var(--eg-seg-bg);\n  border: 1px solid var(--eg-line);\n}\n\n.eg-coach-mode-ind {\n  top: 3px;\n  bottom: 3px;\n  border-radius: 7px;\n}\n\n.eg-coach-mode-opt {\n  position: relative;\n  z-index: 1;\n  appearance: none;\n  -webkit-appearance: none;\n  border: 1px solid transparent;\n  background: transparent;\n  color: var(--eg-ink-2);\n  font: 500 12px/1.25 var(--eg-font);\n  padding: 7px 6px;\n  border-radius: 7px;\n  cursor: pointer;\n  transition: background var(--eg-dur) ease, border-color var(--eg-dur) ease, color var(--eg-dur) ease, box-shadow var(--eg-dur) ease;\n}\n\n.eg-coach-mode-opt:hover:not(.active):not(:disabled) {\n  color: var(--eg-ink);\n}\n\n.eg-coach-mode-opt.active {\n  color: var(--eg-ink);\n  font-weight: 650;\n}\n\n.eg-coach-mode-seg:not(.has-slider) .eg-coach-mode-opt.active {\n  background: var(--eg-bg);\n  border: 1px solid var(--eg-seg-thumb-border);\n  box-shadow: var(--eg-seg-thumb-shadow);\n}\n\n.eg-coach-cta {\n  width: 100%;\n  height: 36px;\n  font-size: 13px;\n  font-weight: 650;\n  border-radius: 9px;\n}\n\n.eg-coach-footnote {\n  font-size: 11px;\n  line-height: 1.5;\n  color: var(--eg-ink-2);\n  opacity: .82;\n}\n\n.eg-coach-listen-pill {\n  display: inline-flex;\n  align-items: center;\n  gap: 7px;\n  padding: 5px 12px;\n  border-radius: 999px;\n  background: color-mix(in srgb, var(--eg-accent) 10%, var(--eg-bg));\n  border: 1px solid color-mix(in srgb, var(--eg-accent) 28%, transparent);\n  color: var(--eg-accent-ink);\n  font: 650 12.5px/1.3 var(--eg-font);\n}\n\n.eg-coach-link {\n  appearance: none;\n  -webkit-appearance: none;\n  border: none;\n  background: transparent;\n  color: var(--eg-accent-ink);\n  font: 600 12px/1.3 var(--eg-font);\n  padding: 2px 6px;\n  border-radius: 6px;\n  cursor: pointer;\n}\n\n.eg-coach-link:hover {\n  text-decoration: underline;\n}\n\n.eg-coach-analyzing {\n  display: flex;\n  align-items: center;\n  gap: 9px;\n  padding: 10px 13px;\n  border-radius: 10px;\n  border: 1px solid color-mix(in srgb, var(--eg-accent) 26%, var(--eg-line));\n  background: color-mix(in srgb, var(--eg-accent) 6%, var(--eg-bg));\n  color: var(--eg-ink-2);\n  font-size: var(--eg-fs-xs);\n  animation: eg-view-in .18s var(--eg-ease) both;\n}\n\n.eg-coach-list {\n  display: flex;\n  flex-direction: column;\n  gap: 0;\n}\n\n.eg-coach-item-collapse {\n  transition: grid-template-rows .19s var(--eg-ease), opacity .16s ease;\n}\n\n.eg-coach-item-collapse > .eg-collapse-inner {\n  padding-bottom: 11px;\n}\n\n.eg-coach-item-collapse:last-child > .eg-collapse-inner {\n  padding-bottom: 0;\n}\n\n.eg-coach-card {\n  border: 1px solid var(--eg-line);\n  border-radius: 12px;\n  background: var(--eg-bg);\n  padding: 13px 14px;\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n  animation: eg-view-in .2s var(--eg-ease) both;\n}\n\n.eg-coach-card-head {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n}\n\n.eg-coach-card-meta {\n  display: flex;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 6px;\n  min-width: 0;\n}\n\n.eg-coach-dir {\n  display: inline-flex;\n  align-items: center;\n  padding: 2px 7px;\n  border-radius: 999px;\n  font: 700 11px/1.25 var(--eg-font);\n  letter-spacing: .01em;\n}\n\n.eg-coach-dir.zh2en {\n  background: color-mix(in srgb, var(--eg-accent) 12%, transparent);\n  color: var(--eg-accent-ink);\n}\n\n.eg-coach-dir.en2zh {\n  background: color-mix(in srgb, var(--eg-ok) 12%, transparent);\n  color: var(--eg-ok);\n}\n\n.eg-coach-score {\n  display: inline-flex;\n  align-items: center;\n  padding: 2px 7px;\n  border-radius: 999px;\n  font: 700 11.5px/1.25 var(--eg-font);\n  font-variant-numeric: tabular-nums;\n}\n\n.eg-coach-score.ok {\n  background: color-mix(in srgb, var(--eg-ok) 14%, transparent);\n  color: var(--eg-ok);\n}\n\n.eg-coach-score.mid {\n  background: color-mix(in srgb, var(--eg-accent) 12%, transparent);\n  color: var(--eg-accent-ink);\n}\n\n.eg-coach-score.warn {\n  background: color-mix(in srgb, var(--eg-warn) 16%, transparent);\n  color: var(--eg-warn-strong);\n}\n\n.eg-coach-verdict {\n  font-size: 11.5px;\n  font-weight: 600;\n  color: var(--eg-ink);\n}\n\n.eg-coach-time {\n  font-size: 11px;\n  color: var(--eg-ink-2);\n  font-variant-numeric: tabular-nums;\n}\n\n.eg-coach-card-actions {\n  display: flex;\n  align-items: center;\n  gap: 4px;\n  flex: 0 0 auto;\n}\n\n.eg-coach-del {\n  appearance: none;\n  -webkit-appearance: none;\n  width: 22px;\n  height: 22px;\n  border-radius: 6px;\n  border: none;\n  background: transparent;\n  color: var(--eg-ink-2);\n  font-size: 15px;\n  line-height: 1;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  cursor: pointer;\n  opacity: .45;\n  transition: opacity var(--eg-dur) ease, background var(--eg-dur) ease, color var(--eg-dur) ease;\n}\n\n.eg-coach-card:hover .eg-coach-del,\n.eg-coach-del:focus-visible {\n  opacity: 1;\n}\n\n.eg-coach-del:hover {\n  background: var(--eg-bg-2);\n  color: var(--eg-bad);\n}\n\n.eg-coach-card-body {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n\n.eg-coach-lbl {\n  display: block;\n  font: 650 11px/1.2 var(--eg-font);\n  color: var(--eg-ink-2);\n  margin-bottom: 3px;\n}\n\n.eg-coach-orig {\n  font-size: 12.5px;\n  color: var(--eg-ink-2);\n  line-height: 1.5;\n}\n\n.eg-coach-orig.is-clamped .eg-coach-orig-txt {\n  display: -webkit-box;\n  -webkit-line-clamp: 2;\n  -webkit-box-orient: vertical;\n  overflow: hidden;\n}\n\n.eg-coach-orig-txt.is-en {\n  font-family: var(--eg-en);\n  color: var(--eg-ink);\n  font-size: 13.5px;\n}\n\n.eg-coach-more {\n  appearance: none;\n  -webkit-appearance: none;\n  border: none;\n  background: transparent;\n  color: var(--eg-accent-ink);\n  font: 600 11px/1.2 var(--eg-font);\n  padding: 2px 0 0;\n  cursor: pointer;\n}\n\n.eg-coach-back {\n  padding: 8px 10px;\n  border-radius: 8px;\n  background: var(--eg-bg-2);\n  font-size: 12.5px;\n  line-height: 1.55;\n  color: var(--eg-ink);\n}\n\n.eg-coach-asr {\n  display: flex;\n  align-items: flex-start;\n  gap: 7px;\n  padding: 7px 10px;\n  border-radius: 8px;\n  background: color-mix(in srgb, var(--eg-warn) 10%, var(--eg-bg));\n  border: 1px solid color-mix(in srgb, var(--eg-warn) 28%, transparent);\n  font-size: 12px;\n  line-height: 1.5;\n  color: var(--eg-ink);\n}\n\n.eg-coach-asr-tag {\n  flex: 0 0 auto;\n  padding: 1px 6px;\n  border-radius: 5px;\n  background: color-mix(in srgb, var(--eg-warn) 18%, transparent);\n  color: var(--eg-warn-strong);\n  font: 700 10.5px/1.3 var(--eg-font);\n}\n\n.eg-coach-en-box {\n  padding: 10px 12px;\n  border-radius: 10px;\n  background: color-mix(in srgb, var(--eg-accent) 5%, var(--eg-bg-2));\n  border: 1px solid color-mix(in srgb, var(--eg-accent) 16%, var(--eg-line));\n}\n\n.eg-coach-box-lbl {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n  font: 650 11px/1.2 var(--eg-font);\n  color: var(--eg-ink-2);\n  margin-bottom: 5px;\n}\n\n.eg-coach-rhythm-hint {\n  font-weight: 500;\n  font-size: 10.5px;\n  opacity: .85;\n}\n\n.eg-coach-nat-tag {\n  padding: 1px 6px;\n  border-radius: 999px;\n  background: color-mix(in srgb, var(--eg-ok) 14%, transparent);\n  color: var(--eg-ok);\n  font: 650 10.5px/1.25 var(--eg-font);\n}\n\n.eg-coach-en {\n  font-family: var(--eg-en);\n  font-size: 15.5px;\n  line-height: 1.58;\n  color: var(--eg-ink);\n  overflow-wrap: break-word;\n}\n\n.eg-coach-stress {\n  font-weight: 700;\n  color: var(--eg-ink);\n  background: color-mix(in srgb, var(--eg-accent) 14%, transparent);\n  border-radius: 4px;\n  padding: 0 3px;\n}\n\n.eg-coach-casual {\n  padding: 7px 10px;\n  border-radius: 8px;\n  border: 1px solid var(--eg-line);\n  background: var(--eg-bg);\n}\n\n.eg-coach-casual-txt {\n  font-family: var(--eg-en);\n  font-size: 13.5px;\n  line-height: 1.5;\n  color: var(--eg-ink);\n}\n\n.eg-coach-tip {\n  display: flex;\n  align-items: flex-start;\n  gap: 7px;\n  font-size: 12px;\n  line-height: 1.58;\n  color: var(--eg-ink-2);\n}\n\n.eg-coach-tip-lbl {\n  flex: 0 0 auto;\n  margin-top: 1px;\n  padding: 1px 6px;\n  border-radius: 5px;\n  background: var(--eg-bg-2);\n  border: 1px solid var(--eg-line);\n  color: var(--eg-ink);\n  font: 650 10.5px/1.3 var(--eg-font);\n}\n\n.eg-coach-hl {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 6px;\n  padding-top: 2px;\n}\n";

// src/client/styles/settings.css
var settings_default = `/* ===== settings ===== */
.eg-settings {
  container-type: inline-size;
  display: flex; flex-direction: column; gap: 18px;
}
.eg-setting-section { display: flex; flex-direction: column; gap: 8px; }
.eg-section-head {
  display: flex; align-items: center; justify-content: space-between; gap: 10px;
  padding: 0 2px; min-height: 20px;
}
.eg-section-label {
  font-size: var(--eg-fs-xs); font-weight: 650; color: var(--eg-ink-2);
  letter-spacing: .03em; line-height: 1.2;
}
.eg-active-badge {
  display: inline-flex; align-items: center; gap: 6px; min-width: 0; max-width: 68%;
  padding: 2px 9px; border-radius: 999px;
  background: var(--eg-bg-2); border: 1px solid var(--eg-line);
  font-size: 11px; font-weight: 600; color: var(--eg-ink); line-height: 1.4;
}
.eg-active-badge::before {
  content: ''; width: 6px; height: 6px; border-radius: 50%; flex: 0 0 auto;
  background: var(--eg-accent);
}
.eg-active-badge span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.eg-setting-card {
  border: 1px solid var(--eg-line); border-radius: 12px; background: var(--eg-bg);
  overflow: hidden;
}
.eg-setting-row { padding: 14px 16px; }
.eg-setting-row + .eg-setting-row { border-top: 1px solid var(--eg-line); }
.eg-setting-head { display: flex; align-items: center; justify-content: space-between; gap: 16px; }
.eg-setting-info { min-width: 0; flex: 1 1 auto; }
.eg-setting-title { font-size: 14px; font-weight: 600; color: var(--eg-ink); line-height: 1.35; }
.eg-setting-desc { margin-top: 3px; color: var(--eg-ink-2); font-size: var(--eg-fs-xs); line-height: 1.55; }
.eg-setting-desc.eg-lead { margin-top: 0; }
.eg-setting-note {
  margin-top: 8px; padding: 7px 10px; border-radius: 8px;
  background: color-mix(in srgb, var(--eg-accent) 6%, var(--eg-bg-2));
  border: 1px solid color-mix(in srgb, var(--eg-accent) 18%, var(--eg-line));
  color: var(--eg-ink-2); font-size: 11.5px; line-height: 1.5;
}
.eg-switch {
  appearance: none; -webkit-appearance: none; position: relative; flex: 0 0 auto;
  width: 40px; height: 22px; padding: 2px; border: 1px solid var(--eg-line-2); border-radius: 999px;
  background: var(--eg-bg-2); cursor: pointer;
  transition: background .2s var(--eg-ease), border-color .2s var(--eg-ease);
}
.eg-switch::after {
  content: ''; display: block; width: 16px; height: 16px; border-radius: 50%;
  background: var(--eg-bg); box-shadow: 0 1px 2px rgba(17, 22, 31, .24);
  transition: transform .24s var(--eg-spring), width .16s ease;
}
.eg-switch:active::after { width: 19px; }
.eg-switch[aria-checked="true"] { background: var(--eg-accent); border-color: var(--eg-accent); }
.eg-switch[aria-checked="true"]::after { transform: translateX(18px); background: var(--eg-on-accent); }
.eg-switch[aria-checked="true"]:active::after { transform: translateX(15px); }
.eg-switch:disabled { opacity: .55; cursor: not-allowed; }
.eg-switch:focus-visible { outline: 2px solid var(--eg-accent); outline-offset: 2px; }
.eg-setting-sub {
  display: flex; align-items: center; justify-content: space-between; gap: 14px;
  margin-top: 12px; padding: 10px 12px; border-radius: 9px; background: var(--eg-bg-2);
}
.eg-setting-sub.is-stack {
  flex-direction: column; align-items: stretch; gap: 9px;
}
.eg-effort-head {
  display: flex; align-items: center; justify-content: space-between; gap: 10px;
}
.eg-effort-badge {
  font-size: 11px; font-weight: 600; color: var(--eg-ink-2);
}
.eg-effort-list {
  display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 7px;
}
.eg-model-modes {
  display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 7px; margin-top: 10px;
}
.eg-model-fields { display: grid; gap: 9px; margin-top: 12px; }
.eg-model-field {
  position: relative; display: grid; grid-template-columns: 48px minmax(0, 1fr); gap: 8px; align-items: center; min-width: 0;
}
.eg-model-field::after {
  content: ''; position: absolute; right: 13px; bottom: 15px; width: 6px; height: 6px; pointer-events: none;
  border: solid var(--eg-ink-2); border-width: 0 1.5px 1.5px 0; transform: rotate(45deg);
}
.eg-model-field select {
  appearance: none; box-sizing: border-box; width: 100%; min-width: 0; height: 34px;
  padding: 0 30px 0 10px; border-radius: 8px; cursor: pointer;
  border: 1px solid var(--eg-line-2); background: var(--eg-bg); color: var(--eg-ink);
  font: 500 var(--eg-fs-sm)/1.4 var(--eg-font); text-overflow: ellipsis;
}
.eg-model-field select:hover:enabled { border-color: var(--eg-accent); }
.eg-model-field select:disabled { cursor: default; color: var(--eg-ink-2); background: var(--eg-bg-2); }
.eg-model-field select:focus-visible, .eg-model-status button:focus-visible { outline: 2px solid var(--eg-accent); outline-offset: 2px; }
.eg-model-status:not(:empty) { margin-top: 8px; color: var(--eg-ink-2); font-size: var(--eg-fs-xs); overflow-wrap: anywhere; }
.eg-model-status button { border: 0; background: none; padding: 3px 8px; cursor: pointer; font: inherit; color: var(--eg-accent-ink); }
@container (max-width: 279px) {
  .eg-model-field { grid-template-columns: minmax(0, 1fr); gap: 5px; }
  .eg-model-modes .eg-effort-btn { padding-inline: 3px; }
}
.eg-phonetic-mode-list {
  display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 7px; margin-top: 10px;
}
@container (max-width: 279px) {
  .eg-effort-list { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .eg-phonetic-mode-list { grid-template-columns: 1fr; }
}
.eg-phonetic-preview {
  display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 6px 10px;
  margin-top: 9px; margin-bottom: 6px; padding: 7px 10px;
  border-radius: 8px; background: var(--eg-bg-2); border: 1px solid var(--eg-line);
  font-size: var(--eg-fs-xs); color: var(--eg-ink-2); text-align: center;
}
.eg-phonetic-preview-word {
  font-family: var(--eg-en); font-weight: 600; color: var(--eg-ink);
}
.eg-phonetic-preview-ipa {
  font-family: var(--eg-ipa); color: var(--eg-ink-2);
}
.eg-phonetic-preview-respell {
  font-family: var(--eg-font); color: var(--eg-ink-2); letter-spacing: .015em;
}
.eg-phonetic-preview-respell strong {
  color: var(--eg-ink); font-weight: 700;
}
.eg-phonetic-detail {
  text-align: center;
}
.eg-effort-btn {
  appearance: none; -webkit-appearance: none;
  display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px;
  min-height: 40px; padding: 5px 8px;
  border: 1px solid var(--eg-line); border-radius: 8px; background: var(--eg-bg);
  color: var(--eg-ink-2); cursor: pointer;
  transition: background var(--eg-dur) ease, border-color var(--eg-dur) ease, color var(--eg-dur) ease, transform .14s ease;
}
.eg-effort-label { font: 650 12.5px/1.2 var(--eg-font); color: var(--eg-ink); }
.eg-effort-desc { font: 500 10.5px/1.2 var(--eg-font); color: var(--eg-ink-2); }
.eg-effort-btn:hover:not(.active):not(:disabled) {
  background: var(--eg-bg-3, var(--eg-bg-2)); border-color: var(--eg-line-2); color: var(--eg-ink);
}
.eg-effort-btn:active:not(:disabled) { transform: scale(.96); }
.eg-effort-btn.active {
  border-color: var(--eg-accent); background: var(--eg-accent); color: var(--eg-on-accent);
}
.eg-effort-btn.active .eg-effort-label,
.eg-effort-btn.active .eg-effort-desc { color: var(--eg-on-accent); }
.eg-effort-btn:focus-visible { outline: 2px solid var(--eg-accent); outline-offset: 2px; }
.eg-effort-detail {
  color: var(--eg-ink-2); font-size: var(--eg-fs-xs); line-height: 1.5;
}
.eg-sub-title { font-size: var(--eg-fs-sm); font-weight: 600; color: var(--eg-ink); line-height: 1.35; }
.eg-stepper {
  display: inline-flex; align-items: center; flex: 0 0 auto;
  border: 1px solid var(--eg-line); border-radius: 8px; background: var(--eg-bg); overflow: hidden;
}
.eg-stepbtn {
  appearance: none; -webkit-appearance: none; width: 28px; height: 28px; padding: 0;
  border: none; background: transparent; color: var(--eg-ink);
  font: 600 15px/1 var(--eg-font); cursor: pointer;
  display: inline-flex; align-items: center; justify-content: center;
  transition: background var(--eg-dur) ease, color var(--eg-dur) ease;
}
.eg-stepbtn:hover:not(:disabled) { background: var(--eg-bg-2); }
.eg-stepbtn:disabled { opacity: .35; cursor: default; }
.eg-stepbtn:focus-visible { outline: 2px solid var(--eg-accent); outline-offset: -2px; }
.eg-stepper-value {
  min-width: 28px; height: 28px; padding: 0 4px;
  display: inline-flex; align-items: center; justify-content: center;
  border-left: 1px solid var(--eg-line); border-right: 1px solid var(--eg-line);
  font: 650 var(--eg-fs-sm)/1 var(--eg-font); font-variant-numeric: tabular-nums; color: var(--eg-ink);
}
.eg-direction-list {
  display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 7px; margin-top: 12px;
}
.eg-bank-list {
  display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 7px; margin-top: 12px;
}
.eg-level-list {
  display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 7px; margin-top: 12px;
}
.eg-retention-list {
  display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 7px; margin-top: 12px;
}
@container (min-width: 440px) {
  .eg-direction-list { grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 8px; }
  .eg-bank-list { grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 8px; }
  .eg-level-list { grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 8px; }
  .eg-retention-list { grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 8px; }
}
@container (max-width: 279px) {
  .eg-direction-list { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .eg-bank-list { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .eg-level-list { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .eg-retention-list { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
.eg-bank-item {
  appearance: none; -webkit-appearance: none;
  display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px;
  min-height: 44px; padding: 6px 8px;
  border: 1px solid var(--eg-line); border-radius: 8px; background: var(--eg-bg);
  color: var(--eg-ink-2); cursor: pointer;
  transition: background var(--eg-dur) ease, border-color var(--eg-dur) ease, color var(--eg-dur) ease, transform .14s ease;
}
.eg-bank-name { font: 600 12.5px/1.2 var(--eg-font); color: var(--eg-ink); }
.eg-bank-cnt { font: 500 11px/1.2 var(--eg-font); font-variant-numeric: tabular-nums; color: var(--eg-ink-2); }
.eg-bank-item:hover:not(.active):not(:disabled) {
  background: var(--eg-bg-2); border-color: var(--eg-line-2); color: var(--eg-ink);
}
.eg-bank-item:active:not(:disabled) { transform: scale(.96); }
.eg-bank-item.active {
  border-color: var(--eg-accent); background: var(--eg-accent); color: var(--eg-on-accent);
}
.eg-bank-item.active .eg-bank-name,
.eg-bank-item.active .eg-bank-cnt { color: var(--eg-on-accent); }
.eg-bank-item:focus-visible { outline: 2px solid var(--eg-accent); outline-offset: 2px; }
.eg-bank-notice { margin-top: 10px; margin-bottom: 0; }
.eg-level {
  appearance: none; -webkit-appearance: none;
  display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px;
  min-height: 44px; padding: 6px 8px;
  border: 1px solid var(--eg-line); border-radius: 8px; background: var(--eg-bg);
  color: var(--eg-ink-2); cursor: pointer;
  transition: background var(--eg-dur) ease, border-color var(--eg-dur) ease, color var(--eg-dur) ease, transform .14s ease;
}
.eg-level-code { font: 700 13px/1.1 var(--eg-en); color: var(--eg-ink); }
.eg-level-desc { font: 500 11px/1.2 var(--eg-font); color: var(--eg-ink-2); }
.eg-level:hover:not(.active):not(:disabled) {
  background: var(--eg-bg-2); border-color: var(--eg-line-2); color: var(--eg-ink);
}
.eg-level:active:not(:disabled) { transform: scale(.96); }
.eg-level.active {
  border-color: var(--eg-accent); background: var(--eg-accent); color: var(--eg-on-accent);
}
.eg-level.active .eg-level-code,
.eg-level.active .eg-level-desc { color: var(--eg-on-accent); }
.eg-level:disabled { opacity: .6; cursor: not-allowed; }
.eg-level:focus-visible { outline: 2px solid var(--eg-accent); outline-offset: 2px; }
.eg-level-detail {
  margin-top: 10px;
  padding: 8px 12px;
  border-radius: 8px;
  background: var(--eg-bg-2);
  border: 1px solid var(--eg-line);
  color: var(--eg-ink-2);
  font-size: var(--eg-fs-xs);
  line-height: 1.55;
  text-align: center;
}
.eg-level-detail strong {
  color: var(--eg-ink);
  font-weight: 650;
  margin-right: 6px;
}
.eg-direction {
  appearance: none; -webkit-appearance: none; text-align: center;
  min-height: 34px; padding: 6px 8px;
  border: 1px solid var(--eg-line); border-radius: 8px; background: var(--eg-bg);
  color: var(--eg-ink-2); font: 500 12.5px/1.3 var(--eg-font); cursor: pointer;
  white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
  transition: background var(--eg-dur) ease, border-color var(--eg-dur) ease, color var(--eg-dur) ease, transform .14s ease;
}
.eg-direction:hover:not(.active):not(:disabled) {
  background: var(--eg-bg-2); border-color: var(--eg-line-2); color: var(--eg-ink);
}
.eg-direction:active:not(:disabled) { transform: scale(.96); }
.eg-direction.active {
  border-color: var(--eg-accent); background: var(--eg-accent);
  color: var(--eg-on-accent); font-weight: 600;
}
.eg-direction:disabled { opacity: .6; cursor: not-allowed; }
.eg-direction:focus-visible { outline: 2px solid var(--eg-accent); outline-offset: 2px; }
.eg-custom-head { display: flex; align-items: baseline; justify-content: space-between; gap: 8px; }
.eg-custom-count {
  font-size: 11px; color: var(--eg-ink-2); font-variant-numeric: tabular-nums; flex: 0 0 auto;
}
.eg-custom-chips { display: flex; flex-wrap: wrap; gap: 7px; margin-top: 10px; }
.eg-custom-chip {
  display: inline-flex; align-items: stretch; max-width: 100%;
  border: 1px solid var(--eg-line); border-radius: 8px; background: var(--eg-bg-2);
  color: var(--eg-ink); overflow: hidden;
  transition: background var(--eg-dur) ease, border-color var(--eg-dur) ease, color var(--eg-dur) ease;
}
.eg-custom-chip:hover { border-color: var(--eg-line-2); }
.eg-custom-chip.active {
  background: var(--eg-accent); border-color: var(--eg-accent); color: var(--eg-on-accent);
}
.eg-custom-select {
  appearance: none; -webkit-appearance: none; min-width: 0;
  padding: 6px 9px 6px 10px; border: none; background: transparent; color: inherit;
  font: 500 12.5px/1.3 var(--eg-font); cursor: pointer;
  overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
}
.eg-custom-chip.active .eg-custom-select { font-weight: 600; }
.eg-custom-select:focus-visible { outline: 2px solid var(--eg-accent); outline-offset: -2px; }
.eg-custom-remove {
  appearance: none; -webkit-appearance: none; flex: 0 0 auto;
  width: 26px; padding: 0; border: none; border-left: 1px solid var(--eg-line);
  background: transparent; color: var(--eg-ink-2);
  font: 600 14px/1 var(--eg-font); cursor: pointer;
  display: inline-flex; align-items: center; justify-content: center;
  transition: background var(--eg-dur) ease, color var(--eg-dur) ease;
}
.eg-custom-remove:hover:not(:disabled) {
  background: color-mix(in srgb, var(--eg-bad) 10%, transparent); color: var(--eg-bad);
}
.eg-custom-chip.active .eg-custom-remove {
  border-left-color: color-mix(in srgb, var(--eg-on-accent) 22%, transparent);
  color: color-mix(in srgb, var(--eg-on-accent) 80%, transparent);
}
.eg-custom-chip.active .eg-custom-remove:hover:not(:disabled) {
  background: color-mix(in srgb, var(--eg-on-accent) 16%, transparent); color: var(--eg-on-accent);
}
.eg-custom-remove:disabled, .eg-custom-select:disabled { opacity: .6; cursor: not-allowed; }
.eg-custom-remove:focus-visible { outline: 2px solid var(--eg-accent); outline-offset: -2px; }
.eg-addrow { display: flex; align-items: center; gap: 8px; margin-top: 12px; }
.eg-addrow .eg-text { flex: 1 1 auto; min-width: 0; height: 34px; padding: 0 11px; border-radius: 8px; }
.eg-addrow .eg-btn { min-height: 34px; height: 34px; min-width: 64px; padding: 0 14px; border-radius: 8px; }
.eg-addrow .eg-btn:disabled { opacity: .4; }
.eg-settings-error {
  padding: 9px 12px; border-radius: 9px;
  background: color-mix(in srgb, var(--eg-bad) 7%, transparent);
  border: 1px solid color-mix(in srgb, var(--eg-bad) 24%, transparent);
  color: var(--eg-bad); font-size: var(--eg-fs-xs); line-height: 1.55;
}
.eg-settings-loading { display: flex; align-items: center; gap: 9px; color: var(--eg-ink-2); font-size: var(--eg-fs-sm); padding: 8px 0; }
.eg-clean-ranges {
  display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 7px; margin-top: 12px;
}
@container (min-width: 440px) {
  .eg-clean-ranges { grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 8px; }
}
@container (max-width: 279px) {
  .eg-clean-ranges { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
.eg-clean-range {
  appearance: none; -webkit-appearance: none; text-align: center;
  min-height: 34px; padding: 6px 8px;
  border: 1px solid var(--eg-line); border-radius: 8px; background: var(--eg-bg);
  color: var(--eg-ink-2); font: 500 12.5px/1.3 var(--eg-font); cursor: pointer;
  white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
  transition: background var(--eg-dur) ease, border-color var(--eg-dur) ease, color var(--eg-dur) ease, transform .14s ease;
}
.eg-clean-range:hover:not(.active):not(:disabled) {
  background: var(--eg-bg-2); border-color: var(--eg-line-2); color: var(--eg-ink);
}
.eg-clean-range:active:not(:disabled) { transform: scale(.96); }
.eg-clean-range.active {
  border-color: var(--eg-accent); background: var(--eg-accent);
  color: var(--eg-on-accent); font-weight: 600;
}
.eg-clean-range.is-danger.active {
  border-color: var(--eg-bad); background: var(--eg-bad); color: #ffffff;
}
.eg-clean-range:disabled { opacity: .6; cursor: not-allowed; }
.eg-clean-range:focus-visible { outline: 2px solid var(--eg-accent); outline-offset: 2px; }
.eg-clean-foot {
  display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap;
  margin-top: 12px; padding-top: 12px; border-top: 1px dashed var(--eg-line);
}
.eg-clean-check {
  display: flex; align-items: center; gap: 8px; margin-top: 0; flex: 1 1 200px;
  font-size: var(--eg-fs-xs); line-height: 1.45; color: var(--eg-ink-2); cursor: pointer; user-select: none;
}
.eg-clean-check input { margin: 0; accent-color: var(--eg-accent); cursor: pointer; flex: 0 0 auto; }
.eg-clean-foot .eg-btn {
  min-height: 32px; height: 32px; padding: 0 13px; border-radius: 8px; flex: 0 0 auto;
}
.eg-btn.danger {
  border-color: color-mix(in srgb, var(--eg-bad) 36%, transparent);
  background: color-mix(in srgb, var(--eg-bad) 8%, var(--eg-bg));
  color: var(--eg-bad);
}
.eg-btn.danger:hover:not(:disabled) {
  background: color-mix(in srgb, var(--eg-bad) 15%, var(--eg-bg));
  border-color: color-mix(in srgb, var(--eg-bad) 55%, transparent);
}
.eg-clean-confirm-collapse {
  transition: grid-template-rows .24s var(--eg-ease), opacity .2s ease, margin-top .24s var(--eg-ease);
}
.eg-clean-confirm-collapse.open { margin-top: 12px; }
.eg-clean-confirm {
  margin-top: 0; padding: 10px 12px; border-radius: 10px;
  background: color-mix(in srgb, var(--eg-bad) 6%, var(--eg-bg-2));
  border: 1px solid color-mix(in srgb, var(--eg-bad) 26%, transparent);
  display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap;
}
.eg-clean-confirm-text { font-size: var(--eg-fs-xs); line-height: 1.5; color: var(--eg-ink); flex: 1 1 200px; }
.eg-clean-confirm-actions { display: flex; align-items: center; gap: 7px; margin-left: auto; }
.eg-clean-confirm-actions .eg-btn { min-height: 30px; height: 30px; padding: 0 12px; border-radius: 8px; }
.eg-clean-notice { margin-top: 10px; margin-bottom: 0; }

`;

// src/client/styles/dashboard.css
var dashboard_default = "/* ===== dashboard ===== */\n.eg-dash { container-type: inline-size; display: flex; flex-direction: column; }\n.eg-dash-top { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; }\n.eg-dash-title { font: 700 15px/1.2 var(--eg-font); color: var(--eg-ink); white-space: nowrap; }\n.eg-dash-ranges {\n  position: relative;\n  display: inline-flex; align-items: center; gap: 2px; padding: 2px;\n  border-radius: 999px; background: var(--eg-seg-bg); border: 1px solid var(--eg-line);\n}\n.eg-rangebtn {\n  position: relative; z-index: 1;\n  appearance: none; -webkit-appearance: none;\n  height: 24px; padding: 0 9px; border: none; border-radius: 999px;\n  background: transparent; color: var(--eg-ink-2); cursor: pointer;\n  font: 500 11.5px/1 var(--eg-font); font-variant-numeric: tabular-nums;\n  transition: background var(--eg-dur) ease, color var(--eg-dur) ease;\n}\n.eg-rangebtn:hover:not(.active) { color: var(--eg-ink); }\n.eg-rangebtn.active { color: var(--eg-ink); font-weight: 650; }\n.eg-dash-ranges:not(.has-slider) .eg-rangebtn.active {\n  background: var(--eg-bg);\n  border: 1px solid var(--eg-seg-thumb-border);\n  box-shadow: var(--eg-seg-thumb-shadow);\n}\n.eg-dash-panel { animation: eg-view-in .18s var(--eg-ease) both; }\n.eg-rangebtn:focus-visible { outline: 2px solid var(--eg-accent); outline-offset: 1px; }\n.eg-dash-sum { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 8px; margin: 14px 0 2px; }\n.eg-stat {\n  min-width: 0; border: 1px solid var(--eg-line); border-radius: 11px; padding: 10px 6px;\n  text-align: center; background: var(--eg-bg);\n  transition: border-color var(--eg-dur) ease, background var(--eg-dur) ease;\n}\n.eg-stat:hover { border-color: var(--eg-line-2); background: var(--eg-bg-2); }\n.eg-stat b { display: block; font: 700 18px/1.15 var(--eg-font); font-variant-numeric: tabular-nums; color: var(--eg-ink); }\n.eg-stat span { display: block; margin-top: 3px; font-size: 11.5px; color: var(--eg-ink-2); }\n.eg-cal-card { position: relative; margin-top: 12px; padding: 12px 14px; border: 1px solid var(--eg-line); border-radius: 12px; background: var(--eg-bg); }\n.eg-gh-head { font: 600 12.5px/1.3 var(--eg-font); color: var(--eg-ink); margin-bottom: 10px; font-variant-numeric: tabular-nums; }\n.eg-gh-wrap { display: flex; align-items: flex-start; gap: 6px; }\n.eg-gh-dows {\n  display: grid; grid-template-rows: repeat(7, 9px); gap: 2px; padding-top: 16px; flex: 0 0 auto;\n  min-width: 12px; font: 500 9.5px/9px var(--eg-font); color: var(--eg-ink-2); text-align: right; user-select: none;\n}\n.eg-gh-scroll {\n  flex: 1 1 auto; min-width: 0; overflow-x: auto; padding-bottom: 2px; scrollbar-width: thin;\n}\n.eg-gh-inner { width: max-content; }\n.eg-gh-months {\n  position: relative; height: 14px; margin-bottom: 2px;\n  font: 500 10px/14px var(--eg-font); color: var(--eg-ink-2); user-select: none;\n}\n.eg-gh-month { position: absolute; top: 0; white-space: nowrap; }\n.eg-gh-grid { display: flex; gap: 2px; }\n.eg-gh-col { display: flex; flex-direction: column; gap: 2px; }\n.eg-gh-cell {\n  appearance: none; -webkit-appearance: none; padding: 0; border: none;\n  width: 9px; height: 9px; border-radius: 2px; display: block;\n  background: var(--eg-bg-2);\n  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--eg-ink) 6%, transparent);\n  transition: transform .12s ease, box-shadow .12s ease;\n}\n.eg-gh-cell.out { visibility: hidden; pointer-events: none; }\n.eg-gh-cell.l1 { background: color-mix(in srgb, var(--eg-ok) 26%, var(--eg-bg)); }\n.eg-gh-cell.l2 { background: color-mix(in srgb, var(--eg-ok) 50%, var(--eg-bg)); }\n.eg-gh-cell.l3 { background: color-mix(in srgb, var(--eg-ok) 74%, var(--eg-bg)); }\n.eg-gh-cell.l4 { background: var(--eg-ok); }\n.eg-gh-cell.today { outline: 1.5px solid var(--eg-ink); outline-offset: -0.5px; }\n.eg-gh-cell.has { cursor: pointer; }\n.eg-gh-cell:hover:not(.out) { transform: scale(1.28); box-shadow: 0 1px 4px rgba(0, 0, 0, .18); position: relative; z-index: 2; }\n.eg-gh-cell:focus-visible { outline: 2px solid var(--eg-accent); outline-offset: 1px; }\n.eg-gh-foot {\n  display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap;\n  margin-top: 10px;\n}\n.eg-gh-hint { font-size: 11px; color: var(--eg-ink-2); }\n.eg-dash-legend { display: flex; align-items: center; justify-content: flex-end; gap: 4px; font-size: 11px; color: var(--eg-ink-2); }\n.eg-dash-legend i {\n  width: 9px; height: 9px; border-radius: 2px; background: var(--eg-bg-2); display: inline-block;\n  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--eg-ink) 6%, transparent);\n}\n.eg-dash-legend i.l1 { background: color-mix(in srgb, var(--eg-ok) 26%, var(--eg-bg)); }\n.eg-dash-legend i.l2 { background: color-mix(in srgb, var(--eg-ok) 50%, var(--eg-bg)); }\n.eg-dash-legend i.l3 { background: color-mix(in srgb, var(--eg-ok) 74%, var(--eg-bg)); }\n.eg-dash-legend i.l4 { background: var(--eg-ok); }\n.eg-gh-tip {\n  position: absolute; z-index: 10; pointer-events: none; white-space: nowrap;\n  padding: 5px 8px; border-radius: 6px; border: 1px solid var(--eg-line-2);\n  background: var(--eg-bg); color: var(--eg-ink);\n  box-shadow: 0 6px 18px rgba(17, 22, 31, .16);\n  font: 500 11px/1.3 var(--eg-font); font-variant-numeric: tabular-nums;\n  transform: translate(-50%, calc(-100% - 8px));\n}\n.eg-hist-bar {\n  display: flex; align-items: baseline; justify-content: space-between; gap: 8px;\n  margin: 20px 0 8px; padding: 0 2px;\n}\n.eg-hist-title { font: 650 var(--eg-fs-xs)/1.3 var(--eg-font); letter-spacing: .03em; color: var(--eg-ink-2); }\n.eg-hist-meta { font-size: 11.5px; color: var(--eg-ink-2); font-variant-numeric: tabular-nums; }\n.eg-pager {\n  display: flex; align-items: center; justify-content: center; flex-wrap: wrap; gap: 5px;\n  margin-top: 14px;\n}\n.eg-pagebtn {\n  appearance: none; -webkit-appearance: none;\n  min-width: 28px; height: 28px; padding: 0 8px;\n  border: 1px solid var(--eg-line); border-radius: 7px;\n  background: var(--eg-bg); color: var(--eg-ink-2); cursor: pointer;\n  font: 600 12px/1 var(--eg-font); font-variant-numeric: tabular-nums;\n  transition: border-color var(--eg-dur) ease, background var(--eg-dur) ease, color var(--eg-dur) ease;\n}\n.eg-pagebtn:hover:not(:disabled):not(.active) { border-color: var(--eg-line-2); background: var(--eg-bg-2); color: var(--eg-ink); }\n.eg-pagebtn.active { border-color: var(--eg-accent); background: var(--eg-accent); color: var(--eg-on-accent); }\n.eg-pagebtn:disabled { opacity: .42; cursor: not-allowed; }\n.eg-pagebtn:focus-visible { outline: 2px solid var(--eg-accent); outline-offset: 1px; }\n.eg-page-dots { padding: 0 3px; color: var(--eg-ink-2); font-size: 12px; user-select: none; }\n.eg-hist { display: flex; flex-direction: column; gap: 10px; }\n.eg-hist-day {\n  padding: 13px 15px; border: 1px solid var(--eg-line); border-radius: 12px; background: var(--eg-bg);\n  transition: border-color .25s ease, box-shadow .25s ease;\n}\n.eg-hist-day.is-flash { animation: eg-flash-ring 1.15s var(--eg-ease) both; }\n@keyframes eg-flash-ring {\n  0% { border-color: var(--eg-accent); box-shadow: 0 0 0 3px color-mix(in srgb, var(--eg-accent) 22%, transparent); }\n  70% { border-color: var(--eg-accent); box-shadow: 0 0 0 3px color-mix(in srgb, var(--eg-accent) 12%, transparent); }\n  100% { border-color: var(--eg-line); box-shadow: none; }\n}\n.eg-hist-head { display: flex; align-items: baseline; justify-content: space-between; gap: 8px; margin-bottom: 4px; }\n.eg-hist-date { font: 650 14px/1.3 var(--eg-font); color: var(--eg-ink); }\n.eg-hist-date .wd { margin-left: 6px; font-weight: 500; color: var(--eg-ink-2); font-size: var(--eg-fs-xs); }\n.eg-hist-count { flex: 0 0 auto; color: var(--eg-ink-2); font-size: 11.5px; font-variant-numeric: tabular-nums; }\n.eg-hist-sub { margin: 11px 0 6px; font: 600 11.5px/1 var(--eg-font); color: var(--eg-ink-2); letter-spacing: .02em; }\n.eg-wchips { display: flex; flex-wrap: wrap; gap: 6px; }\n.eg-wchip { display: inline-flex; align-items: baseline; gap: 5px; padding: 3px 9px; border-radius: 999px; background: var(--eg-bg-2); border: 1px solid var(--eg-line); font-size: var(--eg-fs-xs); max-width: 100%; }\n.eg-wchip .w { font-weight: 650; color: var(--eg-ink); }\n.eg-wchip .m { color: var(--eg-ink-2); overflow-wrap: anywhere; }\n.eg-wchip.ok { border-color: color-mix(in srgb, var(--eg-ok) 42%, var(--eg-line)); }\n.eg-wchip.bad { border-color: color-mix(in srgb, var(--eg-bad) 42%, var(--eg-line)); }\n.eg-wchip.is-enter {\n  transform-origin: center bottom;\n  animation: eg-jelly-in .38s cubic-bezier(.22, 1.35, .36, 1) calc(var(--i, 0) * 26ms) both;\n  will-change: transform, opacity;\n}\n@keyframes eg-jelly-in {\n  0%   { opacity: 0; transform: translateY(8px) scale(.76, .72); }\n  52%  { opacity: 1; transform: translateY(-2px) scale(1.06, .95); }\n  76%  { opacity: 1; transform: translateY(.5px) scale(.98, 1.03); }\n  100% { opacity: 1; transform: none; }\n}\n.eg-wchip.is-leave {\n  transform-origin: center top;\n  animation: eg-jelly-out .15s cubic-bezier(.4, 0, 1, 1) calc(var(--ri, 0) * 14ms) both;\n  will-change: transform, opacity;\n}\n@keyframes eg-jelly-out {\n  0%   { opacity: 1; transform: none; }\n  100% { opacity: 0; transform: translateY(-4px) scale(.8, .78); }\n}\n.eg-extra-collapse {\n  display: grid;\n  grid-template-rows: 0fr;\n  transition: grid-template-rows .24s cubic-bezier(.32, 0, .2, 1);\n}\n.eg-extra-collapse.open { grid-template-rows: 1fr; }\n.eg-extra-inner { overflow: hidden; min-height: 0; }\n.eg-extra-wchips { padding: 6px 3px 3px; margin: 0 -3px -3px; }\n.eg-sents { display: flex; flex-direction: column; }\n.eg-extra-sents .eg-sent:first-child { border-top: 1px dashed var(--eg-line); padding-top: 8px; }\n.eg-more {\n  align-self: flex-start; margin: 9px 0 1px; padding: 4px 10px;\n  border: 1px solid var(--eg-line); border-radius: 999px; background: var(--eg-bg);\n  color: var(--eg-ink-2); cursor: pointer; font: 600 var(--eg-fs-xs)/1 var(--eg-font);\n  transition: border-color var(--eg-dur) ease, color var(--eg-dur) ease, background var(--eg-dur) ease, transform .12s ease;\n}\n.eg-more:hover { border-color: var(--eg-line-2); background: var(--eg-bg-2); color: var(--eg-ink); }\n.eg-more:active { transform: scale(.96); }\n.eg-more:focus-visible { outline: 2px solid var(--eg-accent); outline-offset: 1px; }\n.eg-sent { display: flex; gap: 8px; padding: 8px 0; border-top: 1px dashed var(--eg-line); }\n.eg-sent.is-enter {\n  transform-origin: left center;\n  animation: eg-sent-in .32s var(--eg-spring) calc(var(--i, 0) * 38ms) both;\n  will-change: transform, opacity;\n}\n@keyframes eg-sent-in {\n  0%   { opacity: 0; transform: translateY(8px) scale(.96); }\n  65%  { opacity: 1; transform: translateY(-1px) scale(1.01); }\n  100% { opacity: 1; transform: none; }\n}\n.eg-sent.is-leave {\n  transform-origin: left top;\n  animation: eg-sent-out .15s cubic-bezier(.4, 0, 1, 1) calc(var(--ri, 0) * 18ms) both;\n  will-change: transform, opacity;\n}\n@keyframes eg-sent-out {\n  0%   { opacity: 1; transform: none; }\n  100% { opacity: 0; transform: translateY(-5px) scale(.97); }\n}\n.eg-sent:first-child { border-top: none; padding-top: 4px; }\n.eg-sent:last-child { padding-bottom: 2px; }\n.eg-sent .mark { flex: 0 0 auto; width: 14px; font-weight: 700; font-size: var(--eg-fs-sm); line-height: 1.55; }\n.eg-sent.ok .mark { color: var(--eg-ok); }\n.eg-sent.bad .mark { color: var(--eg-bad); }\n.eg-sent .body { flex: 1 1 auto; min-width: 0; }\n.eg-sent .zh { font-size: var(--eg-fs-sm); line-height: 1.55; color: var(--eg-ink); }\n.eg-sent .en { margin-top: 3px; font-family: var(--eg-en); font-size: 13.5px; line-height: 1.55; color: var(--eg-ink-2); overflow-wrap: break-word; }\n.eg-dash-empty { padding: 30px 0; text-align: center; color: var(--eg-ink-2); font-size: var(--eg-fs-sm); line-height: 1.7; }\n.eg-dash-error { margin-top: 10px; color: var(--eg-bad); font-size: var(--eg-fs-xs); }\n\n";

// src/client/styles/weekly.css
var weekly_default = "/* ===== weekly report ===== */\n.eg-dash-subtabs {\n  position: relative;\n  display: inline-flex; align-items: center; gap: 2px; padding: 2px;\n  border-radius: 999px; background: var(--eg-seg-bg); border: 1px solid var(--eg-line);\n}\n.eg-dash-subtab {\n  position: relative; z-index: 1; display: inline-flex; align-items: center; gap: 5px;\n  appearance: none; -webkit-appearance: none;\n  height: 26px; padding: 0 11px; border: none; border-radius: 999px;\n  background: transparent; color: var(--eg-ink-2); cursor: pointer;\n  font: 550 12px/1 var(--eg-font);\n  transition: background var(--eg-dur) ease, color var(--eg-dur) ease;\n}\n.eg-dash-subtab:hover:not(.active) { color: var(--eg-ink); }\n.eg-dash-subtab.active { color: var(--eg-ink); font-weight: 650; }\n.eg-dash-subtabs:not(.has-slider) .eg-dash-subtab.active {\n  background: var(--eg-bg);\n  border: 1px solid var(--eg-seg-thumb-border);\n  box-shadow: var(--eg-seg-thumb-shadow);\n}\n.eg-dash-subtab:focus-visible { outline: 2px solid var(--eg-accent); outline-offset: 1px; }\n.eg-weekly-dot {\n  width: 6px; height: 6px; border-radius: 50%; background: var(--eg-accent); flex: 0 0 auto;\n}\n\n.eg-wk { display: flex; flex-direction: column; gap: 12px; margin-top: 12px; }\n.eg-wk-subbar {\n  display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap;\n  padding: 10px 12px; border: 1px solid var(--eg-line); border-radius: 12px; background: var(--eg-bg);\n}\n.eg-wk-subinfo { min-width: 0; flex: 1 1 auto; }\n.eg-wk-subrow { display: flex; align-items: center; gap: 7px; }\n.eg-wk-status-dot {\n  width: 7px; height: 7px; border-radius: 50%; flex: 0 0 auto;\n  background: var(--eg-ink-2); opacity: .45;\n}\n.eg-wk-status-dot.is-on { background: var(--eg-ok); opacity: 1; }\n.eg-wk-sublabel { font: 600 12px/1.4 var(--eg-font); color: var(--eg-ink); }\n.eg-wk-subactions { display: flex; align-items: center; gap: 9px; flex: 0 0 auto; }\n.eg-wk-genbtn { height: 28px; padding: 0 11px; font-size: 12px; }\n\n.eg-wk-notice {\n  padding: 9px 12px; border-radius: 10px;\n  background: color-mix(in srgb, var(--eg-accent) 7%, var(--eg-bg-2));\n  border: 1px solid color-mix(in srgb, var(--eg-accent) 20%, var(--eg-line));\n  font-size: var(--eg-fs-xs); color: var(--eg-ink);\n}\n\n.eg-wk-archive {\n  display: flex; align-items: center; justify-content: space-between; gap: 8px;\n}\n.eg-wk-pills {\n  display: flex; align-items: center; gap: 6px; overflow-x: auto; scrollbar-width: none; padding: 1px 0;\n}\n.eg-wk-pills::-webkit-scrollbar { display: none; }\n.eg-wk-pill {\n  appearance: none; -webkit-appearance: none;\n  display: inline-flex; align-items: center; gap: 5px; flex: 0 0 auto;\n  height: 26px; padding: 0 10px; border-radius: 999px;\n  border: 1px solid var(--eg-line); background: var(--eg-bg); color: var(--eg-ink-2);\n  font: 600 11.5px/1 var(--eg-font); font-variant-numeric: tabular-nums; cursor: pointer;\n  transition: border-color var(--eg-dur) ease, background var(--eg-dur) ease, color var(--eg-dur) ease;\n}\n.eg-wk-pill:hover:not(.active) { border-color: var(--eg-line-2); color: var(--eg-ink); }\n.eg-wk-pill.active { border-color: var(--eg-accent); background: color-mix(in srgb, var(--eg-accent) 10%, var(--eg-bg)); color: var(--eg-ink); }\n.eg-wk-pill-tag { font-style: normal; font-size: 10px; opacity: .78; }\n.eg-wk-del {\n  appearance: none; -webkit-appearance: none; flex: 0 0 auto;\n  border: 1px solid var(--eg-line); background: var(--eg-bg); color: var(--eg-ink-2);\n  height: 26px; padding: 0 9px; border-radius: 7px; font: 600 11px/1 var(--eg-font); cursor: pointer;\n  transition: border-color var(--eg-dur) ease, background var(--eg-dur) ease, color var(--eg-dur) ease;\n}\n.eg-wk-del:hover:not(:disabled) { border-color: var(--eg-bad); color: var(--eg-bad); }\n.eg-wk-del.is-confirm {\n  border-color: color-mix(in srgb, var(--eg-bad) 45%, transparent);\n  background: color-mix(in srgb, var(--eg-bad) 10%, var(--eg-bg));\n  color: var(--eg-bad);\n}\n.eg-wk-del:disabled { opacity: .45; cursor: not-allowed; }\n\n.eg-wk-empty {\n  padding: 28px 16px; border: 1px dashed var(--eg-line); border-radius: 12px;\n  text-align: center; background: var(--eg-bg);\n}\n.eg-wk-empty-title { font: 700 14px/1.3 var(--eg-font); color: var(--eg-ink); }\n.eg-wk-empty-desc { margin-top: 6px; font-size: var(--eg-fs-xs); color: var(--eg-ink-2); line-height: 1.6; }\n\n.eg-wk-content { display: flex; flex-direction: column; gap: 11px; }\n.eg-wk-hero {\n  padding: 13px 15px; border-radius: 12px;\n  border: 1px solid color-mix(in srgb, var(--eg-accent) 22%, var(--eg-line));\n  background: color-mix(in srgb, var(--eg-accent) 4%, var(--eg-bg));\n}\n.eg-wk-hero-top { display: flex; align-items: center; justify-content: space-between; gap: 8px; }\n.eg-wk-period { font: 600 11.5px/1 var(--eg-font); font-variant-numeric: tabular-nums; color: var(--eg-ink-2); }\n.eg-wk-badge {\n  font: 600 10.5px/1 var(--eg-font); padding: 3px 8px; border-radius: 999px;\n}\n.eg-wk-badge.is-sched { background: color-mix(in srgb, var(--eg-accent) 13%, transparent); color: var(--eg-accent-ink); }\n.eg-wk-badge.is-manual { background: var(--eg-bg-2); color: var(--eg-ink-2); }\n.eg-wk-headline { margin-top: 7px; font: 700 14.5px/1.4 var(--eg-font); color: var(--eg-ink); }\n.eg-wk-summary { margin-top: 6px; font-size: var(--eg-fs-xs); color: var(--eg-ink-2); line-height: 1.6; }\n.eg-wk-fallback-bar {\n  margin-top: 9px; padding: 7px 10px; border-radius: 8px;\n  background: var(--eg-bg-2); border: 1px solid var(--eg-line);\n  display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap;\n  font-size: 11.5px; color: var(--eg-ink-2);\n}\n.eg-wk-enrichbtn {\n  appearance: none; -webkit-appearance: none;\n  border: 1px solid var(--eg-accent); background: var(--eg-accent); color: var(--eg-on-accent);\n  height: 24px; padding: 0 10px; border-radius: 6px; font: 600 11.5px/1 var(--eg-font); cursor: pointer;\n}\n.eg-wk-enrichbtn:disabled { opacity: .55; cursor: not-allowed; }\n\n.eg-wk-kpis { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 8px; }\n@container (max-width: 380px) {\n  .eg-wk-kpis { grid-template-columns: repeat(2, minmax(0, 1fr)); }\n}\n.eg-wk-kpi {\n  padding: 10px 8px; border: 1px solid var(--eg-line); border-radius: 11px; background: var(--eg-bg);\n  text-align: center; display: flex; flex-direction: column; align-items: center; gap: 3px;\n}\n.eg-wk-kpi-label { font-size: 11px; color: var(--eg-ink-2); }\n.eg-wk-kpi-val { font: 700 18px/1.15 var(--eg-font); font-variant-numeric: tabular-nums; color: var(--eg-ink); }\n.eg-wk-kpi-val small { font-size: 11px; font-weight: 500; color: var(--eg-ink-2); margin-left: 2px; }\n.eg-wk-delta {\n  font: 600 10.5px/1 var(--eg-font); font-variant-numeric: tabular-nums;\n  padding: 2px 6px; border-radius: 999px;\n}\n.eg-wk-delta.is-up { color: var(--eg-ok); background: color-mix(in srgb, var(--eg-ok) 11%, transparent); }\n.eg-wk-delta.is-down { color: var(--eg-bad); background: color-mix(in srgb, var(--eg-bad) 10%, transparent); }\n.eg-wk-delta.is-flat { color: var(--eg-ink-2); background: var(--eg-bg-2); }\n\n.eg-wk-chart-card, .eg-wk-card {\n  padding: 12px 14px; border: 1px solid var(--eg-line); border-radius: 12px; background: var(--eg-bg);\n}\n.eg-wk-chart-head, .eg-wk-card-head {\n  display: flex; align-items: baseline; justify-content: space-between; gap: 8px; flex-wrap: wrap;\n}\n.eg-wk-chart-head { font: 650 12px/1.3 var(--eg-font); color: var(--eg-ink); margin-bottom: 10px; }\n.eg-wk-legend { display: inline-flex; align-items: center; gap: 10px; font-size: 11px; font-weight: 500; color: var(--eg-ink-2); }\n.eg-wk-legend span { display: inline-flex; align-items: center; gap: 4px; }\n.eg-wk-legend i { width: 8px; height: 8px; border-radius: 2px; display: inline-block; }\n.eg-wk-legend i.is-word, .eg-wk-seg.is-word { background: var(--eg-accent); }\n.eg-wk-legend i.is-phrase, .eg-wk-seg.is-phrase { background: var(--eg-ok); }\n.eg-wk-legend i.is-coach, .eg-wk-seg.is-coach { background: var(--eg-warn); }\n\n.eg-wk-bars { display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); gap: 6px; align-items: end; }\n.eg-wk-bar-col { display: flex; flex-direction: column; align-items: center; gap: 3px; }\n.eg-wk-bar-track {\n  width: 100%; max-width: 24px; height: 48px; border-radius: 5px;\n  background: var(--eg-bg-2); display: flex; align-items: flex-end; overflow: hidden; padding: 1px;\n}\n.eg-wk-bar-stack {\n  width: 100%; height: 100%; display: flex; flex-direction: column; justify-content: flex-end; gap: 1px;\n}\n.eg-wk-seg { width: 100%; min-height: 2px; border-radius: 2px; }\n.eg-wk-bar-empty { width: 100%; height: 2px; background: var(--eg-line); border-radius: 2px; }\n.eg-wk-bar-val { font: 600 10.5px/1 var(--eg-font); font-variant-numeric: tabular-nums; color: var(--eg-ink-2); }\n.eg-wk-bar-day { font: 500 10px/1 var(--eg-font); font-variant-numeric: tabular-nums; color: var(--eg-ink-2); }\n\n.eg-wk-card-title { font: 700 13.5px/1.3 var(--eg-font); color: var(--eg-ink); }\n.eg-wk-card-meta { font: 600 11.5px/1.3 var(--eg-font); color: var(--eg-ink-2); font-variant-numeric: tabular-nums; }\n\n.eg-wk-bankprog { margin-top: 9px; }\n.eg-wk-bankprog-text {\n  display: flex; justify-content: space-between; gap: 8px;\n  font-size: 11.5px; color: var(--eg-ink-2); margin-bottom: 5px; font-variant-numeric: tabular-nums;\n}\n.eg-wk-progbar {\n  height: 7px; border-radius: 999px;\n  background: color-mix(in srgb, var(--eg-ink) 7%, var(--eg-bg-2));\n  box-shadow: inset 0 0 0 1px var(--eg-line);\n  overflow: hidden; display: flex; gap: 1px;\n}\n.eg-wk-prog-mastered {\n  height: 100%; min-width: 4px; border-radius: 999px; background: var(--eg-ok);\n  transition: width .28s var(--eg-ease);\n}\n.eg-wk-prog-learning {\n  height: 100%; min-width: 4px; border-radius: 999px; background: var(--eg-accent); opacity: .75;\n  transition: width .28s var(--eg-ease);\n}\n\n.eg-wk-subsec { margin-top: 11px; padding-top: 10px; border-top: 1px dashed var(--eg-line); }\n.eg-wk-subhead {\n  display: flex; align-items: center; justify-content: space-between; gap: 8px;\n  font: 600 11.5px/1.3 var(--eg-font); color: var(--eg-ink-2); margin-bottom: 7px;\n}\n.eg-wk-muted { font-weight: 500; font-variant-numeric: tabular-nums; }\n.eg-wk-linkbtn {\n  appearance: none; -webkit-appearance: none; border: none; background: transparent; padding: 0;\n  color: var(--eg-accent-ink); font: 600 11.5px/1 var(--eg-font); cursor: pointer;\n}\n.eg-wk-linkbtn:hover { text-decoration: underline; }\n\n.eg-wk-chips { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 6px; }\n.eg-wk-chip {\n  display: inline-flex; align-items: baseline; gap: 5px; padding: 3px 9px;\n  border-radius: 999px; background: var(--eg-bg-2); border: 1px solid var(--eg-line);\n  font-size: 11.5px; color: var(--eg-ink-2); max-width: 100%;\n}\n.eg-wk-chip b { color: var(--eg-ink); font-weight: 650; }\n.eg-wk-chip em { font-style: normal; font-size: 10.5px; color: var(--eg-ink-2); }\n.eg-wk-chip.is-bad { border-color: color-mix(in srgb, var(--eg-bad) 45%, var(--eg-line)); }\n.eg-wk-chip.is-copy { cursor: pointer; transition: border-color var(--eg-dur) ease; }\n.eg-wk-chip.is-copy:hover { border-color: var(--eg-accent); }\n\n.eg-wk-forecast { display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); gap: 5px; }\n.eg-wk-fc-col { display: flex; flex-direction: column; align-items: center; gap: 3px; font-size: 10.5px; color: var(--eg-ink-2); font-variant-numeric: tabular-nums; }\n.eg-wk-fc-track {\n  width: 100%; max-width: 22px; height: 24px; border-radius: 4px; background: var(--eg-bg-2);\n  display: flex; align-items: flex-end; overflow: hidden;\n}\n.eg-wk-fc-fill { width: 100%; background: color-mix(in srgb, var(--eg-warn) 82%, var(--eg-bg)); border-radius: 3px; }\n\n.eg-wk-buckets { margin-top: 9px; }\n.eg-wk-bucket-bar { height: 7px; border-radius: 999px; overflow: hidden; display: flex; background: var(--eg-bg-2); }\n.eg-wk-bucket-bar .is-high { background: var(--eg-ok); }\n.eg-wk-bucket-bar .is-mid { background: var(--eg-accent); }\n.eg-wk-bucket-bar .is-low { background: var(--eg-bad); }\n.eg-wk-bucket-labels {\n  display: flex; align-items: center; gap: 12px; flex-wrap: wrap;\n  margin-top: 5px; font-size: 11px; color: var(--eg-ink-2); font-variant-numeric: tabular-nums;\n}\n\n.eg-wk-toggle-samples {\n  width: 100%; display: flex; align-items: center; justify-content: space-between;\n  border: none; background: transparent; padding: 0; cursor: pointer;\n  font: 600 11.5px/1.3 var(--eg-font); color: var(--eg-ink-2);\n}\n.eg-wk-toggle-samples:hover { color: var(--eg-ink); }\n.eg-wk-caret { display: inline-block; transition: transform .22s var(--eg-ease); }\n.eg-wk-caret.open { transform: rotate(90deg); }\n.eg-wk-samples { display: flex; flex-direction: column; gap: 7px; margin-top: 8px; }\n.eg-wk-sample {\n  padding: 8px 10px; border-radius: 8px; background: var(--eg-bg-2); border: 1px solid var(--eg-line);\n  font-size: 11.5px; line-height: 1.5;\n}\n.eg-wk-sample-head { display: flex; align-items: baseline; justify-content: space-between; gap: 8px; }\n.eg-wk-sample-zh { font-weight: 600; color: var(--eg-ink); }\n.eg-wk-score { font-weight: 700; color: var(--eg-warn-strong); flex: 0 0 auto; font-variant-numeric: tabular-nums; }\n.eg-wk-score.is-low { color: var(--eg-bad); }\n.eg-wk-sample-ans { margin-top: 3px; color: var(--eg-ink-2); }\n.eg-wk-sample-ref { margin-top: 2px; font-family: var(--eg-en); color: var(--eg-ink); }\n\n.eg-wk-asr-list { display: flex; flex-direction: column; gap: 5px; }\n.eg-wk-asr-item {\n  padding: 6px 9px; border-radius: 8px; background: var(--eg-bg-2); font-size: 11.5px; color: var(--eg-ink);\n}\n\n.eg-wk-insight {\n  margin-top: 10px; padding: 8px 10px; border-radius: 8px;\n  background: color-mix(in srgb, var(--eg-accent) 6%, var(--eg-bg-2));\n  font-size: 12px; color: var(--eg-ink); line-height: 1.55;\n}\n.eg-wk-empty-inline { margin-top: 8px; font-size: 11.5px; color: var(--eg-ink-2); line-height: 1.55; }\n\n.eg-wk-patterns { display: flex; flex-direction: column; gap: 8px; }\n.eg-wk-pattern {\n  padding: 9px 11px; border-radius: 9px; background: var(--eg-bg-2); border: 1px solid var(--eg-line);\n}\n.eg-wk-pattern-top { display: flex; align-items: center; justify-content: space-between; gap: 8px; }\n.eg-wk-pattern-tag { font: 650 12.5px/1.3 var(--eg-font); color: var(--eg-ink); }\n.eg-wk-src {\n  font: 600 10.5px/1 var(--eg-font); padding: 2px 7px; border-radius: 999px;\n  background: var(--eg-bg); border: 1px solid var(--eg-line); color: var(--eg-ink-2);\n}\n.eg-wk-pattern-detail { margin-top: 4px; font-size: 12px; color: var(--eg-ink-2); line-height: 1.5; }\n.eg-wk-pattern-ex { margin-top: 4px; font-size: 11.5px; font-family: var(--eg-en); color: var(--eg-ink); }\n\n.eg-wk-exprs { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 7px; }\n@container (max-width: 380px) {\n  .eg-wk-exprs { grid-template-columns: 1fr; }\n}\n.eg-wk-expr {\n  appearance: none; -webkit-appearance: none; text-align: left;\n  padding: 8px 10px; border-radius: 9px; border: 1px solid var(--eg-line); background: var(--eg-bg-2);\n  cursor: pointer; transition: border-color var(--eg-dur) ease;\n}\n.eg-wk-expr:hover { border-color: var(--eg-accent); }\n.eg-wk-expr-top { display: flex; align-items: baseline; justify-content: space-between; gap: 6px; }\n.eg-wk-expr-en { font: 650 12.5px/1.3 var(--eg-en); color: var(--eg-ink); }\n.eg-wk-expr-copy { font-size: 10.5px; color: var(--eg-accent-ink); flex: 0 0 auto; }\n.eg-wk-expr-zh { margin-top: 2px; font-size: 11.5px; color: var(--eg-ink-2); }\n.eg-wk-expr-note { margin-top: 3px; font-size: 11px; color: var(--eg-ink-2); opacity: .9; }\n\n.eg-wk-plan { display: flex; flex-direction: column; gap: 8px; }\n.eg-wk-plan-item { display: flex; align-items: flex-start; gap: 9px; }\n.eg-wk-plan-num {\n  width: 20px; height: 20px; border-radius: 50%; flex: 0 0 auto;\n  background: var(--eg-accent); color: var(--eg-on-accent);\n  display: inline-flex; align-items: center; justify-content: center;\n  font: 700 11px/1 var(--eg-font); margin-top: 1px;\n}\n.eg-wk-plan-body { min-width: 0; flex: 1 1 auto; }\n.eg-wk-plan-title { font: 650 12.5px/1.35 var(--eg-font); color: var(--eg-ink); }\n.eg-wk-plan-detail { margin-top: 2px; font-size: 11.5px; color: var(--eg-ink-2); line-height: 1.5; }\n";

// src/client/styles/tts.css
var tts_default = "/* ===== TTS pronunciation & audio learning controls ===== */\n.eg-spk {\n  appearance: none;\n  -webkit-appearance: none;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 4px;\n  border: 1px solid transparent;\n  background: transparent;\n  color: var(--eg-ink-2);\n  font: 600 11px/1 var(--eg-font);\n  cursor: pointer;\n  flex: 0 0 auto;\n  vertical-align: middle;\n  transition: background var(--eg-dur) ease, border-color var(--eg-dur) ease, color var(--eg-dur) ease, transform .12s ease;\n}\n.eg-spk:hover {\n  background: var(--eg-bg-2);\n  border-color: var(--eg-line);\n  color: var(--eg-ink);\n}\n.eg-spk:active { transform: scale(.94); }\n.eg-spk:focus-visible { outline: 2px solid var(--eg-accent); outline-offset: 1px; }\n\n.eg-spk-icon {\n  width: 24px;\n  height: 24px;\n  padding: 0;\n  border-radius: 7px;\n}\n.eg-spk-mini {\n  width: 18px;\n  height: 18px;\n  padding: 0;\n  border-radius: 5px;\n}\n.eg-spk-pill {\n  height: 22px;\n  padding: 0 8px;\n  border-radius: 6px;\n  border-color: var(--eg-line);\n  background: var(--eg-bg);\n}\n.eg-spk-pill:hover {\n  background: var(--eg-bg-2);\n  border-color: var(--eg-line-2);\n}\n\n.eg-spk.is-loading,\n.eg-spk.is-playing {\n  color: var(--eg-accent-ink);\n  border-color: color-mix(in srgb, var(--eg-accent) 32%, var(--eg-line));\n  background: color-mix(in srgb, var(--eg-accent) 10%, var(--eg-bg));\n}\n.eg-spk.is-error {\n  color: var(--eg-bad);\n  border-color: color-mix(in srgb, var(--eg-bad) 32%, var(--eg-line));\n  background: color-mix(in srgb, var(--eg-bad) 8%, var(--eg-bg));\n}\n\n.eg-spk-spin {\n  width: 11px;\n  height: 11px;\n  border-width: 1.5px;\n}\n.eg-spk-svg {\n  display: block;\n  flex: 0 0 auto;\n}\n.eg-spk-svg.is-playing .eg-spk-w1 {\n  animation: eg-spk-wave 1.05s ease-in-out infinite;\n}\n.eg-spk-svg.is-playing .eg-spk-w2 {\n  animation: eg-spk-wave 1.05s ease-in-out .22s infinite;\n}\n@keyframes eg-spk-wave {\n  0%, 100% { opacity: .28; }\n  50% { opacity: 1; }\n}\n\n/* 留出静音按钮的宽度，默认面板仍能看到「设置」。 */\n.eg-head:has(.eg-head-mute) .eg-tab { padding-inline: 4px; }\n.eg-head:has(.eg-tab-badge) .eg-tab { padding-inline: 3px; }\n.eg-head:has(.eg-tab-badge) .eg-tabs { gap: 0; }\n/* 面板顶栏静音快捷按钮（与关闭按钮对称） */\n.eg-head-right {\n  gap: 2px;\n}\n.eg-head-mute {\n  appearance: none;\n  -webkit-appearance: none;\n  width: 26px;\n  height: 26px;\n  border: none;\n  border-radius: 7px;\n  background: transparent;\n  color: var(--eg-ink-2);\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  cursor: pointer;\n  transition: background var(--eg-dur) ease, color var(--eg-dur) ease;\n}\n.eg-head-mute:hover {\n  background: var(--eg-bg-2);\n  color: var(--eg-ink);\n}\n.eg-head-mute.is-muted {\n  color: var(--eg-ink-2);\n  opacity: .56;\n}\n.eg-head-mute.is-muted:hover {\n  opacity: 1;\n}\n.eg-head-mute:focus-visible {\n  outline: 2px solid var(--eg-accent);\n  outline-offset: 1px;\n}\n\n/* 音标 / 通俗拼读胶囊可点击发声 */\n.eg-phonetic-btn {\n  appearance: none;\n  -webkit-appearance: none;\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  padding: 2px 7px 2px 4px;\n  border-radius: 7px;\n  border: 1px solid transparent;\n  background: transparent;\n  color: var(--eg-ink-2);\n  font: inherit;\n  cursor: pointer;\n  transition: background var(--eg-dur) ease, border-color var(--eg-dur) ease, color var(--eg-dur) ease;\n}\n.eg-phonetic-btn:hover {\n  background: var(--eg-bg-2);\n  border-color: var(--eg-line);\n  color: var(--eg-ink);\n}\n.eg-phonetic-btn:hover .eg-phonetic-ipa,\n.eg-phonetic-btn:hover .eg-respell-word {\n  color: var(--eg-ink);\n}\n.eg-phonetic-btn.is-playing,\n.eg-phonetic-btn.is-loading {\n  background: color-mix(in srgb, var(--eg-accent) 9%, var(--eg-bg-2));\n  border-color: color-mix(in srgb, var(--eg-accent) 30%, var(--eg-line));\n  color: var(--eg-accent-ink);\n}\n.eg-phonetic-btn:focus-visible {\n  outline: 2px solid var(--eg-accent);\n  outline-offset: 1px;\n}\n.eg-phonetic-btn .eg-spk-svg {\n  opacity: .62;\n  transition: opacity var(--eg-dur) ease, color var(--eg-dur) ease;\n}\n.eg-phonetic-btn:hover .eg-spk-svg,\n.eg-phonetic-btn.is-playing .eg-spk-svg {\n  opacity: 1;\n  color: var(--eg-accent-ink);\n}\n\n@container (max-width: 340px) {\n  .eg-word .eg-phonetics { gap: 4px 5px; }\n  .eg-phonetic-btn { padding-inline: 2px; gap: 4px; }\n  .eg-word .eg-eg.done { padding-inline: 9px; }\n}\n/* 单词听写按钮与例句发声行 */\n.eg-word-listen {\n  margin-left: 2px;\n}\n.eg-eg-en-row {\n  display: inline-flex;\n  align-items: flex-start;\n  justify-content: center;\n  gap: 4px;\n  max-width: 100%;\n}\n.eg-eg-spk {\n  position: relative;\n  top: 2px;\n}\n\n/* 口语伴随 / 短语反馈 / 语块 / 文章内联发声布局 */\n.eg-coach-box-right {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n}\n.eg-coach-box-btns {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n}\n.eg-coach-casual-head {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 6px;\n  margin-bottom: 3px;\n}\n.eg-coach-casual-head .eg-coach-lbl {\n  margin-bottom: 0;\n}\n.eg-fb-head-actions {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n}\n.eg-hl-chip.is-speakable {\n  cursor: pointer;\n  transition: border-color var(--eg-dur) ease, background var(--eg-dur) ease;\n}\n.eg-hl-chip.is-speakable:hover {\n  border-color: var(--eg-line-2);\n  background: var(--eg-bg-2);\n}\n.eg-hl-chip.is-speakable.is-playing {\n  border-color: color-mix(in srgb, var(--eg-accent) 36%, var(--eg-line));\n  background: color-mix(in srgb, var(--eg-accent) 8%, var(--eg-bg));\n}\n.eg-chunk-sentence-row {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n}\n.eg-chunk-alt-head {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 6px;\n}\n.eg-rmeta-actions {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  flex: 0 0 auto;\n}\n.eg-rslot-zh .eg-rslot-spk {\n  margin-left: 7px;\n  vertical-align: 1px;\n  height: 20px;\n  padding: 0 7px;\n  border-radius: 999px;\n  font-size: 11px;\n}\n.eg-rpop-actions {\n  display: inline-flex;\n  align-items: center;\n  gap: 2px;\n  flex: 0 0 auto;\n}\n.eg-wchip.is-speakable {\n  cursor: pointer;\n}\n.eg-wchip.is-speakable:hover {\n  border-color: var(--eg-line-2);\n}\n.eg-sent-en-row {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 6px;\n}\n\n/* 设置页：发音示例试听与语音缓存行 */\n.eg-tts-sub-block {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n}\n.eg-tts-sub-block .eg-phonetic-mode-list {\n  margin-top: 0;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: 5px;\n}\n.eg-tts-sub-block .eg-phonetic-mode-list:has(> :nth-child(2):last-child) { grid-template-columns: repeat(2, minmax(0, 1fr)); }\n@container (max-width: 242px) {\n  .eg-tts-sub-block .eg-phonetic-mode-list:not(:has(> :nth-child(2):last-child)) { grid-template-columns: 1fr; }\n}\n.eg-tts-sub-block .eg-effort-btn { min-height: 34px; padding-inline: 4px; }\n.eg-tts-sub-block .eg-effort-head { flex-wrap: wrap; gap: 5px; }\n.eg-tts-sub-block + .eg-tts-sub-block {\n  padding-top: 9px;\n  border-top: 1px dashed var(--eg-line);\n}\n.eg-tts-cache-row {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 10px;\n  padding-top: 12px;\n  margin-top: 12px;\n  border-top: 1px dashed var(--eg-line);\n}\n";

// src/client/styles/lookup.css
var lookup_default = "/* ===== 浮窗内统一查词卡（LookupPopover） ===== */\n.eg-lpop {\n  position: absolute;\n  z-index: 30;\n  max-width: calc(100% - 16px);\n  padding: 10px 12px 11px;\n  border-radius: 12px;\n  background: var(--eg-bg);\n  border: 1px solid var(--eg-line-2);\n  box-shadow: var(--eg-shadow);\n  color: var(--eg-ink);\n  opacity: 0;\n  pointer-events: none;\n  transition: opacity .13s var(--eg-ease);\n  user-select: text;\n  -webkit-user-select: text;\n}\n\n.eg-lpop.is-placed {\n  opacity: 1;\n  pointer-events: auto;\n  animation: eg-lpop-in .16s var(--eg-spring) both;\n}\n\n@keyframes eg-lpop-in {\n  from { opacity: 0; transform: translateY(4px) scale(.97); }\n  to { opacity: 1; transform: none; }\n}\n\n.eg-lpop-arrow {\n  position: absolute;\n  width: 10px;\n  height: 10px;\n  background: var(--eg-bg);\n  border-left: 1px solid var(--eg-line-2);\n  border-top: 1px solid var(--eg-line-2);\n  transform: translateX(-50%) rotate(45deg);\n  pointer-events: none;\n}\n\n.eg-lpop.is-below .eg-lpop-arrow {\n  top: -6px;\n}\n\n.eg-lpop.is-above .eg-lpop-arrow {\n  bottom: -6px;\n  transform: translateX(-50%) rotate(225deg);\n}\n\n.eg-lpop-head {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 8px;\n}\n\n.eg-lpop-word-wrap {\n  display: flex;\n  align-items: baseline;\n  flex-wrap: wrap;\n  gap: 6px;\n  min-width: 0;\n  flex: 1 1 auto;\n}\n\n.eg-lpop-word {\n  font-family: var(--eg-en);\n  font-size: 16px;\n  font-weight: 650;\n  line-height: 1.25;\n  letter-spacing: -0.01em;\n  color: var(--eg-ink);\n  overflow-wrap: anywhere;\n}\n\n.eg-lpop-lemma {\n  font-family: var(--eg-en);\n  font-size: 12px;\n  font-weight: 500;\n  color: var(--eg-ink-2);\n  white-space: nowrap;\n}\n\n.eg-lpop-actions {\n  display: inline-flex;\n  align-items: center;\n  gap: 2px;\n  flex: 0 0 auto;\n  margin-top: -2px;\n  margin-right: -4px;\n}\n\n.eg-lpop-close {\n  appearance: none;\n  -webkit-appearance: none;\n  width: 22px;\n  height: 22px;\n  border: none;\n  border-radius: 6px;\n  background: transparent;\n  color: var(--eg-ink-2);\n  font-size: 14px;\n  line-height: 1;\n  cursor: pointer;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  transition: background var(--eg-dur) ease, color var(--eg-dur) ease;\n}\n\n.eg-lpop-close:hover {\n  background: var(--eg-bg-2);\n  color: var(--eg-ink);\n}\n\n.eg-lpop-phonetics {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 6px;\n  margin-top: 6px;\n}\n\n.eg-lpop-phonetics .eg-phonetic-btn {\n  padding: 2px 7px;\n  font-size: 11.5px;\n}\n\n.eg-lpop-meta {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  margin-top: 6px;\n  font-size: 11.5px;\n  color: var(--eg-ink-2);\n}\n\n.eg-lpop-pos {\n  font-weight: 600;\n}\n\n.eg-lpop-src {\n  padding: 1px 6px;\n  border-radius: 999px;\n  background: var(--eg-bg-2);\n  border: 1px solid var(--eg-line);\n  color: var(--eg-ink-2);\n  font-size: 10.5px;\n  font-weight: 500;\n}\n\n.eg-lpop-body {\n  margin-top: 7px;\n}\n\n.eg-lpop-meaning {\n  font-size: 13px;\n  line-height: 1.5;\n  color: var(--eg-ink);\n  overflow-wrap: anywhere;\n}\n\n.eg-lpop-status {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  margin-top: 4px;\n  font-size: 12px;\n  color: var(--eg-ink-2);\n}\n\n.eg-lpop-status .eg-spin {\n  width: 12px;\n  height: 12px;\n  border-width: 1.8px;\n}\n\n.eg-lpop-err {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n  margin-top: 4px;\n  font-size: 12px;\n  color: var(--eg-bad);\n}\n\n.eg-lpop-empty {\n  font-size: 12.5px;\n  color: var(--eg-ink-2);\n}\n\n.eg-lpop-note {\n  margin-top: 5px;\n  font-size: 12px;\n  line-height: 1.45;\n  color: var(--eg-ink-2);\n}\n\n.eg-lpop-foot {\n  margin-top: 8px;\n  padding-top: 7px;\n  border-top: 1px solid var(--eg-line);\n  display: flex;\n  justify-content: flex-end;\n}\n\n.eg-lpop-ctx-btn,\n.eg-lpop-link {\n  appearance: none;\n  -webkit-appearance: none;\n  border: none;\n  background: transparent;\n  padding: 2px 4px;\n  border-radius: 5px;\n  color: var(--eg-accent);\n  font: 600 11.5px/1.3 var(--eg-font);\n  cursor: pointer;\n  transition: background var(--eg-dur) ease, color var(--eg-dur) ease;\n}\n\n.eg-lpop-ctx-btn:hover,\n.eg-lpop-link:hover {\n  background: var(--eg-accent-soft);\n}\n\n.eg-lpop-ctx {\n  margin-top: 8px;\n  padding-top: 7px;\n  border-top: 1px solid var(--eg-line);\n}\n\n.eg-lpop-ctx-meaning {\n  font-size: 12.5px;\n  line-height: 1.48;\n  color: var(--eg-ink);\n}\n";

// src/client/styles/reduced-motion.css
var reduced_motion_default = "@media (prefers-reduced-motion: reduce) {\n  .eg-root, .eg-root *, .eg-root *::before, .eg-root *::after,\n  .eg-panel, .eg-panel *, .eg-panel *::before, .eg-panel *::after {\n    animation-duration: 0.01ms !important;\n    animation-iteration-count: 1 !important;\n    transition-duration: 0.01ms !important;\n    scroll-behavior: auto !important;\n  }\n  .eg-spin,\n  .eg-btn.primary.is-loading::after {\n    animation-duration: 1.8s !important;\n    animation-iteration-count: infinite !important;\n  }\n  .eg-confetti { display: none !important; }\n}\n";

// src/client/core/style.js
var STYLE_ID = "eg-dock-style";
var CSS = [
  tokens_default,
  shell_default,
  phrase_default,
  report_default,
  word_default,
  coach_default,
  settings_default,
  dashboard_default,
  weekly_default,
  tts_default,
  lookup_default,
  reduced_motion_default
].join("\n");
var styleRefCount = 0;
function useStyle() {
  (0, import_react.useEffect)(() => {
    styleRefCount += 1;
    let el = document.getElementById(STYLE_ID);
    if (el) {
      if (el.textContent !== CSS) el.textContent = CSS;
    } else {
      el = document.createElement("style");
      el.id = STYLE_ID;
      el.textContent = CSS;
      document.head.appendChild(el);
    }
    return () => {
      styleRefCount = Math.max(0, styleRefCount - 1);
      if (styleRefCount === 0) {
        const node = document.getElementById(STYLE_ID);
        if (node) node.remove();
      }
    };
  }, []);
}

// src/client/core/store.js
var import_react2 = require("react");

// src/shared/constants.js
var REPORT_LEVELS = [
  { id: "A1", label: "A1", desc: "入门", detail: "约小学至初中水平 · 简短句式与日常基础词汇，适合零基础起步" },
  { id: "A2", label: "A2", desc: "基础", detail: "约初中至高中入门 · 常见生活话题与直白表达，轻松建立阅读语感" },
  { id: "B1", label: "B1", desc: "进阶", detail: "约高考 / 大学四级（CET-4）· 清晰自然的实用表达，日常与职场阅读主力" },
  { id: "B2", label: "B2", desc: "熟练", detail: "约大学六级（CET-6）/ 雅思 6.0–6.5 · 句式更丰富，流畅阅读技术博客与行业资讯" },
  { id: "C1", label: "C1", desc: "高级", detail: "约雅思 7.0–7.5 / 托福 95+ · 地道外刊文风，含精准词汇与复杂长难句" },
  { id: "C2", label: "C2", desc: "精通", detail: "约雅思 8.0+ / 母语外刊水准 · 细腻修辞、高阶词汇与深度评论风格" }
];
var FSRS_RETENTIONS = [
  { id: 0.85, label: "85%", desc: "轻松", detail: "复习间隔更长、每日复习负担最轻，适合长期泛背积累" },
  { id: 0.9, label: "90%", desc: "均衡", detail: "FSRS 官方推荐默认值，在记忆牢固度与复习量之间取得最佳平衡" },
  { id: 0.93, label: "93%", desc: "强化", detail: "复习频率适度提高、遗忘率更低，适合四六级 / 雅思 / 托福备考" },
  { id: 0.95, label: "95%", desc: "极致", detail: "高频巩固以维持极高记住率，适合考前冲刺（每日复习量明显增加）" }
];
var REASONING_EFFORTS = [
  { id: "off", label: "关闭", desc: "极速", detail: "关闭思考过程，生成文章、出题与讲解响应最快（推荐）" },
  { id: "low", label: "低", desc: "轻量", detail: "少量思考，在保持较快响应的同时略微提升表达准确度" },
  { id: "medium", label: "中", desc: "均衡", detail: "适度思考，兼顾响应速度与句式、译文及讲解质量" },
  { id: "high", label: "高", desc: "深度", detail: "深度思考，表达更细腻严谨，但等待时间会明显变长" },
  { id: "auto", label: "跟随", desc: "默认", detail: "不覆盖思考强度，跟随 DSH 当前默认模型的思考设置" }
];
var PHONETIC_MODES = [
  { id: "ipa", label: "国际音标", desc: "经典", detail: "仅展示英 / 美国际音标（IPA），保持简洁紧凑" },
  { id: "both", label: "双显", desc: "音标 + 拼读", detail: "同时展示国际音标与通俗拼读（英美读法相同时自动合并），无声认读并逐步熟悉音标" },
  { id: "respelling", label: "通俗拼读", desc: "零门槛", detail: "按汉语拼音习惯分音节与大写重音标示读法（如 e-KA-me-deit），不懂音标也能直接读准" }
];
var LIVE_COACH_MODES = [
  { id: "both", label: "双语自动", desc: "推荐", detail: "发中文自动示范地道口语英文，发英文实时评分、改写并附中文回译核对" },
  { id: "zh2en", label: "仅中译英", desc: "中文示范", detail: "仅在发送中文工作指令时，后台给出地道英文口语表达" },
  { id: "en2zh", label: "仅英译中", desc: "英文评分", detail: "仅在发送英文指令（含语音输入）时，后台评分、改写并回译中文核对" }
];
var TTS_ACCENTS = [
  { id: "us", label: "美音", desc: "推荐", detail: "美式英语神经网络发音（Jenny），职场沟通与日常听力最常见" },
  { id: "uk", label: "英音", desc: "英伦", detail: "英式英语神经网络发音（Sonia），适合雅思备考或偏爱英伦腔" }
];
var TTS_RATES = [
  { id: "slow", label: "0.8×", desc: "跟读", detail: "放慢语速、清晰咬字，适合模仿重读与连读节奏" },
  { id: "normal", label: "1.0×", desc: "标准", detail: "自然母语语速，兼顾听辨效率与真实语感（推荐）" },
  { id: "fast", label: "1.15×", desc: "进阶", detail: "偏快语速，强化会议对话与外刊听力反应" }
];
var TTS_AUTO_MODES = [
  { id: "off", label: "手动", detail: "点喇叭或按 Alt+S 跟读。" },
  { id: "after", label: "答后跟读", detail: "拼对或首次展开答案时跟读。" },
  { id: "before", label: "出题听写", detail: "新题出现时播放，听完再拼写。" }
];
var TTS_WORD_CONTENT = [
  { id: "word", label: "只读单词" },
  { id: "sentence", label: "读整句" }
];
var WORD_LEARNING_MODES = [
  { id: "progressive", label: "循序渐进", detail: "先看新词，补全字母，隔两题再默写。" },
  { id: "preview", label: "先学后练", detail: "看完新词，立即默写。" },
  { id: "test", label: "直接测试", detail: "不看学习卡，直接拼写。" }
];
var DEFAULT_SETTINGS = {
  confetti: true,
  topicId: "ai",
  customTopics: [],
  bankLink: true,
  bankRetries: 1,
  sessionLink: false,
  reportLevel: "B1",
  fsrsRetention: 0.9,
  reasoningEffort: "off",
  phoneticMode: "ipa",
  liveCoach: false,
  liveCoachMode: "both",
  weeklyReport: false,
  wordFirstLetterHint: false,
  wordAutoExpandMorpheme: false,
  wordLearningMode: "progressive",
  ttsEnabled: true,
  ttsAccent: "us",
  ttsRate: "normal",
  ttsAutoWord: "after",
  ttsWordContent: "word",
  ttsOnCorrect: true
};
var CLEANUP_RANGES = [
  { id: "7d", label: "7 天前", days: 7 },
  { id: "30d", label: "30 天前", days: 30 },
  { id: "90d", label: "90 天前", days: 90 },
  { id: "365d", label: "一年前", days: 365 },
  { id: "all", label: "全部记录", days: null }
];

// src/client/core/api.js
var API = "/api/english-gym";
async function api(path, options) {
  const res = await fetch(API + path, {
    headers: { "content-type": "application/json" },
    ...options || {}
  });
  let data = null;
  try {
    data = await res.json();
  } catch {
    data = {};
  }
  if (!res.ok) {
    const message = data && data.error || "HTTP " + res.status;
    const error = new Error(message);
    error.status = res.status;
    throw error;
  }
  return data;
}
async function apiStream(path, { method = "POST", body, signal, onEvent } = {}) {
  const res = await fetch(API + path, {
    method,
    headers: {
      "content-type": "application/json",
      accept: "text/event-stream"
    },
    body,
    signal
  });
  if (!res.ok) {
    let data = null;
    try {
      data = await res.json();
    } catch {
      data = {};
    }
    const message = data && data.error || "HTTP " + res.status;
    const error = new Error(message);
    error.status = res.status;
    throw error;
  }
  const contentType = res.headers && res.headers.get && res.headers.get("content-type") || "";
  if (!contentType.includes("text/event-stream") || !res.body || typeof res.body.getReader !== "function") {
    let data = null;
    try {
      data = await res.json();
    } catch {
      data = {};
    }
    if (typeof onEvent === "function") onEvent("done", data);
    return data;
  }
  const reader = res.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";
  let finalData = null;
  let hasDone = false;
  let streamError = null;
  const dispatchBlock = (block) => {
    const trimmed = block.trim();
    if (!trimmed) return;
    let eventName = "message";
    const dataLines = [];
    for (const line of trimmed.split("\n")) {
      if (!line || line.startsWith(":")) continue;
      if (line.startsWith("event:")) {
        eventName = line.slice(6).trim();
      } else if (line.startsWith("data:")) {
        dataLines.push(line.slice(5).trimStart());
      }
    }
    if (!dataLines.length) return;
    const rawData = dataLines.join("\n");
    let parsed = rawData;
    try {
      parsed = JSON.parse(rawData);
    } catch {
    }
    if (eventName === "error") {
      streamError = new Error(parsed && parsed.error || "流式出题失败");
    } else if (eventName === "done") {
      hasDone = true;
      finalData = parsed;
    }
    if (typeof onEvent === "function") onEvent(eventName, parsed);
  };
  try {
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      if (value) {
        buffer = (buffer + decoder.decode(value, { stream: true })).replace(/\r\n/g, "\n");
        let sep = buffer.indexOf("\n\n");
        while (sep >= 0) {
          const block = buffer.slice(0, sep);
          buffer = buffer.slice(sep + 2);
          dispatchBlock(block);
          sep = buffer.indexOf("\n\n");
        }
      }
    }
    const rest = decoder.decode();
    if (rest) buffer = (buffer + rest).replace(/\r\n/g, "\n");
    if (buffer.trim()) {
      for (const block of buffer.split("\n\n")) {
        dispatchBlock(block);
      }
    }
  } finally {
    if (typeof reader.releaseLock === "function") {
      try {
        reader.releaseLock();
      } catch {
      }
    }
  }
  if (streamError) throw streamError;
  if (!hasDone) throw new Error("流式响应意外中断");
  return finalData;
}

// src/client/core/store.js
var statsReqSeq = 0;
var store = {
  open: false,
  stats: null,
  sessionId: "",
  wordModeRequest: null,
  openCoachRequest: null,
  openWeeklyRequest: null,
  coach: { analyzing: false, unread: 0, latest: null, rev: 0 },
  weekly: {
    enabled: false,
    generating: false,
    unread: 0,
    scheduleId: "",
    dshStatus: "off",
    weekday: null,
    time: "",
    timeZone: "",
    anchorAt: null,
    lastDeliveryAt: null,
    latest: null,
    rev: 0
  },
  settings: { ...DEFAULT_SETTINGS },
  ttsReady: false,
  burst: 0,
  dataRev: 0,
  wordBankRev: 0,
  listeners: /* @__PURE__ */ new Set(),
  emit() {
    for (const l of Array.from(this.listeners)) l();
  },
  subscribe(l) {
    this.listeners.add(l);
    return () => this.listeners.delete(l);
  },
  setOpen(v) {
    this.open = v;
    this.emit();
  },
  toggle() {
    this.setOpen(!this.open);
  },
  openWordReview() {
    this.open = true;
    this.wordModeRequest = { mode: "review", tick: Date.now() };
    this.emit();
  },
  openCoach() {
    this.open = true;
    this.openCoachRequest = { tick: Date.now() };
    this.emit();
  },
  openWeekly() {
    this.open = true;
    this.openWeeklyRequest = { tick: Date.now() };
    this.emit();
  },
  setCoach(patch) {
    if (!patch || typeof patch !== "object") return;
    this.coach = { ...this.coach, ...patch };
    this.emit();
  },
  bumpCoachRev() {
    this.coach = { ...this.coach, rev: (this.coach.rev || 0) + 1 };
    this.emit();
  },
  setWeekly(patch) {
    if (!patch || typeof patch !== "object") return;
    this.weekly = { ...this.weekly, ...patch };
    if (typeof patch.enabled === "boolean") {
      this.settings = { ...this.settings, weeklyReport: patch.enabled };
    }
    this.emit();
  },
  bumpWeeklyRev() {
    this.weekly = { ...this.weekly, rev: (this.weekly.rev || 0) + 1 };
    this.emit();
  },
  notifyDataCleared() {
    this.dataRev += 1;
    this.emit();
  },
  notifyWordBankChanged() {
    this.wordBankRev += 1;
    this.emit();
  },
  setStats(s, { syncCoach = false } = {}) {
    this.stats = s;
    if (s && s.word && typeof s.word.firstLetterHint === "boolean") {
      this.settings = {
        ...this.settings,
        wordFirstLetterHint: s.word.firstLetterHint
      };
    }
    if (typeof s?.word?.autoExpandMorpheme === "boolean") {
      this.settings = { ...this.settings, wordAutoExpandMorpheme: s.word.autoExpandMorpheme };
    }
    if (s && s.tts && typeof s.tts === "object") {
      if (typeof s.tts.enabled === "boolean" && typeof s.tts.onCorrect === "boolean") this.ttsReady = true;
      this.settings = {
        ...this.settings,
        ttsEnabled: s.tts.enabled !== false,
        ttsAccent: s.tts.accent || this.settings.ttsAccent,
        ttsRate: s.tts.rate || this.settings.ttsRate,
        ttsAutoWord: s.tts.autoWord || this.settings.ttsAutoWord,
        ttsWordContent: s.tts.wordContent || this.settings.ttsWordContent,
        ttsOnCorrect: s.tts.onCorrect ?? this.settings.ttsOnCorrect
      };
    }
    if (s && s.coach && typeof s.coach === "object") {
      this.settings = {
        ...this.settings,
        liveCoach: Boolean(s.coach.enabled),
        liveCoachMode: s.coach.mode || this.settings.liveCoachMode
      };
      if (!this.sessionId || syncCoach) {
        this.coach = {
          ...this.coach,
          unread: Number(s.coach.unread) || 0,
          latest: s.coach.latest !== void 0 ? s.coach.latest : this.coach.latest,
          ...typeof s.coach.analyzing === "boolean" ? { analyzing: s.coach.analyzing } : {}
        };
      }
    }
    if (s && s.weekly && typeof s.weekly === "object") {
      const nextEnabled = Boolean(s.weekly.enabled);
      const nextScheduleId = s.weekly.scheduleId || "";
      const sameSchedule = this.weekly.enabled === nextEnabled && this.weekly.scheduleId === nextScheduleId;
      this.settings = {
        ...this.settings,
        weeklyReport: nextEnabled
      };
      this.weekly = {
        ...this.weekly,
        enabled: nextEnabled,
        generating: Boolean(s.weekly.generating),
        unread: Number(s.weekly.unread) || 0,
        scheduleId: nextScheduleId,
        dshStatus: s.weekly.dshStatus || (nextEnabled ? "active" : "off"),
        weekday: s.weekly.weekday || null,
        time: s.weekly.time || "",
        timeZone: s.weekly.timeZone || "",
        anchorAt: s.weekly.anchorAt || null,
        lastDeliveryAt: s.weekly.lastDeliveryAt !== void 0 && s.weekly.lastDeliveryAt !== null ? s.weekly.lastDeliveryAt : sameSchedule ? this.weekly.lastDeliveryAt : null,
        latest: s.weekly.latest !== void 0 ? s.weekly.latest : this.weekly.latest
      };
    }
    this.emit();
  },
  setWordSrs(wordSrs) {
    if (wordSrs && typeof wordSrs === "object") {
      this.stats = { ...this.stats || {}, wordSrs, reviewCount: Number(wordSrs.due) || 0 };
      this.emit();
    }
  },
  setSessionId(id) {
    const next = typeof id === "string" ? id : "";
    if (this.sessionId === next) return;
    this.sessionId = next;
    this.coach = { ...this.coach, analyzing: false, unread: 0, latest: null };
    this.emit();
  },
  setSettings(s) {
    if (s && typeof s === "object") {
      if (typeof s.ttsEnabled === "boolean" && typeof s.ttsOnCorrect === "boolean") this.ttsReady = true;
      this.settings = { ...this.settings, ...s };
      this.emit();
    }
  },
  celebrate() {
    if (this.settings && this.settings.confetti === false) return;
    this.burst += 1;
    this.emit();
  }
};
async function refreshStats() {
  const sid = store.sessionId || "";
  const seq = ++statsReqSeq;
  try {
    const path = sid ? "/state?sessionId=" + encodeURIComponent(sid) : "/state";
    const data = await api(path);
    if (seq !== statsReqSeq || sid !== (store.sessionId || "")) return;
    store.setStats(data, { syncCoach: true });
  } catch {
  }
}
function shallowEqual(a, b) {
  if (Object.is(a, b)) return true;
  if (!a || !b || typeof a !== "object" || typeof b !== "object") return false;
  const keysA = Object.keys(a);
  const keysB = Object.keys(b);
  if (keysA.length !== keysB.length) return false;
  for (const k of keysA) {
    if (!Object.prototype.hasOwnProperty.call(b, k) || !Object.is(a[k], b[k])) return false;
  }
  return true;
}
function useSharedSelector(selector, isEqual = Object.is) {
  const selectorRef = (0, import_react2.useRef)(selector);
  selectorRef.current = selector;
  const isEqualRef = (0, import_react2.useRef)(isEqual);
  isEqualRef.current = isEqual;
  const slice = selector(store);
  const sliceRef = (0, import_react2.useRef)(slice);
  sliceRef.current = slice;
  const [, force] = (0, import_react2.useReducer)((x) => x + 1, 0);
  (0, import_react2.useEffect)(() => {
    const check = () => {
      const next = selectorRef.current(store);
      if (!isEqualRef.current(sliceRef.current, next)) {
        sliceRef.current = next;
        force();
      }
    };
    return store.subscribe(check);
  }, []);
  return slice;
}

// src/client/features/coach/useCoachStream.js
var import_react4 = require("react");

// src/client/core/sse.js
var import_react3 = __toESM(require("react"), 1);
var { useEffect: useEffect3, useRef: useRef2 } = import_react3.default;
function parseSseData(event) {
  try {
    return JSON.parse(event?.data || "{}");
  } catch {
    return null;
  }
}
function useEventSource({ url, enabled = true, handlers, onDisabled }) {
  const handlersRef = useRef2(handlers);
  handlersRef.current = handlers;
  const onDisabledRef = useRef2(onDisabled);
  onDisabledRef.current = onDisabled;
  useEffect3(() => {
    if (!enabled) {
      onDisabledRef.current?.();
      return void 0;
    }
    if (typeof EventSource === "undefined") return void 0;
    let es = null;
    let closed = false;
    let retryTimer = null;
    let retryDelay = 2e3;
    function connect() {
      if (closed) return;
      const fullUrl = url.startsWith("http") || url.startsWith(API) ? url : `${API}${url.startsWith("/") ? "" : "/"}${url}`;
      es = new EventSource(fullUrl);
      const map = handlersRef.current || {};
      for (const eventName of Object.keys(map)) {
        es.addEventListener(eventName, (ev) => {
          const data = parseSseData(ev);
          if (data == null) return;
          if (eventName === "init" || eventName === "ping") retryDelay = 2e3;
          handlersRef.current?.[eventName]?.(data, ev);
        });
      }
      es.onerror = () => {
        if (closed) return;
        try {
          es?.close();
        } catch {
        }
        es = null;
        if (retryTimer) clearTimeout(retryTimer);
        retryTimer = setTimeout(connect, retryDelay);
        retryDelay = Math.min(retryDelay * 2, 15e3);
      };
    }
    connect();
    return () => {
      closed = true;
      if (retryTimer) clearTimeout(retryTimer);
      try {
        es?.close();
      } catch {
      }
      es = null;
    };
  }, [url, enabled]);
}

// src/client/features/coach/useCoachStream.js
function useCoachSubscription() {
  const { enabled, sessionId } = useSharedSelector(
    (s) => ({
      enabled: Boolean(s.settings && s.settings.liveCoach),
      sessionId: s.sessionId || ""
    }),
    shallowEqual
  );
  const url = (0, import_react4.useMemo)(() => {
    const query = sessionId ? "?sessionId=" + encodeURIComponent(sessionId) : "";
    return "/coach/stream" + query;
  }, [sessionId]);
  const handlers = (0, import_react4.useMemo)(
    () => ({
      init(data) {
        store.setCoach({
          analyzing: Boolean(data.analyzing),
          unread: Number(data.unread) || 0,
          latest: data.latest !== void 0 ? data.latest : null
        });
      },
      analyzing(data) {
        if (sessionId && data && data.sessionId && data.sessionId !== sessionId) return;
        store.setCoach({ analyzing: Boolean(data.analyzing) });
      },
      entry(data) {
        const entrySid = data && data.entry && data.entry.sessionId || data && data.latest && data.latest.sessionId || data && data.sessionId || "";
        if (sessionId && entrySid && entrySid !== sessionId) return;
        store.setCoach({
          analyzing: false,
          unread: Number(data.unread) || 0,
          latest: data.latest || data.entry || null
        });
        store.bumpCoachRev();
      },
      read(data) {
        if (sessionId && data && data.scope === "session" && data.sessionId && data.sessionId !== sessionId) return;
        store.setCoach({
          unread: Number(data.unread) || 0,
          ...data.latest !== void 0 ? { latest: data.latest } : {}
        });
      },
      cleared(data) {
        if (sessionId && data && data.scope === "session" && data.sessionId && data.sessionId !== sessionId) return;
        store.setCoach({
          unread: Number(data.unread) || 0,
          latest: data.latest !== void 0 ? data.latest : null
        });
        store.bumpCoachRev();
      }
    }),
    [sessionId]
  );
  useEventSource({
    url,
    enabled,
    handlers,
    onDisabled: () => store.setCoach({ analyzing: false })
  });
}
function useCoachFeed({ open, active, sessionId }) {
  const { coachRev, unread, analyzing, enabled, liveCoachMode } = useSharedSelector(
    (s) => ({
      coachRev: s.coach && s.coach.rev || 0,
      unread: s.coach && s.coach.unread || 0,
      analyzing: Boolean(s.coach && s.coach.analyzing),
      enabled: Boolean(s.settings && s.settings.liveCoach),
      liveCoachMode: s.settings && s.settings.liveCoachMode || "both"
    }),
    shallowEqual
  );
  const [scope, setScope] = (0, import_react4.useState)(() => sessionId ? "session" : "all");
  const [modeFilter, setModeFilter] = (0, import_react4.useState)("all");
  const [entries, setEntries] = (0, import_react4.useState)([]);
  const [loading, setLoading] = (0, import_react4.useState)(false);
  const [busy, setBusy] = (0, import_react4.useState)(false);
  const [error, setError] = (0, import_react4.useState)("");
  const prevSidRef = (0, import_react4.useRef)(sessionId);
  (0, import_react4.useEffect)(() => {
    if (!prevSidRef.current && sessionId) {
      setScope("session");
    }
    prevSidRef.current = sessionId;
  }, [sessionId]);
  const effectiveScope = scope === "session" && sessionId ? "session" : "all";
  const load = (0, import_react4.useCallback)(async () => {
    setLoading((prev) => entries.length ? prev : true);
    setError("");
    try {
      const qs = new URLSearchParams({
        scope: effectiveScope,
        mode: modeFilter,
        limit: "60"
      });
      if (sessionId) qs.set("sessionId", sessionId);
      const res = await api("/coach/entries?" + qs.toString());
      setEntries(Array.isArray(res.entries) ? res.entries : []);
      if (!sessionId || effectiveScope === "session") {
        store.setCoach({
          analyzing: Boolean(res.analyzing),
          unread: Number(res.unread) || 0,
          latest: res.latest !== void 0 ? res.latest : null
        });
      }
      if (typeof res.enabled === "boolean") {
        store.setSettings({
          liveCoach: res.enabled,
          ...res.mode ? { liveCoachMode: res.mode } : {}
        });
      }
    } catch (e) {
      setError(e && e.message || "加载口语记录失败");
    } finally {
      setLoading(false);
    }
  }, [effectiveScope, modeFilter, sessionId]);
  (0, import_react4.useEffect)(() => {
    if (!open || !active) return;
    load();
  }, [open, active, coachRev, enabled, load]);
  const hasUnreadEntries = entries.some((e) => !e.seen);
  (0, import_react4.useEffect)(() => {
    if (!open || !active) return;
    if (!sessionId || effectiveScope === "session") {
      if (unread <= 0) return;
      api("/coach/read", {
        method: "POST",
        body: JSON.stringify({ sessionId, scope: effectiveScope })
      }).then((res) => {
        store.setCoach({
          unread: Number(res.unread) || 0,
          ...res.latest !== void 0 ? { latest: res.latest } : {}
        });
      }).catch(() => {
      });
      return;
    }
    if (!hasUnreadEntries) return;
    api("/coach/read", {
      method: "POST",
      body: JSON.stringify({ sessionId: "", scope: "all" })
    }).then(() => {
      setEntries((prev) => prev.map((e) => e.seen ? e : { ...e, seen: true }));
    }).catch(() => {
    });
  }, [open, active, unread, hasUnreadEntries, sessionId, effectiveScope]);
  const toggleEnabled = async (nextVal) => {
    if (busy) return;
    const target = typeof nextVal === "boolean" ? nextVal : !enabled;
    setBusy(true);
    setError("");
    store.setSettings({ liveCoach: target });
    try {
      const res = await api("/settings", {
        method: "POST",
        body: JSON.stringify({ liveCoach: target })
      });
      if (res && res.settings) store.setSettings(res.settings);
    } catch (e) {
      store.setSettings({ liveCoach: !target });
      setError(e && e.message || "更新口语伴随开关失败");
    } finally {
      setBusy(false);
    }
  };
  const setCoachMode = async (mode) => {
    if (busy || !mode || mode === liveCoachMode) return;
    const prev = liveCoachMode;
    setBusy(true);
    setError("");
    store.setSettings({ liveCoachMode: mode });
    try {
      const res = await api("/settings", {
        method: "POST",
        body: JSON.stringify({ liveCoachMode: mode })
      });
      if (res && res.settings) store.setSettings(res.settings);
    } catch (e) {
      store.setSettings({ liveCoachMode: prev });
      setError(e && e.message || "切换监听方向失败");
    } finally {
      setBusy(false);
    }
  };
  const deleteItem = async (id) => {
    if (!id || busy) return;
    setBusy(true);
    setError("");
    try {
      const res = await api("/coach/delete", {
        method: "POST",
        body: JSON.stringify({ id, sessionId })
      });
      setEntries((prev) => prev.filter((item) => item.id !== id));
      store.setCoach({
        unread: Number(res.unread) || 0,
        latest: res.latest !== void 0 ? res.latest : null
      });
    } catch (e) {
      setError(e && e.message || "删除失败");
    } finally {
      setBusy(false);
    }
  };
  const clearAll = async () => {
    if (busy || !entries.length) return;
    setBusy(true);
    setError("");
    try {
      const res = await api("/coach/delete", {
        method: "POST",
        body: JSON.stringify({ scope: effectiveScope, sessionId })
      });
      setEntries([]);
      store.setCoach({
        unread: Number(res.unread) || 0,
        latest: res.latest !== void 0 ? res.latest : null
      });
    } catch (e) {
      setError(e && e.message || "清空失败");
    } finally {
      setBusy(false);
    }
  };
  return {
    scope: effectiveScope,
    setScope,
    modeFilter,
    setModeFilter,
    entries,
    loading,
    busy,
    error,
    enabled,
    liveCoachMode,
    analyzing,
    hasSession: Boolean(sessionId),
    toggleEnabled,
    setCoachMode,
    deleteItem,
    clearAll,
    refresh: load
  };
}

// src/client/features/weekly/useWeeklyReport.js
var import_react5 = require("react");
function applySubscriptionPayload(data) {
  if (!data || typeof data !== "object") return;
  store.setWeekly({
    ...typeof data.enabled === "boolean" ? { enabled: data.enabled } : {},
    ...typeof data.generating === "boolean" ? { generating: data.generating } : {},
    ...data.unread !== void 0 ? { unread: Number(data.unread) || 0 } : {},
    ...data.scheduleId !== void 0 ? { scheduleId: data.scheduleId || "" } : {},
    ...data.dshStatus !== void 0 ? { dshStatus: data.dshStatus || "off" } : {},
    ...data.weekday !== void 0 ? { weekday: data.weekday || null } : {},
    ...data.time !== void 0 ? { time: data.time || "" } : {},
    ...data.timeZone !== void 0 ? { timeZone: data.timeZone || "" } : {},
    ...data.anchorAt !== void 0 ? { anchorAt: data.anchorAt || null } : {},
    ...data.lastDeliveryAt !== void 0 ? { lastDeliveryAt: data.lastDeliveryAt || null } : {},
    ...data.latest !== void 0 ? { latest: data.latest } : {}
  });
}
function useWeeklySubscription() {
  const { enabled, hasUnread } = useSharedSelector(
    (s) => ({
      enabled: Boolean(s.settings && s.settings.weeklyReport),
      hasUnread: Number(s.weekly && s.weekly.unread) > 0
    }),
    shallowEqual
  );
  const handlers = (0, import_react5.useMemo)(
    () => ({
      init(data) {
        applySubscriptionPayload(data);
      },
      generating(data) {
        store.setWeekly({ generating: Boolean(data.generating) });
      },
      report(data) {
        store.setWeekly({
          generating: Boolean(data.generating),
          unread: Number(data.unread) || 0,
          latest: data.latest !== void 0 ? data.latest : null
        });
        store.bumpWeeklyRev();
      },
      read(data) {
        store.setWeekly({
          unread: Number(data.unread) || 0,
          ...data.latest !== void 0 ? { latest: data.latest } : {}
        });
      },
      subscription(data) {
        applySubscriptionPayload(data);
      },
      cleared(data) {
        store.setWeekly({
          unread: Number(data.unread) || 0,
          latest: data.latest !== void 0 ? data.latest : null
        });
        store.bumpWeeklyRev();
      }
    }),
    []
  );
  useEventSource({
    url: "/weekly/stream",
    enabled: enabled || hasUnread,
    handlers,
    onDisabled: () => store.setWeekly({ generating: false })
  });
}
function useWeeklyView({ open, active }) {
  const { weekly, weeklyRev, unread } = useSharedSelector(
    (s) => ({
      weekly: s.weekly,
      weeklyRev: s.weekly && s.weekly.rev || 0,
      unread: s.weekly && s.weekly.unread || 0
    }),
    shallowEqual
  );
  const [reports, setReports] = (0, import_react5.useState)([]);
  const [selectedId, setSelectedId] = (0, import_react5.useState)("");
  const [loading, setLoading] = (0, import_react5.useState)(false);
  const [busy, setBusy] = (0, import_react5.useState)(false);
  const [enriching, setEnriching] = (0, import_react5.useState)(false);
  const [subBusy, setSubBusy] = (0, import_react5.useState)(false);
  const [error, setError] = (0, import_react5.useState)("");
  const [notice, setNotice] = (0, import_react5.useState)("");
  const load = (0, import_react5.useCallback)(async () => {
    setLoading((prev) => reports.length ? prev : true);
    setError("");
    try {
      const res = await api("/weekly/reports?limit=24");
      const list = Array.isArray(res.reports) ? res.reports : [];
      setReports(list);
      setSelectedId((prev) => prev && list.some((r) => r.id === prev) ? prev : list[0] && list[0].id || "");
      if (res.status) {
        store.setWeekly({
          ...res.status,
          unread: Number(res.unread) || 0,
          generating: Boolean(res.generating)
        });
      }
    } catch (e) {
      setError(e && e.message || "加载周报失败");
    } finally {
      setLoading(false);
    }
  }, []);
  (0, import_react5.useEffect)(() => {
    if (!open || !active) return;
    load();
  }, [open, active, weeklyRev, load]);
  (0, import_react5.useEffect)(() => {
    if (!open || !active || unread <= 0) return;
    api("/weekly/read", {
      method: "POST",
      body: JSON.stringify({})
    }).then((res) => {
      store.setWeekly({
        unread: Number(res.unread) || 0,
        ...res.latest !== void 0 ? { latest: res.latest } : {}
      });
      setReports((prev) => prev.map((r) => r.seen ? r : { ...r, seen: true }));
    }).catch(() => {
    });
  }, [open, active, unread]);
  const selected = reports.find((r) => r.id === selectedId) || reports[0] || null;
  const generateManual = async () => {
    if (busy) return;
    setBusy(true);
    setError("");
    setNotice("");
    try {
      const res = await api("/weekly/generate", {
        method: "POST",
        body: JSON.stringify({})
      });
      if (res.empty) {
        setNotice(res.message || "近 7 天暂无练习记录。");
        return;
      }
      if (res.report) {
        setReports((prev) => [res.report, ...prev.filter((item) => item.id !== res.report.id)]);
        setSelectedId(res.report.id);
      }
      if (res.status) store.setWeekly(res.status);
    } catch (e) {
      setError(e && e.message || "生成周报失败");
    } finally {
      setBusy(false);
    }
  };
  const enrichCurrent = async () => {
    if (!selected || enriching) return;
    setEnriching(true);
    setError("");
    try {
      const res = await api("/weekly/enrich", {
        method: "POST",
        body: JSON.stringify({ id: selected.id })
      });
      if (res.report) {
        setReports((prev) => prev.map((r) => r.id === res.report.id ? res.report : r));
      }
    } catch (e) {
      setError(e && e.message || "补全 AI 复盘失败");
    } finally {
      setEnriching(false);
    }
  };
  const deleteReport = async (id) => {
    if (!id || busy) return;
    setBusy(true);
    setError("");
    try {
      const res = await api("/weekly/delete", {
        method: "POST",
        body: JSON.stringify({ id })
      });
      setReports((prev) => {
        const next = prev.filter((item) => item.id !== id);
        if (selectedId === id) setSelectedId(next[0] && next[0].id || "");
        return next;
      });
      store.setWeekly({
        unread: Number(res.unread) || 0,
        latest: res.latest !== void 0 ? res.latest : null
      });
    } catch (e) {
      setError(e && e.message || "删除周报失败");
    } finally {
      setBusy(false);
    }
  };
  const toggleSubscription = async () => {
    if (subBusy) return;
    const currentlyEnabled = Boolean(weekly && weekly.enabled);
    setSubBusy(true);
    setError("");
    setNotice("");
    try {
      const path = currentlyEnabled ? "/weekly/unsubscribe" : "/weekly/subscribe";
      const status = await api(path, { method: "POST", body: JSON.stringify({}) });
      store.setWeekly(status);
    } catch (e) {
      setError(e && e.message || "更新周报订阅失败");
    } finally {
      setSubBusy(false);
    }
  };
  return {
    weekly,
    reports,
    selected,
    selectedId: selected && selected.id || "",
    setSelectedId,
    loading,
    busy,
    enriching,
    subBusy,
    error,
    notice,
    generateManual,
    enrichCurrent,
    deleteReport,
    toggleSubscription,
    refresh: load
  };
}

// src/client/shell/EnglishGymPill.jsx
function coachBadgeInfo(coach) {
  if (!coach) return { label: "口语", tone: "is-idle", title: "口语实战伴随运行中，点击查看复盘流" };
  if (coach.analyzing) return { label: "口语…", tone: "is-analyzing", title: "正在后台分析刚才的指令…" };
  const unread = Number(coach.unread) || 0;
  const latest = coach.latest;
  if (unread > 0 && latest) {
    const suffix = unread > 1 ? "·" + unread : "";
    if (latest.mode === "en2zh" && latest.score !== null && latest.score !== void 0) {
      const score = Number(latest.score);
      const tone = score >= 85 ? "ok" : score >= 65 ? "info" : "warn";
      return {
        label: score + "分" + suffix,
        tone,
        title: (latest.verdict ? latest.verdict + " · " : "") + "点击查看完整口语复盘"
      };
    }
    return {
      label: "新表达" + suffix,
      tone: "info",
      title: "已为你提炼地道口语英文，点击查看"
    };
  }
  return {
    label: "口语",
    tone: "is-idle",
    title: latest ? "口语实战伴随运行中 · 点击查看历史复盘" : "口语实战伴随运行中，发送中/英文指令即可自动分析"
  };
}
function EnglishGymPill(props) {
  useStyle();
  useCoachSubscription();
  useWeeklySubscription();
  const { open, stats, liveCoachOn, coach, weekly } = useSharedSelector(
    (s) => ({
      open: s.open,
      stats: s.stats,
      liveCoachOn: Boolean(s.settings && s.settings.liveCoach),
      coach: s.coach,
      weekly: s.weekly
    }),
    shallowEqual
  );
  const sessionId = props && typeof props.sessionId === "string" ? props.sessionId : "";
  const prevSidRef = (0, import_react6.useRef)(sessionId);
  (0, import_react6.useEffect)(() => {
    store.setSessionId(sessionId);
    if (prevSidRef.current !== sessionId) {
      prevSidRef.current = sessionId;
      if (store.stats) refreshStats();
    }
    return () => {
      if (sessionId && store.sessionId === sessionId) store.setSessionId("");
    };
  }, [sessionId]);
  (0, import_react6.useEffect)(() => {
    if (!store.stats) refreshStats();
    const refreshIfVisible = () => {
      if (typeof document === "undefined" || document.visibilityState === "visible") {
        refreshStats();
      }
    };
    const interval = setInterval(refreshIfVisible, 60 * 1e3);
    const onFocus = () => refreshStats();
    const onVisibility = () => {
      if (document.visibilityState === "visible") refreshStats();
    };
    if (typeof window !== "undefined") window.addEventListener("focus", onFocus);
    if (typeof document !== "undefined") document.addEventListener("visibilitychange", onVisibility);
    return () => {
      clearInterval(interval);
      if (typeof window !== "undefined") window.removeEventListener("focus", onFocus);
      if (typeof document !== "undefined") document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);
  const coachInfo = liveCoachOn ? coachBadgeInfo(coach) : null;
  const weeklyGenerating = Boolean(weekly && weekly.generating);
  const weeklyUnread = Number(weekly && weekly.unread) || 0;
  const showWeeklyBadge = weeklyGenerating || weeklyUnread > 0;
  const weeklyLabel = weeklyGenerating ? "周报…" : weeklyUnread > 1 ? "周报·" + weeklyUnread : "周报";
  return /* @__PURE__ */ import_react6.default.createElement("div", { className: "eg-root eg-entry" }, /* @__PURE__ */ import_react6.default.createElement(
    "div",
    {
      className: "eg-pill",
      role: "group",
      "aria-label": "English Gym",
      "data-expanded": open ? "true" : "false"
    },
    /* @__PURE__ */ import_react6.default.createElement(
      "button",
      {
        type: "button",
        className: "eg-pill-main",
        onClick: () => store.toggle(),
        title: "English Gym — 短语造句 + 单词拼写",
        "aria-label": "English Gym",
        "aria-expanded": open ? "true" : "false"
      },
      /* @__PURE__ */ import_react6.default.createElement("span", { className: "eg-mono" }, "EG"),
      stats && stats.streakDays > 0 ? /* @__PURE__ */ import_react6.default.createElement("span", { className: "eg-pill-item eg-streak", title: "连续学习 " + stats.streakDays + " 天" }, stats.streakDays + "天") : null
    ),
    stats && stats.reviewCount > 0 ? /* @__PURE__ */ import_react6.default.createElement(
      "button",
      {
        type: "button",
        className: "eg-pill-item is-review",
        title: "有 " + stats.reviewCount + " 个单词到期复习，点击直接开始",
        onClick: () => store.openWordReview()
      },
      "待复习 " + stats.reviewCount
    ) : null,
    coachInfo ? /* @__PURE__ */ import_react6.default.createElement(
      "button",
      {
        type: "button",
        className: "eg-pill-item is-coach " + coachInfo.tone,
        title: coachInfo.title,
        onClick: () => store.openCoach()
      },
      /* @__PURE__ */ import_react6.default.createElement("i", { className: "eg-coach-dot", "aria-hidden": "true" }),
      coachInfo.label
    ) : null,
    showWeeklyBadge ? /* @__PURE__ */ import_react6.default.createElement(
      "button",
      {
        type: "button",
        className: "eg-pill-item is-weekly" + (weeklyGenerating ? " is-generating" : ""),
        title: weeklyGenerating ? "正在生成本周学习周报…" : "有新的学习周报，点击查看",
        onClick: () => store.openWeekly()
      },
      /* @__PURE__ */ import_react6.default.createElement("i", { className: "eg-weekly-pill-dot", "aria-hidden": "true" }),
      weeklyLabel
    ) : null
  ));
}

// src/client/shell/EnglishGymBoard.jsx
var import_react59 = __toESM(require("react"), 1);

// src/client/core/hooks.js
var import_react7 = __toESM(require("react"), 1);
var { useLayoutEffect, useEffect: useEffect7, useState: useState3 } = import_react7.default;
var useIsoLayoutEffect = typeof window !== "undefined" && useLayoutEffect ? useLayoutEffect : useEffect7;
function useScrollFade(ref, deps = [], axis = "y") {
  const [fade, setFade] = useState3({ start: false, end: false });
  useEffect7(() => {
    const el = ref && ref.current;
    if (!el || typeof window === "undefined") return void 0;
    const update = () => {
      const start = axis === "x" ? el.scrollLeft > 3 : el.scrollTop > 3;
      const end = axis === "x" ? el.scrollLeft + el.clientWidth < el.scrollWidth - 3 : el.scrollTop + el.clientHeight < el.scrollHeight - 3;
      setFade((prev) => prev.start === start && prev.end === end ? prev : { start, end });
    };
    update();
    el.addEventListener("scroll", update, { passive: true });
    let ro = null;
    if (typeof ResizeObserver === "function") {
      ro = new ResizeObserver(update);
      ro.observe(el);
      if (el.firstElementChild) ro.observe(el.firstElementChild);
    }
    const raf = typeof requestAnimationFrame === "function" ? requestAnimationFrame(update) : 0;
    return () => {
      el.removeEventListener("scroll", update);
      if (ro) ro.disconnect();
      if (raf && typeof cancelAnimationFrame === "function") cancelAnimationFrame(raf);
    };
  }, [ref, axis, ...deps]);
  return axis === "y" ? { top: fade.start, bottom: fade.end, start: fade.start, end: fade.end } : { left: fade.start, right: fade.end, start: fade.start, end: fade.end };
}

// src/client/core/tts.js
var import_react8 = require("react");
var MAX_BLOB_CACHE = 80;
var ERROR_DISPLAY_MS = 3500;
var blobCache = /* @__PURE__ */ new Map();
var listeners = /* @__PURE__ */ new Set();
var sentenceJob = null;
var activeAbort = null;
var activeSeq = 0;
var state = { activeKey: "", status: "idle", error: "" };
function emit() {
  for (const fn of Array.from(listeners)) {
    try {
      fn();
    } catch {
    }
  }
}
function setState(patch) {
  state = { ...state, ...patch };
  emit();
}
function getTtsState() {
  return state;
}
function subscribeTts(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}
function useTtsState() {
  const [snap, setSnap] = (0, import_react8.useState)(() => state);
  (0, import_react8.useEffect)(() => subscribeTts(() => setSnap(state)), []);
  return snap;
}
function cacheKeyFor({ text, wordId, content = "word", accent, rate }) {
  return `${accent}|${rate}|${wordId ? "wid:" + content + ":" + wordId : "txt:" + text}`;
}
function getCachedBlobUrl(cacheKey) {
  const url = blobCache.get(cacheKey);
  if (!url) return "";
  blobCache.delete(cacheKey);
  blobCache.set(cacheKey, url);
  return url;
}
function setCachedBlobUrl(cacheKey, url) {
  if (blobCache.has(cacheKey)) return;
  if (blobCache.size >= MAX_BLOB_CACHE) {
    const oldestKey = blobCache.keys().next().value;
    if (oldestKey !== void 0) {
      const oldUrl = blobCache.get(oldestKey);
      blobCache.delete(oldestKey);
      try {
        if (oldUrl && typeof URL !== "undefined") URL.revokeObjectURL(oldUrl);
      } catch {
      }
    }
  }
  blobCache.set(cacheKey, url);
}
function prefetchWordSentence(wordId, accent, rate) {
  if (!wordId || store.settings.ttsEnabled === false) return;
  const params = { wordId, content: "sentence", accent, rate };
  const key = cacheKeyFor(params);
  sentenceJob?.cancel();
  if (blobCache.has(key)) return;
  const ac = new AbortController();
  function cancel() {
    if (sentenceJob !== job) return;
    sentenceJob = null;
    ac.abort();
  }
  const job = { key, cancel };
  sentenceJob = job;
  job.ready = fetchAudioUrl({ ...params, signal: ac.signal }).catch(() => "").finally(() => {
    if (sentenceJob === job) sentenceJob = null;
  });
  return cancel;
}
function clearTtsMemoryCache() {
  sentenceJob?.cancel();
  for (const url of blobCache.values()) {
    try {
      if (url && typeof URL !== "undefined") URL.revokeObjectURL(url);
    } catch {
    }
  }
  blobCache.clear();
}
function stopTts() {
  activeSeq += 1;
  if (activeAbort) {
    activeAbort.abort();
    activeAbort = null;
  }
  if (state.activeKey || state.status !== "idle") {
    setState({ activeKey: "", status: "idle", error: "" });
  }
}
async function fetchAudioUrl({ text, wordId, content, accent, rate, signal }) {
  const cacheKey = cacheKeyFor({ text, wordId, content, accent, rate });
  const hit = getCachedBlobUrl(cacheKey);
  if (hit) return hit;
  const payload = { accent, rate };
  if (wordId && !text) {
    payload.wordId = wordId;
    if (content === "sentence") payload.content = content;
  } else payload.text = text;
  const res = await fetch(API + "/tts", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(payload),
    signal
  });
  if (!res.ok) {
    let errMsg = "语音朗读失败";
    try {
      const data = await res.json();
      if (data && data.error) errMsg = data.error;
    } catch {
    }
    throw new Error(errMsg);
  }
  const blob = await res.blob();
  if (signal.aborted) throw signal.reason;
  if (!blob || blob.size < 64) {
    throw new Error("语音数据为空");
  }
  const url = URL.createObjectURL(blob);
  setCachedBlobUrl(cacheKey, url);
  return url;
}
function normalizePlayError(err) {
  const name = String(err?.name || "");
  const msg = String(err?.message || "");
  if (name === "NotAllowedError" || /user didn't interact|autoplay/i.test(msg)) {
    return new Error("浏览器拦截了自动播放，请先点击页面后再试听");
  }
  if (name === "NotSupportedError") {
    return new Error("当前浏览器不支持该音频格式");
  }
  if (err && typeof err === "object" && msg) return err;
  return err instanceof Error ? err : new Error("音频播放失败");
}
function playBlobUrl(url, signal, key) {
  return new Promise((resolve, reject) => {
    if (signal.aborted) return resolve(false);
    if (typeof Audio === "undefined") return reject(new Error("当前环境不支持音频播放"));
    const audio = new Audio();
    let settled = false;
    function releaseMedia() {
      try {
        if (typeof audio.removeAttribute === "function") audio.removeAttribute("src");
      } catch {
      }
    }
    function finish(completed, error) {
      if (settled) return;
      settled = true;
      signal.removeEventListener("abort", onAbort);
      audio.onended = audio.onerror = null;
      releaseMedia();
      if (error) reject(error);
      else resolve(completed);
    }
    function onAbort() {
      finish(false);
      audio.pause();
    }
    signal.addEventListener("abort", onAbort, { once: true });
    audio.onended = () => finish(true);
    audio.onerror = () => finish(false, new Error("音频解码或播放失败"));
    try {
      audio.src = url;
      Promise.resolve(audio.play()).then(
        () => {
          if (!settled) setState({ activeKey: key, status: "playing", error: "" });
        },
        (err) => finish(false, normalizePlayError(err))
      );
    } catch (err) {
      finish(false, normalizePlayError(err));
    }
  });
}
async function playTts({
  key,
  text = "",
  wordId = "",
  content = "word",
  accent = "",
  rate = "",
  force = false,
  toggle = true
} = {}) {
  const s = store && store.settings || {};
  if (!force && s.ttsEnabled === false) return false;
  const cleanText = String(text || "").trim();
  const cleanWordId = String(wordId || "").trim();
  if (!cleanText && !cleanWordId) return false;
  const effAccent = accent || s.ttsAccent || "us";
  const effRate = rate || s.ttsRate || "normal";
  const itemKey = key || cacheKeyFor({ text: cleanText, wordId: cleanWordId, content, accent: effAccent, rate: effRate });
  if (toggle && state.activeKey === itemKey && (state.status === "loading" || state.status === "playing")) {
    stopTts();
    return false;
  }
  stopTts();
  const seq = ++activeSeq;
  const ac = new AbortController();
  activeAbort = ac;
  setState({ activeKey: itemKey, status: "loading", error: "" });
  try {
    const params = { text: cleanText, wordId: cleanWordId, content, accent: effAccent, rate: effRate };
    const prepared = sentenceJob?.key === cacheKeyFor(params) ? await sentenceJob.ready : "";
    if (seq !== activeSeq || ac.signal.aborted) return false;
    const url = prepared || await fetchAudioUrl({ ...params, signal: ac.signal });
    if (seq !== activeSeq || ac.signal.aborted) return false;
    const completed = await playBlobUrl(url, ac.signal, itemKey);
    if (!completed || seq !== activeSeq) return false;
    activeAbort = null;
    setState({ activeKey: "", status: "idle", error: "" });
    return true;
  } catch (err) {
    if (seq !== activeSeq || ac.signal.aborted) return false;
    activeAbort = null;
    setState({ activeKey: itemKey, status: "error", error: err && err.message || "朗读失败" });
    setTimeout(() => {
      if (seq === activeSeq && state.status === "error") {
        setState({ activeKey: "", status: "idle", error: "" });
      }
    }, ERROR_DISPLAY_MS);
    return false;
  }
}
async function playTtsSequence({ key, items = [], accent = "", rate = "", force = false } = {}) {
  const s = store && store.settings || {};
  if (!force && s.ttsEnabled === false) return false;
  const list = (Array.isArray(items) ? items : []).map((t) => String(t || "").trim()).filter(Boolean);
  if (!list.length) return false;
  const effAccent = accent || s.ttsAccent || "us";
  const effRate = rate || s.ttsRate || "normal";
  const seqKey = key || `seq:${effAccent}:${effRate}:${list[0].slice(0, 32)}`;
  if (state.activeKey === seqKey && (state.status === "loading" || state.status === "playing")) {
    stopTts();
    return false;
  }
  stopTts();
  const seq = ++activeSeq;
  const ac = new AbortController();
  activeAbort = ac;
  setState({ activeKey: seqKey, status: "loading", error: "" });
  try {
    const prefetch = (text) => fetchAudioUrl({ text, accent: effAccent, rate: effRate, signal: ac.signal }).then((url) => ({ url }), (error) => ({ error }));
    let next = prefetch(list[0]);
    for (let i = 0; i < list.length; i += 1) {
      if (i > 0) setState({ activeKey: seqKey, status: "loading", error: "" });
      const clip = await next;
      if (seq !== activeSeq || ac.signal.aborted) return false;
      if ("error" in clip) throw clip.error;
      if (i + 1 < list.length) next = prefetch(list[i + 1]);
      const completed = await playBlobUrl(clip.url, ac.signal, seqKey);
      if (!completed || seq !== activeSeq) return false;
    }
    if (seq === activeSeq) {
      activeAbort = null;
      setState({ activeKey: "", status: "idle", error: "" });
    }
    return true;
  } catch (err) {
    if (seq !== activeSeq || ac.signal.aborted) return false;
    ac.abort();
    activeAbort = null;
    setState({ activeKey: seqKey, status: "error", error: err && err.message || "朗读失败" });
    setTimeout(() => {
      if (seq === activeSeq && state.status === "error") {
        setState({ activeKey: "", status: "idle", error: "" });
      }
    }, ERROR_DISPLAY_MS);
    return false;
  }
}

// src/client/components/motion.js
var import_react9 = require("react");
var clamp = (v, lo, hi) => Math.min(Math.max(v, lo), hi);
function bounceButton(e) {
  const el = e && e.currentTarget;
  if (!el || !el.classList) return;
  try {
    el.classList.remove("is-bouncing");
    void el.offsetWidth;
    el.classList.add("is-bouncing");
    clearTimeout(el.__egBounceTimer);
    el.__egBounceTimer = setTimeout(() => el.classList.remove("is-bouncing"), 360);
  } catch {
  }
}
function prefersReducedMotion() {
  try {
    return !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  } catch {
    return false;
  }
}
function popElement(el, cls, ms) {
  if (!el || !el.classList || prefersReducedMotion()) return;
  try {
    el.classList.remove(cls);
    void el.offsetWidth;
    el.classList.add(cls);
    clearTimeout(el.__egPopTimer);
    el.__egPopTimer = setTimeout(() => el.classList.remove(cls), ms);
  } catch {
  }
}
function useCountUp(target, active) {
  const num = Number(target);
  const [val, setVal] = (0, import_react9.useState)(() => Number.isFinite(num) ? num : target);
  (0, import_react9.useEffect)(() => {
    if (!active || !Number.isFinite(num) || prefersReducedMotion()) {
      setVal(target);
      return void 0;
    }
    let raf = 0;
    const dur = 260;
    const start = performance.now();
    const tick = (now) => {
      const t = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - t, 3);
      setVal(Math.round(num * eased));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    setVal(0);
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, num, active]);
  return val;
}

// src/client/components/Confetti.jsx
var import_react10 = __toESM(require("react"), 1);
function makeConfettiPieces() {
  const colors = [
    "var(--eg-confetti-1)",
    "var(--eg-confetti-2)",
    "var(--eg-confetti-3)",
    "var(--eg-confetti-4)",
    "var(--eg-confetti-5)",
    "var(--eg-confetti-6)"
  ];
  const pieces = [];
  for (let i = 0; i < 64; i += 1) {
    const side = i % 4;
    let x = 0;
    let y = 0;
    let dx = 0;
    let dy = 0;
    if (side === 0) {
      x = 0;
      y = 6 + Math.random() * 88;
      dx = 70 + Math.random() * 110;
      dy = (Math.random() - 0.5) * 90;
    } else if (side === 1) {
      x = 100;
      y = 6 + Math.random() * 88;
      dx = -(70 + Math.random() * 110);
      dy = (Math.random() - 0.5) * 90;
    } else if (side === 2) {
      x = 6 + Math.random() * 88;
      y = 0;
      dx = (Math.random() - 0.5) * 90;
      dy = 70 + Math.random() * 110;
    } else {
      x = 6 + Math.random() * 88;
      y = 100;
      dx = (Math.random() - 0.5) * 90;
      dy = -(70 + Math.random() * 110);
    }
    pieces.push({
      key: i,
      style: {
        left: x + "%",
        top: y + "%",
        width: 4 + Math.random() * 4 + "px",
        height: 8 + Math.random() * 10 + "px",
        backgroundColor: colors[i % colors.length],
        "--dx": dx.toFixed(1) + "px",
        "--dy": dy.toFixed(1) + "px",
        "--r0": Math.round(Math.random() * 360) + "deg",
        "--rot": Math.round((Math.random() - 0.5) * 720) + "deg",
        "--delay": Math.round(Math.random() * 110) + "ms",
        "--dur": Math.round(720 + Math.random() * 420) + "ms"
      }
    });
  }
  return pieces;
}
function Confetti() {
  const [pieces] = (0, import_react10.useState)(makeConfettiPieces);
  return /* @__PURE__ */ import_react10.default.createElement("div", { className: "eg-confetti", "aria-hidden": "true" }, pieces.map((piece) => /* @__PURE__ */ import_react10.default.createElement("span", { key: piece.key, className: "eg-confetti-piece", style: piece.style })));
}

// src/client/components/SpeakButton.jsx
var import_react11 = __toESM(require("react"), 1);
function SpeakIcon({ status = "idle", muted = false, size = 13 }) {
  if (muted) {
    return /* @__PURE__ */ import_react11.default.createElement("svg", { className: "eg-spk-svg", width: size, height: size, viewBox: "0 0 16 16", fill: "none", "aria-hidden": "true" }, /* @__PURE__ */ import_react11.default.createElement(
      "path",
      {
        d: "M2.5 6.2h2.6l3.3-2.9v9.4L5.1 9.8H2.5a.8.8 0 0 1-.8-.8V7a.8.8 0 0 1 .8-.8Z",
        stroke: "currentColor",
        strokeWidth: "1.35",
        strokeLinejoin: "round"
      }
    ), /* @__PURE__ */ import_react11.default.createElement("path", { d: "M11 6.2l3.2 3.6M14.2 6.2L11 9.8", stroke: "currentColor", strokeWidth: "1.35", strokeLinecap: "round" }));
  }
  return /* @__PURE__ */ import_react11.default.createElement(
    "svg",
    {
      className: "eg-spk-svg" + (status === "playing" ? " is-playing" : "") + (status === "loading" ? " is-loading" : ""),
      width: size,
      height: size,
      viewBox: "0 0 16 16",
      fill: "none",
      "aria-hidden": "true"
    },
    /* @__PURE__ */ import_react11.default.createElement(
      "path",
      {
        d: "M2.5 6.2h2.6l3.3-2.9v9.4L5.1 9.8H2.5a.8.8 0 0 1-.8-.8V7a.8.8 0 0 1 .8-.8Z",
        stroke: "currentColor",
        strokeWidth: "1.35",
        strokeLinejoin: "round"
      }
    ),
    /* @__PURE__ */ import_react11.default.createElement(
      "path",
      {
        className: "eg-spk-w1",
        d: "M10.7 5.7a3.3 3.3 0 0 1 0 4.6",
        stroke: "currentColor",
        strokeWidth: "1.35",
        strokeLinecap: "round"
      }
    ),
    /* @__PURE__ */ import_react11.default.createElement(
      "path",
      {
        className: "eg-spk-w2",
        d: "M12.7 3.8a5.9 5.9 0 0 1 0 8.4",
        stroke: "currentColor",
        strokeWidth: "1.35",
        strokeLinecap: "round"
      }
    )
  );
}
function SpeakButton({
  speakKey = "",
  text = "",
  wordId = "",
  content = "word",
  items = null,
  accent = "",
  rate = "",
  label = "",
  playingLabel = "",
  variant = "icon",
  title = "",
  ariaLabel = "",
  className = "",
  tabIndex,
  alwaysShow = false,
  force = false,
  iconSize
}) {
  const ttsEnabled = useSharedSelector((s) => !(s.settings && s.settings.ttsEnabled === false));
  const ttsState = useTtsState();
  if (!alwaysShow && !ttsEnabled) return null;
  const hasSeq = Array.isArray(items) && items.length > 0;
  if (!hasSeq && !text && !wordId) return null;
  const resolvedKey = speakKey || `${hasSeq ? "seq" : wordId ? "wid" : "txt"}:${accent || "def"}:${rate || "def"}:${wordId || (hasSeq ? items[0].slice(0, 24) : text.slice(0, 48))}`;
  const isActive = ttsState.activeKey === resolvedKey;
  const status = isActive ? ttsState.status : "idle";
  const isPlaying = status === "playing";
  const isLoading = status === "loading";
  const isError = status === "error";
  const handleClick = (e) => {
    e.stopPropagation();
    if (e && e.detail > 0 && e.currentTarget) e.currentTarget.blur();
    if (hasSeq) {
      playTtsSequence({ key: resolvedKey, items, accent, rate, force });
    } else {
      playTts({ key: resolvedKey, text, wordId, content, accent, rate, force });
    }
  };
  const size = iconSize || (variant === "mini" ? 11.5 : variant === "pill" ? 12.5 : 13.5);
  const displayLabel = isPlaying ? playingLabel || label : label;
  const resolvedTitle = isError ? ttsState.error || "朗读失败，点此重试" : isPlaying ? "停止朗读" : isLoading ? "正在生成语音…" : title || (rate === "slow" ? "慢速跟读" : "朗读");
  return /* @__PURE__ */ import_react11.default.createElement(
    "button",
    {
      type: "button",
      className: "eg-spk eg-spk-" + variant + (isPlaying ? " is-playing" : "") + (isLoading ? " is-loading" : "") + (isError ? " is-error" : "") + (className ? " " + className : ""),
      title: resolvedTitle,
      "aria-label": isPlaying ? "停止朗读" : isLoading ? "取消朗读" : ariaLabel || resolvedTitle,
      "aria-pressed": isPlaying ? "true" : "false",
      tabIndex,
      onClick: handleClick
    },
    isLoading ? /* @__PURE__ */ import_react11.default.createElement("span", { className: "eg-spin eg-spk-spin", "aria-hidden": "true" }) : /* @__PURE__ */ import_react11.default.createElement(SpeakIcon, { status, size }),
    displayLabel ? /* @__PURE__ */ import_react11.default.createElement("span", { className: "eg-spk-lbl" }, displayLabel) : null
  );
}

// src/client/shell/useBoardGeom.js
var import_react12 = require("react");

// src/client/shell/geom.js
var clamp2 = (v, lo, hi) => Math.min(Math.max(v, lo), hi);
var GEOM_KEY = "eg-board-geom-v3";
var MIN_TOP = 44;
var EDGE_PAD = 8;
function loadGeom() {
  try {
    const g = JSON.parse(localStorage.getItem(GEOM_KEY) || "null");
    if (g && Number.isFinite(g.x) && Number.isFinite(g.y) && Number.isFinite(g.w) && Number.isFinite(g.h) && g.w > 0 && g.h > 0) {
      return g;
    }
  } catch {
  }
  return null;
}
function fitGeom(g) {
  const vw = window.innerWidth || 1200;
  const vh = window.innerHeight || 800;
  const w = clamp2(g.w, 240, Math.max(240, vw - EDGE_PAD * 2));
  const h = clamp2(g.h, 170, Math.max(170, vh - MIN_TOP - EDGE_PAD));
  const x = clamp2(g.x, EDGE_PAD, Math.max(EDGE_PAD, vw - w - EDGE_PAD));
  const y = clamp2(g.y, MIN_TOP, Math.max(MIN_TOP, vh - 44));
  return { x, y, w, h };
}
function pillAnchorGeom() {
  const vw = window.innerWidth || 1200;
  const vh = window.innerHeight || 800;
  const w = 400;
  const h = 440;
  let cx = vw / 2;
  let bottom = vh - 120;
  try {
    const pill = document.querySelector(".eg-pill");
    if (pill) {
      const r = pill.getBoundingClientRect();
      if (r && r.width) {
        cx = r.left + r.width / 2;
        bottom = r.top - 10;
      }
    }
  } catch {
  }
  return fitGeom({ w, h, x: Math.round(cx - w / 2), y: Math.round(bottom - h) });
}

// src/client/shell/useBoardGeom.js
function useBoardGeom(open) {
  const [geom, setGeom] = (0, import_react12.useState)(() => {
    const saved = loadGeom();
    if (saved) return fitGeom(saved);
    return pillAnchorGeom();
  });
  const geomRef = (0, import_react12.useRef)(geom);
  (0, import_react12.useEffect)(() => {
    geomRef.current = geom;
  }, [geom]);
  const anchoredRef = (0, import_react12.useRef)(false);
  (0, import_react12.useEffect)(() => {
    if (open && !anchoredRef.current) {
      anchoredRef.current = true;
      if (!loadGeom()) setGeom(pillAnchorGeom());
    }
  }, [open]);
  (0, import_react12.useEffect)(() => {
    const onResize = () => setGeom((g) => fitGeom(g));
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);
  const saveGeom = (0, import_react12.useCallback)(() => {
    try {
      localStorage.setItem(GEOM_KEY, JSON.stringify(geomRef.current));
    } catch {
    }
  }, []);
  const dragRef = (0, import_react12.useRef)(null);
  const resizeRef = (0, import_react12.useRef)(null);
  const [dragging, setDragging] = (0, import_react12.useState)(false);
  const [resizing, setResizing] = (0, import_react12.useState)(false);
  (0, import_react12.useEffect)(() => {
    if (open) return;
    dragRef.current = null;
    resizeRef.current = null;
    setDragging(false);
    setResizing(false);
  }, [open]);
  const onPanelDown = (0, import_react12.useCallback)((e) => {
    if (e.button !== 0 || dragRef.current) return;
    const t = e.target;
    const el = t && t.nodeType === 1 ? t : t && t.parentElement;
    if (!el || !el.closest || !el.closest(".eg-head")) return;
    if (el.closest(
      "button, textarea, input, select, label, a, summary, [contenteditable], [data-nodrag], .eg-resize"
    ))
      return;
    e.preventDefault();
    dragRef.current = { id: e.pointerId, sx: e.clientX, sy: e.clientY, g0: geomRef.current, moved: false };
    setDragging(true);
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
    }
  }, []);
  const onPanelMove = (0, import_react12.useCallback)((e) => {
    const d = dragRef.current;
    if (!d || d.id !== e.pointerId) return;
    const dx = e.clientX - d.sx;
    const dy = e.clientY - d.sy;
    if (Math.abs(dx) > 2 || Math.abs(dy) > 2) d.moved = true;
    const x = clamp(d.g0.x + dx, EDGE_PAD, Math.max(EDGE_PAD, window.innerWidth - d.g0.w - EDGE_PAD));
    const y = clamp(d.g0.y + dy, MIN_TOP, Math.max(MIN_TOP, window.innerHeight - 44));
    const next = { x, y, w: d.g0.w, h: d.g0.h };
    geomRef.current = next;
    setGeom(next);
  }, []);
  const onPanelUp = (0, import_react12.useCallback)(
    (e) => {
      const d = dragRef.current;
      if (!d || d.id !== e.pointerId) return;
      dragRef.current = null;
      setDragging(false);
      try {
        if (e.currentTarget.hasPointerCapture(d.id)) e.currentTarget.releasePointerCapture(d.id);
      } catch {
      }
      if (d.moved) saveGeom();
    },
    [saveGeom]
  );
  const onResizeDown = (0, import_react12.useCallback)((e) => {
    if (e.button !== 0 || resizeRef.current) return;
    e.preventDefault();
    e.stopPropagation();
    resizeRef.current = { id: e.pointerId, sx: e.clientX, sy: e.clientY, g0: geomRef.current, moved: false };
    setResizing(true);
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
    }
  }, []);
  const onResizeMove = (0, import_react12.useCallback)((e) => {
    const d = resizeRef.current;
    if (!d || d.id !== e.pointerId) return;
    const dx = e.clientX - d.sx;
    const dy = e.clientY - d.sy;
    if (Math.abs(dx) > 2 || Math.abs(dy) > 2) d.moved = true;
    const maxW = Math.max(240, window.innerWidth - d.g0.x - EDGE_PAD);
    const maxH = Math.max(
      170,
      Math.min(window.innerHeight - MIN_TOP - EDGE_PAD, Math.max(d.g0.h, window.innerHeight - d.g0.y - EDGE_PAD))
    );
    const w = clamp(d.g0.w + dx, 240, maxW);
    const h = clamp(d.g0.h + dy, 170, maxH);
    const next = { x: d.g0.x, y: d.g0.y, w, h };
    geomRef.current = next;
    setGeom(next);
  }, []);
  const onResizeUp = (0, import_react12.useCallback)(
    (e) => {
      const d = resizeRef.current;
      if (!d || d.id !== e.pointerId) return;
      resizeRef.current = null;
      setResizing(false);
      try {
        if (e.currentTarget.hasPointerCapture(d.id)) e.currentTarget.releasePointerCapture(d.id);
      } catch {
      }
      if (d.moved) saveGeom();
    },
    [saveGeom]
  );
  return {
    geom,
    dragging,
    resizing,
    onPanelDown,
    onPanelMove,
    onPanelUp,
    onResizeDown,
    onResizeMove,
    onResizeUp
  };
}

// src/client/features/phrase/usePhraseDrill.js
var import_react13 = require("react");
function usePhraseDrill({ open, active }) {
  const [card, setCard] = (0, import_react13.useState)(null);
  const [answer, setAnswer] = (0, import_react13.useState)("");
  const [submittedAnswer, setSubmittedAnswer] = (0, import_react13.useState)("");
  const [feedback, setFeedback] = (0, import_react13.useState)(null);
  const [attempt, setAttempt] = (0, import_react13.useState)(0);
  const [prevScore, setPrevScore] = (0, import_react13.useState)(null);
  const [retryFocusTick, setRetryFocusTick] = (0, import_react13.useState)(0);
  const [busy, setBusy] = (0, import_react13.useState)(false);
  const [streaming, setStreaming] = (0, import_react13.useState)(false);
  const [error, setError] = (0, import_react13.useState)("");
  const lastScoreRef = (0, import_react13.useRef)(null);
  const startedRef = (0, import_react13.useRef)(false);
  const genRef = (0, import_react13.useRef)(0);
  const abortRef = (0, import_react13.useRef)(null);
  (0, import_react13.useEffect)(() => {
    return () => {
      if (abortRef.current) abortRef.current.abort();
    };
  }, []);
  const loadNext = (0, import_react13.useCallback)(async () => {
    stopTts();
    const gen = ++genRef.current;
    if (abortRef.current) abortRef.current.abort();
    const ac = new AbortController();
    abortRef.current = ac;
    setStreaming(true);
    setError("");
    setAnswer("");
    setSubmittedAnswer("");
    setFeedback(null);
    setAttempt(0);
    setPrevScore(null);
    setRetryFocusTick(0);
    lastScoreRef.current = null;
    let pendingSource = "";
    setCard({
      id: "",
      zh: "",
      hint: "",
      bankWords: [],
      source: "",
      streaming: true,
      zhDone: false,
      stage: "connecting",
      turnKey: gen
    });
    try {
      const data = await apiStream("/next/stream", {
        body: JSON.stringify({ sessionId: store.sessionId || "" }),
        signal: ac.signal,
        onEvent(event, payload) {
          if (gen !== genRef.current || ac.signal.aborted) return;
          if (event === "status" && payload && typeof payload.stage === "string") {
            if (payload.stage === "retrying") {
              setAnswer("");
              setCard(
                (prev) => prev && prev.turnKey === gen ? { ...prev, zh: "", zhDone: false, stage: "retrying" } : prev
              );
            } else {
              setCard((prev) => prev && prev.turnKey === gen && !prev.zh ? { ...prev, stage: payload.stage } : prev);
            }
          } else if (event === "meta" && payload && typeof payload.source === "string") {
            pendingSource = payload.source;
            setCard((prev) => prev && prev.turnKey === gen ? { ...prev, source: payload.source } : prev);
          } else if (event === "zh" && payload && typeof payload.zh === "string") {
            setCard((prev) => {
              if (prev && prev.turnKey === gen) {
                return { ...prev, zh: payload.zh, zhDone: Boolean(payload.done), stage: "streaming" };
              }
              return {
                id: "",
                zh: payload.zh,
                hint: "",
                bankWords: [],
                source: pendingSource,
                streaming: true,
                zhDone: Boolean(payload.done),
                stage: "streaming",
                turnKey: gen
              };
            });
          }
        }
      });
      if (gen !== genRef.current || ac.signal.aborted) return;
      setCard({ ...data, streaming: false, zhDone: true, stage: "ready", turnKey: gen });
    } catch (e) {
      if (gen !== genRef.current || ac.signal.aborted || e && e.name === "AbortError") return;
      if (e && e.status === 404) {
        try {
          const fallbackData = await api("/next", {
            method: "POST",
            body: JSON.stringify({ sessionId: store.sessionId || "" }),
            signal: ac.signal
          });
          if (gen !== genRef.current || ac.signal.aborted) return;
          setCard({ ...fallbackData, streaming: false, zhDone: true, stage: "ready", turnKey: gen });
          return;
        } catch (fallbackErr) {
          if (gen !== genRef.current || ac.signal.aborted || fallbackErr && fallbackErr.name === "AbortError") return;
          setCard(null);
          setError(fallbackErr && fallbackErr.message || "出题失败");
          return;
        }
      }
      setCard(null);
      setError(e && e.message || "出题失败");
    } finally {
      if (gen === genRef.current) {
        abortRef.current = null;
        setStreaming(false);
      }
    }
  }, []);
  (0, import_react13.useEffect)(() => {
    if (open && active && !card && !feedback && !startedRef.current) {
      startedRef.current = true;
      loadNext();
    }
  }, [open, active, card, feedback, loadNext]);
  const submit = (0, import_react13.useCallback)(async () => {
    if (!card || !card.id || card.streaming || busy || streaming || !String(answer || "").trim()) return;
    const currentAnswer = answer;
    const gen = ++genRef.current;
    if (abortRef.current) abortRef.current.abort();
    const ac = new AbortController();
    abortRef.current = ac;
    setBusy(true);
    setError("");
    try {
      const res = await api("/check", {
        method: "POST",
        body: JSON.stringify({ id: card.id, answer: currentAnswer }),
        signal: ac.signal
      });
      if (gen !== genRef.current || ac.signal.aborted) return;
      setSubmittedAnswer(currentAnswer);
      setPrevScore(lastScoreRef.current);
      lastScoreRef.current = Number.isFinite(Number(res.score)) ? Number(res.score) : 0;
      setAttempt((n) => n + 1);
      setFeedback(res);
      if (res.correct) store.celebrate();
      if (res.summary) store.setStats(res.summary);
    } catch (e) {
      if (gen !== genRef.current || ac.signal.aborted || e && e.name === "AbortError") return;
      setError(e.message || "判分失败");
      if (e.status === 409) {
        setCard((prev) => prev ? { ...prev, id: "" } : prev);
        setFeedback(null);
        setAttempt(0);
        setPrevScore(null);
        lastScoreRef.current = null;
        startedRef.current = true;
      }
    } finally {
      if (gen === genRef.current) {
        abortRef.current = null;
        setBusy(false);
      }
    }
  }, [card, answer, busy, streaming]);
  const retry = (0, import_react13.useCallback)(() => {
    if (!card || busy || streaming) return;
    stopTts();
    setFeedback(null);
    setError("");
    setRetryFocusTick((n) => n + 1);
  }, [card, busy, streaming]);
  const next = (0, import_react13.useCallback)(() => {
    setFeedback(null);
    setSubmittedAnswer("");
    setAttempt(0);
    setPrevScore(null);
    setRetryFocusTick(0);
    lastScoreRef.current = null;
    loadNext();
  }, [loadNext]);
  const reset = (0, import_react13.useCallback)(() => {
    genRef.current += 1;
    if (abortRef.current) {
      abortRef.current.abort();
      abortRef.current = null;
    }
    setCard(null);
    setFeedback(null);
    setAnswer("");
    setSubmittedAnswer("");
    setAttempt(0);
    setPrevScore(null);
    setRetryFocusTick(0);
    setError("");
    setBusy(false);
    setStreaming(false);
    lastScoreRef.current = null;
    startedRef.current = false;
  }, []);
  return {
    card,
    answer,
    setAnswer,
    submittedAnswer,
    feedback,
    attempt,
    prevScore,
    retryFocusTick,
    busy,
    streaming,
    error,
    submit,
    retry,
    next,
    reset
  };
}

// src/client/features/phrase/usePhraseChunk.js
var import_react14 = require("react");
function usePhraseChunk({ open, active }) {
  const [drill, setDrill] = (0, import_react14.useState)({ card: null, result: null, selected: "" });
  const { card, result, selected } = drill;
  const [category, setCategoryState] = (0, import_react14.useState)("all");
  const [busy, setBusy] = (0, import_react14.useState)(false);
  const [masterBusy, setMasterBusy] = (0, import_react14.useState)(false);
  const [error, setError] = (0, import_react14.useState)("");
  const startedRef = (0, import_react14.useRef)(false);
  const genRef = (0, import_react14.useRef)(0);
  const categoryRef = (0, import_react14.useRef)(category);
  categoryRef.current = category;
  const loadNext = (0, import_react14.useCallback)(async ({ excludeChunkKey = "", nextCategory } = {}) => {
    stopTts();
    const targetCategory = nextCategory !== void 0 ? nextCategory : categoryRef.current;
    const gen = ++genRef.current;
    setBusy(true);
    setError("");
    try {
      const data = await api("/phrase/chunk/next", {
        method: "POST",
        body: JSON.stringify({
          category: targetCategory,
          ...excludeChunkKey ? { excludeChunkKey } : {}
        })
      });
      if (gen !== genRef.current) return;
      setDrill({ card: data, result: null, selected: "" });
    } catch (e) {
      if (gen !== genRef.current) return;
      setError(e && e.message || "加载语块失败");
    } finally {
      if (gen === genRef.current) setBusy(false);
    }
  }, []);
  (0, import_react14.useEffect)(() => {
    if (open && active && !card && !startedRef.current) {
      startedRef.current = true;
      loadNext();
    }
  }, [open, active, card, loadNext]);
  const chooseOption = (0, import_react14.useCallback)(
    async (option) => {
      if (!card || !card.id || card.done || busy || result) return;
      if (!String(option || "").trim()) return;
      const gen = ++genRef.current;
      setBusy(true);
      setError("");
      setDrill((prev) => prev.card && prev.card.id === card.id ? { ...prev, selected: option } : prev);
      try {
        const res = await api("/phrase/chunk/check", {
          method: "POST",
          body: JSON.stringify({
            id: card.id,
            answer: option,
            inputMode: "choice"
          })
        });
        if (gen !== genRef.current) return;
        setDrill((prev) => prev.card && prev.card.id === card.id ? { ...prev, result: res } : prev);
        if (res.ok) store.celebrate();
        if (res.summary) store.setStats(res.summary);
      } catch (e) {
        if (gen !== genRef.current) return;
        setError(e && e.message || "判定失败");
        if (e && e.status === 409) {
          startedRef.current = true;
          setDrill({ card: null, result: null, selected: "" });
        } else {
          setDrill((prev) => prev.card && prev.card.id === card.id ? { ...prev, selected: "" } : prev);
        }
      } finally {
        if (gen === genRef.current) setBusy(false);
      }
    },
    [card, busy, result]
  );
  const next = (0, import_react14.useCallback)(() => {
    if (busy) return;
    const excludeChunkKey = card && card.chunkKey ? card.chunkKey : "";
    startedRef.current = true;
    loadNext({ excludeChunkKey });
  }, [busy, card, loadNext]);
  const setCategory = (0, import_react14.useCallback)(
    (nextCat) => {
      const normalized = typeof nextCat === "string" && nextCat ? nextCat : "all";
      if (normalized === categoryRef.current && card) return;
      categoryRef.current = normalized;
      setCategoryState(normalized);
      startedRef.current = true;
      loadNext({ nextCategory: normalized });
    },
    [card, loadNext]
  );
  const toggleMaster = (0, import_react14.useCallback)(async () => {
    if (!result || !result.chunk || !result.chunk.key || busy || masterBusy) return;
    const targetKey = result.chunk.key;
    const nextMastered = !result.mastered;
    const gen = genRef.current;
    setMasterBusy(true);
    try {
      const res = await api("/phrase/chunk/master", {
        method: "POST",
        body: JSON.stringify({ key: targetKey, mastered: nextMastered })
      });
      if (gen !== genRef.current) return;
      const mastered = Boolean(res && res.mastered);
      const fallbackText = mastered ? "已掌握" : "1 天后复习";
      const nextReviewText = res && res.nextReviewText || fallbackText;
      setDrill((prev) => {
        if (!prev.result || !prev.result.chunk || prev.result.chunk.key !== targetKey) return prev;
        return {
          ...prev,
          result: {
            ...prev.result,
            mastered,
            nextReviewText
          }
        };
      });
    } catch (e) {
      if (gen !== genRef.current) return;
      setError(e && e.message || "更新语块状态失败");
    } finally {
      if (gen === genRef.current) setMasterBusy(false);
    }
  }, [result, busy, masterBusy]);
  const reset = (0, import_react14.useCallback)(() => {
    genRef.current += 1;
    setDrill({ card: null, result: null, selected: "" });
    setBusy(false);
    setMasterBusy(false);
    setError("");
    startedRef.current = false;
  }, []);
  return {
    card,
    result,
    category,
    selected,
    busy,
    masterBusy,
    error,
    chooseOption,
    next,
    setCategory,
    toggleMaster,
    reset,
    reload: loadNext
  };
}

// src/client/features/phrase/PhraseModeBar.jsx
var import_react16 = __toESM(require("react"), 1);

// src/client/components/SlidingTabs.jsx
var import_react15 = __toESM(require("react"), 1);
function SlidingTabs({
  items,
  value,
  onChange,
  onHoverChange,
  ariaLabel,
  role = "tablist",
  className = "",
  itemClassName = "",
  indicatorClassName = "eg-seg-indicator",
  disabled = false,
  measureDeps = []
}) {
  const [slider, setSlider] = (0, import_react15.useState)({ left: 0, width: 0, ready: false });
  const listRef = (0, import_react15.useRef)(null);
  const itemRefs = (0, import_react15.useRef)({});
  const list = Array.isArray(items) ? items : [];
  const isTablist = role === "tablist";
  useIsoLayoutEffect(() => {
    const measure = () => {
      const el = itemRefs.current && itemRefs.current[value];
      if (!el) return;
      const left = el.offsetLeft;
      const width = el.offsetWidth;
      setSlider(
        (prev) => prev.ready && prev.left === left && prev.width === width ? prev : { left, width, ready: true }
      );
    };
    measure();
    const raf = typeof requestAnimationFrame === "function" ? requestAnimationFrame(measure) : 0;
    let ro = null;
    if (typeof ResizeObserver === "function" && listRef.current) {
      ro = new ResizeObserver(measure);
      ro.observe(listRef.current);
    }
    return () => {
      if (raf && typeof cancelAnimationFrame === "function") cancelAnimationFrame(raf);
      if (ro) ro.disconnect();
    };
  }, [value, list.length, ...measureDeps]);
  return /* @__PURE__ */ import_react15.default.createElement(
    "div",
    {
      ref: listRef,
      className: className + (slider.ready ? " has-slider" : ""),
      role,
      "aria-label": ariaLabel,
      onMouseLeave: () => onHoverChange && onHoverChange("")
    },
    slider.ready ? /* @__PURE__ */ import_react15.default.createElement(
      "span",
      {
        className: indicatorClassName,
        "aria-hidden": "true",
        style: { transform: "translateX(" + slider.left + "px)", width: slider.width + "px" }
      }
    ) : null,
    list.map((item) => {
      const active = item.id === value;
      const itemDisabled = Boolean(disabled || item.disabled);
      return /* @__PURE__ */ import_react15.default.createElement(
        "button",
        {
          key: item.id,
          ref: (el) => {
            itemRefs.current[item.id] = el;
          },
          type: "button",
          role: isTablist ? "tab" : void 0,
          "aria-selected": isTablist ? active ? "true" : "false" : void 0,
          "aria-pressed": !isTablist ? active ? "true" : "false" : void 0,
          className: itemClassName + (active ? " active" : ""),
          title: item.title,
          disabled: itemDisabled,
          onMouseEnter: () => onHoverChange && onHoverChange(item.id),
          onFocus: () => onHoverChange && onHoverChange(item.id),
          onBlur: () => onHoverChange && onHoverChange((prev) => prev === item.id ? "" : prev),
          onClick: () => onChange && onChange(item.id)
        },
        /* @__PURE__ */ import_react15.default.createElement("span", null, item.label),
        item.badge !== void 0 && item.badge !== null && item.badge !== "" ? /* @__PURE__ */ import_react15.default.createElement("span", { className: "eg-srs-due" }, String(item.badge)) : null,
        item.dot ? /* @__PURE__ */ import_react15.default.createElement("i", { className: "eg-weekly-dot", "aria-label": item.dotLabel }) : null
      );
    })
  );
}

// src/client/features/phrase/PhraseModeBar.jsx
var PHRASE_MODES = [
  { id: "chunk", label: "极速语块", title: "纯本地 0 延迟 · 高频口语 4 选 1 速刷" },
  { id: "context", label: "语境翻译", title: "AI 按话题、词库或当前会话出题并深度批改" }
];
function PhraseModeBar({ mode, onSwitchMode }) {
  const [hoverMode, setHoverMode] = (0, import_react16.useState)("");
  const shown = PHRASE_MODES.find((m) => m.id === (hoverMode || mode)) || PHRASE_MODES[0];
  return /* @__PURE__ */ import_react16.default.createElement("div", { className: "eg-phrase-bar", "data-nodrag": "true" }, /* @__PURE__ */ import_react16.default.createElement(
    SlidingTabs,
    {
      items: PHRASE_MODES,
      value: mode,
      onChange: onSwitchMode,
      onHoverChange: setHoverMode,
      ariaLabel: "短语训练模式",
      className: "eg-phrase-modes",
      itemClassName: "eg-phrase-mode",
      indicatorClassName: "eg-phrase-indicator"
    }
  ), /* @__PURE__ */ import_react16.default.createElement("div", { className: "eg-phrase-hint" }, shown.title));
}

// src/client/features/phrase/PhraseChunkView.jsx
var import_react17 = __toESM(require("react"), 1);

// src/shared/text.js
function normalize(text) {
  return String(text || "").normalize("NFKC").toLowerCase().replace(/[\u2018\u2019]/g, "'").replace(/[\u201c\u201d]/g, '"').replace(/[.!?,;:]+$/g, "").replace(/\s+/g, " ").trim();
}
function escapeRegExp(text) {
  return String(text || "").replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

// src/client/core/text.js
var POS_LABELS = {
  n: "名词",
  v: "动词",
  adj: "形容词",
  adv: "副词",
  prep: "介词",
  pron: "代词",
  conj: "连词",
  num: "数词",
  art: "冠词",
  aux: "助动词",
  int: "感叹词",
  phrase: "短语",
  idiom: "习语"
};
function formatPos(pos) {
  const parts = String(pos || "").toLowerCase().split(/[\/,&\s]+/).map((p) => p.replace(/\.+$/, "")).filter(Boolean).map((p) => p === "vt" || p === "vi" ? "v" : p);
  const unique = [...new Set(parts)];
  if (!unique.length) return "";
  return unique.map((p) => {
    if (p === "phrase" || p === "idiom") return POS_LABELS[p];
    return POS_LABELS[p] ? POS_LABELS[p] + " " + p + "." : p;
  }).join(" / ");
}
function splitOutsideParens(str, seps) {
  const out = [];
  let depth = 0;
  let start = 0;
  for (let i = 0; i < str.length; i += 1) {
    const ch = str[i];
    if (ch === "(" || ch === "（" || ch === "[" || ch === "【") depth += 1;
    else if ((ch === ")" || ch === "）" || ch === "]" || ch === "】") && depth > 0) depth -= 1;
    else if (depth === 0 && seps.includes(ch)) {
      out.push(str.slice(start, i));
      start = i + 1;
    }
  }
  out.push(str.slice(start));
  return out;
}
function formatMeaning(raw) {
  const source = String(raw || "").trim();
  if (!source) return "";
  const seen = /* @__PURE__ */ new Set();
  const groups = [];
  for (const rawGroup of splitOutsideParens(source, ";；")) {
    const terms = [];
    for (const rawTerm of splitOutsideParens(rawGroup, ",，、")) {
      const term = rawTerm.trim().replace(/\s+/g, " ");
      if (!term) continue;
      const key = term.toLowerCase().replace(/\s+/g, "");
      if (seen.has(key)) continue;
      seen.add(key);
      terms.push(term);
    }
    if (terms.length) groups.push(terms.join("、"));
  }
  return groups.length ? groups.join("；") : source;
}
function splitByWord(text, word) {
  const source = String(text || "");
  const target = String(word || "");
  if (!target) return [source];
  return source.split(new RegExp("(" + escapeRegExp(target) + ")", "gi"));
}
function splitByTerms(text, terms) {
  const source = String(text || "");
  const clean = (Array.isArray(terms) ? terms : []).map((t) => String(t || "").trim()).filter(Boolean).sort((a, b) => b.length - a.length);
  if (!source || !clean.length) return [source];
  const pattern = clean.map((t) => /\s/.test(t) ? escapeRegExp(t) : "\\b" + escapeRegExp(t) + "\\b").join("|");
  try {
    return source.split(new RegExp("(" + pattern + ")", "gi"));
  } catch {
    return [source];
  }
}
function normalizeEnglish(text) {
  return normalize(text);
}
function isEditableElement(el) {
  if (!el) return false;
  if (el.isContentEditable) return true;
  if (typeof el.closest !== "function") return false;
  return Boolean(
    el.closest(
      'textarea, input:not([disabled]), select, [contenteditable=""], [contenteditable="true"], [contenteditable="plaintext-only"], [role="textbox"]'
    )
  );
}

// src/client/features/phrase/PhraseChunkView.jsx
var CATEGORIES = [
  { id: "all", label: "全部" },
  { id: "phrasal", label: "短语动词" },
  { id: "frame", label: "句型框架" },
  { id: "collocation", label: "高频搭配" },
  { id: "marker", label: "口语过渡" }
];
function normOpt(s) {
  return String(s || "").trim().toLowerCase();
}
function PhraseChunkView({ chunkDrill, open, active }) {
  const {
    card,
    result,
    category,
    selected,
    busy,
    masterBusy,
    error,
    chooseOption,
    next,
    setCategory,
    toggleMaster,
    reload
  } = chunkDrill;
  const answered = Boolean(result);
  (0, import_react17.useEffect)(() => {
    if (!open || !active || !card || card.done) return void 0;
    const onKeyDown = (e) => {
      if (e.isComposing || e.metaKey || e.ctrlKey || e.altKey) return;
      const el = e.target;
      const inInput = isEditableElement(el);
      if (!answered) {
        if (!inInput && !busy) {
          const idx = ["1", "2", "3", "4"].indexOf(e.key);
          if (idx >= 0 && Array.isArray(card.options) && card.options[idx]) {
            e.preventDefault();
            chooseOption(card.options[idx]);
          }
        }
        return;
      }
      if ((e.key === "Enter" || e.key === " ") && !inInput && !(el && el.closest && el.closest("button, a"))) {
        e.preventDefault();
        if (!busy) next();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, active, card, answered, busy, chooseOption, next]);
  const controls = /* @__PURE__ */ import_react17.default.createElement("div", { className: "eg-chunk-controls", "data-nodrag": "true" }, /* @__PURE__ */ import_react17.default.createElement("div", { className: "eg-chunk-cats", role: "group", "aria-label": "语块分类" }, CATEGORIES.map((c) => /* @__PURE__ */ import_react17.default.createElement(
    "button",
    {
      key: c.id,
      type: "button",
      className: "eg-chunk-cat" + (category === c.id ? " active" : ""),
      "aria-pressed": category === c.id ? "true" : "false",
      disabled: busy || masterBusy,
      onClick: () => setCategory(c.id)
    },
    c.label
  ))));
  if (!card) {
    return /* @__PURE__ */ import_react17.default.createElement("div", { className: "eg-chunk" }, controls, /* @__PURE__ */ import_react17.default.createElement("div", { className: "eg-chunk-stage", key: "empty" }, error ? /* @__PURE__ */ import_react17.default.createElement("div", null, /* @__PURE__ */ import_react17.default.createElement("div", { className: "eg-err" }, error), /* @__PURE__ */ import_react17.default.createElement("div", { className: "eg-foot" }, /* @__PURE__ */ import_react17.default.createElement("button", { className: "eg-btn primary", onClick: () => reload(), disabled: busy }, "重试"))) : /* @__PURE__ */ import_react17.default.createElement("div", { className: "eg-loading is-stage" }, /* @__PURE__ */ import_react17.default.createElement("span", { className: "eg-spin" }), "正在加载语块…")));
  }
  if (card.done) {
    return /* @__PURE__ */ import_react17.default.createElement("div", { className: "eg-chunk" }, controls, /* @__PURE__ */ import_react17.default.createElement("div", { className: "eg-chunk-stage", key: "done-" + (card.category || "all") }, /* @__PURE__ */ import_react17.default.createElement("div", { className: "eg-chunk-done" }, /* @__PURE__ */ import_react17.default.createElement("div", { className: "eg-chunk-done-title" }, card.category === "all" ? "全部语块都已掌握 🎉" : `「${card.categoryLabel}」已全部掌握 🎉`), /* @__PURE__ */ import_react17.default.createElement("div", { className: "eg-chunk-done-sub" }, `已掌握 ${card.masteredCount || 0} / ${card.totalCount || 0} 个高频口语语块。`), card.category !== "all" ? /* @__PURE__ */ import_react17.default.createElement("button", { className: "eg-btn primary", onClick: () => setCategory("all"), disabled: busy }, "查看全部分类") : null)));
  }
  const beforeText = result ? result.before : card.before;
  const afterText = result ? result.after : card.after;
  const zhText = result ? result.zh : card.zh;
  const blankText = result ? result.correctAnswer : "______";
  const statusLabel = card.status === "review" ? "复练" : "新语块";
  const options = Array.isArray(card.options) ? card.options : [];
  const correctKey = result ? normOpt(result.correctAnswer) : "";
  const selectedKey = normOpt(selected);
  const fullSentence = answered ? `${beforeText || ""}${blankText || ""}${afterText || ""}`.trim() : "";
  const altSentence = result && result.altExample ? `${result.altExample.before || ""}${result.altExample.answer || ""}${result.altExample.after || ""}`.trim() : "";
  return /* @__PURE__ */ import_react17.default.createElement("div", { className: "eg-chunk" }, controls, /* @__PURE__ */ import_react17.default.createElement("div", { className: "eg-chunk-stage", key: card.id || card.chunkKey || "chunk-stage", inert: busy && answered ? true : void 0 }, /* @__PURE__ */ import_react17.default.createElement("div", { className: "eg-cap eg-cap-row" }, /* @__PURE__ */ import_react17.default.createElement("span", { className: "eg-chunk-pill " + (card.status === "review" ? "is-review" : "is-new") }, statusLabel), card.categoryLabel ? /* @__PURE__ */ import_react17.default.createElement("span", { className: "eg-chunk-pill" }, card.categoryLabel) : null, /* @__PURE__ */ import_react17.default.createElement("span", { className: "eg-chunk-subcap" }, answered ? result.ok ? "答对了 · 秒懂用法" : "记住这个搭配" : "选出最自然的口语语块（按 1-4）")), /* @__PURE__ */ import_react17.default.createElement("div", { className: "eg-chunk-sentence-row" }, /* @__PURE__ */ import_react17.default.createElement("div", { className: "eg-chunk-sentence" }, /* @__PURE__ */ import_react17.default.createElement("span", null, beforeText), /* @__PURE__ */ import_react17.default.createElement(
    "span",
    {
      className: "eg-chunk-blank" + (result ? result.ok ? " is-ok" : " is-bad" : " is-empty")
    },
    blankText
  ), /* @__PURE__ */ import_react17.default.createElement("span", null, afterText)), fullSentence ? /* @__PURE__ */ import_react17.default.createElement(
    SpeakButton,
    {
      speakKey: "chunk-sent-" + (card.id || card.chunkKey),
      text: fullSentence,
      variant: "icon",
      title: "朗读完整例句",
      ariaLabel: "朗读完整例句"
    }
  ) : null), /* @__PURE__ */ import_react17.default.createElement("div", { className: "eg-chunk-zh-line" }, zhText), options.length ? /* @__PURE__ */ import_react17.default.createElement("div", { className: "eg-chunk-opts", "data-nodrag": "true" }, options.map((opt, idx) => {
    const key = normOpt(opt);
    const isCorrect = answered && key === correctKey;
    const isWrong = answered && selectedKey && key === selectedKey && !isCorrect;
    const isDim = answered && !isCorrect && !isWrong;
    return /* @__PURE__ */ import_react17.default.createElement(
      "button",
      {
        key: opt + idx,
        type: "button",
        className: "eg-chunk-opt" + (isCorrect ? " is-correct" : "") + (isWrong ? " is-wrong" : "") + (isDim ? " is-dim" : ""),
        disabled: busy || answered,
        onClick: () => chooseOption(opt)
      },
      /* @__PURE__ */ import_react17.default.createElement("kbd", { "aria-hidden": "true" }, idx + 1),
      /* @__PURE__ */ import_react17.default.createElement("span", { className: "txt" }, opt)
    );
  })) : null, error ? /* @__PURE__ */ import_react17.default.createElement("div", { className: "eg-err" }, error) : null, result ? /* @__PURE__ */ import_react17.default.createElement("div", { className: "eg-chunk-reveal" }, /* @__PURE__ */ import_react17.default.createElement("div", { className: "eg-chunk-card" }, /* @__PURE__ */ import_react17.default.createElement("div", { className: "eg-chunk-card-head" }, /* @__PURE__ */ import_react17.default.createElement("div", { className: "eg-chunk-card-title" }, /* @__PURE__ */ import_react17.default.createElement("span", { className: "en" }, result.chunk.en), /* @__PURE__ */ import_react17.default.createElement(
    SpeakButton,
    {
      speakKey: "chunk-term-" + (card.chunkKey || result.chunk.en),
      text: result.chunk.en,
      variant: "mini",
      title: "朗读该语块"
    }
  ), /* @__PURE__ */ import_react17.default.createElement("span", { className: "zh" }, result.chunk.zh)), result.nextReviewText ? /* @__PURE__ */ import_react17.default.createElement("span", { className: "eg-chunk-schedule" }, result.mastered ? "已掌握" : result.nextReviewText) : null), result.chunk.tip ? /* @__PURE__ */ import_react17.default.createElement("div", { className: "eg-chunk-tip" }, /* @__PURE__ */ import_react17.default.createElement("span", { className: "b" }, "点拨"), /* @__PURE__ */ import_react17.default.createElement("span", null, result.chunk.tip)) : null, result.altExample ? /* @__PURE__ */ import_react17.default.createElement("div", { className: "eg-chunk-alt" }, /* @__PURE__ */ import_react17.default.createElement("div", { className: "eg-chunk-alt-head" }, /* @__PURE__ */ import_react17.default.createElement("span", { className: "b" }, "换个场景"), altSentence ? /* @__PURE__ */ import_react17.default.createElement(
    SpeakButton,
    {
      speakKey: "chunk-alt-" + (card.id || card.chunkKey),
      text: altSentence,
      variant: "mini",
      title: "朗读场景例句"
    }
  ) : null), /* @__PURE__ */ import_react17.default.createElement("div", { className: "eg-chunk-alt-en" }, /* @__PURE__ */ import_react17.default.createElement("span", null, result.altExample.before), /* @__PURE__ */ import_react17.default.createElement("mark", { className: "eg-eg-hit" }, result.altExample.answer), /* @__PURE__ */ import_react17.default.createElement("span", null, result.altExample.after)), /* @__PURE__ */ import_react17.default.createElement("div", { className: "eg-chunk-alt-zh" }, result.altExample.zh)) : null), /* @__PURE__ */ import_react17.default.createElement("div", { className: "eg-chunk-foot" }, /* @__PURE__ */ import_react17.default.createElement(
    "button",
    {
      className: "eg-btn primary",
      onClick: next,
      onPointerDown: bounceButton,
      disabled: busy || masterBusy,
      title: "回车或空格进入下一题"
    },
    "下一题 →"
  ), /* @__PURE__ */ import_react17.default.createElement(
    "button",
    {
      type: "button",
      className: "eg-btn ghost eg-chunk-master-btn" + (result.mastered ? " is-mastered" : ""),
      onClick: toggleMaster,
      disabled: busy || masterBusy,
      title: result.mastered ? "取消已掌握，重新加入后台复练" : "已彻底掌握，之后不再出这题"
    },
    result.mastered ? "✓ 已掌握" : "已掌握"
  ), /* @__PURE__ */ import_react17.default.createElement("span", { className: "eg-kbd", title: "按 Enter 或 Space 进入下一题" }, /* @__PURE__ */ import_react17.default.createElement("kbd", null, "↵"), " 下一题"))) : null));
}

// src/client/features/phrase/PhraseView.jsx
var import_react21 = __toESM(require("react"), 1);

// src/client/features/phrase/PhraseFeedback.jsx
var import_react20 = __toESM(require("react"), 1);

// src/client/core/clipboard.js
var import_react18 = __toESM(require("react"), 1);
var { useState: useState12, useRef: useRef9, useCallback: useCallback6, useEffect: useEffect14 } = import_react18.default;
async function copyToClipboard(text) {
  const s = String(text ?? "");
  if (!s) return false;
  try {
    if (navigator?.clipboard?.writeText) {
      await navigator.clipboard.writeText(s);
      return true;
    }
  } catch {
  }
  try {
    const ta = document.createElement("textarea");
    ta.value = s;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.top = "-1000px";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(ta);
    return !!ok;
  } catch {
    return false;
  }
}
function useCopyFeedback(durationMs = 1500) {
  const [copiedKey, setCopiedKey] = useState12(null);
  const timerRef = useRef9(null);
  useEffect14(() => () => {
    if (timerRef.current) clearTimeout(timerRef.current);
  }, []);
  const copy = useCallback6(async (text, key = true) => {
    const ok = await copyToClipboard(text);
    if (!ok) return false;
    setCopiedKey(key);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      timerRef.current = null;
      setCopiedKey(null);
    }, durationMs);
    return true;
  }, [durationMs]);
  const reset = useCallback6(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    setCopiedKey(null);
  }, []);
  return { copiedKey, copied: !!copiedKey, copy, reset };
}

// src/client/components/ScoreRing.jsx
var import_react19 = __toESM(require("react"), 1);
function ScoreRing({ score, displayScore }) {
  const clamped = clamp(Number(score) || 0, 0, 100);
  const [drawn, setDrawn] = (0, import_react19.useState)(() => prefersReducedMotion());
  (0, import_react19.useEffect)(() => {
    if (prefersReducedMotion()) {
      setDrawn(true);
      return void 0;
    }
    setDrawn(false);
    let raf2 = 0;
    const raf1 = requestAnimationFrame(() => {
      raf2 = requestAnimationFrame(() => setDrawn(true));
    });
    return () => {
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
    };
  }, [clamped]);
  const r = 20;
  const c = 2 * Math.PI * r;
  const offset = drawn ? c * (1 - clamped / 100) : c;
  return /* @__PURE__ */ import_react19.default.createElement("div", { className: "eg-ring", "aria-label": "得分 " + clamped + " 分" }, /* @__PURE__ */ import_react19.default.createElement("svg", { viewBox: "0 0 50 50", "aria-hidden": "true" }, /* @__PURE__ */ import_react19.default.createElement("circle", { className: "eg-ring-track", cx: 25, cy: 25, r }), clamped > 0 ? /* @__PURE__ */ import_react19.default.createElement(
    "circle",
    {
      className: "eg-ring-arc",
      cx: 25,
      cy: 25,
      r,
      strokeDasharray: c.toFixed(2),
      strokeDashoffset: offset.toFixed(2)
    }
  ) : null), /* @__PURE__ */ import_react19.default.createElement("span", { className: "eg-ring-val" }, /* @__PURE__ */ import_react19.default.createElement("strong", null, displayScore), /* @__PURE__ */ import_react19.default.createElement("small", null, "分")));
}

// src/client/features/phrase/phraseVerdict.js
function phraseVerdict(feedback) {
  const score = clamp(Number(feedback && feedback.score) || 0, 0, 100);
  if (feedback && feedback.correct) {
    if (feedback.exact || score >= 98) {
      return { tone: "ok", title: "完全正确", sub: "表达精准自然，无可挑剔。" };
    }
    if (score >= 88) {
      return { tone: "ok", title: "表达地道", sub: "语义准确，用词自然流畅。" };
    }
    return { tone: "ok", title: "译得不错", sub: "核心意思到位，可对照参考打磨细节。" };
  }
  if (score >= 55) {
    return { tone: "warn", title: "还差一点", sub: "方向已接近，修正细节后再试一次。" };
  }
  if (score > 0) {
    return { tone: "bad", title: "还需调整", sub: "语义或语法有偏差，对照参考重练一遍。" };
  }
  return { tone: "bad", title: "暂未得分", sub: "对照原句和参考译文，重新组织英文再试一次。" };
}

// src/client/features/phrase/PhraseFeedback.jsx
function hasAnalysisContent(data) {
  return Boolean(
    data && (data.orderNote || Array.isArray(data.blocks) && data.blocks.length > 0 || Array.isArray(data.points) && data.points.length > 0)
  );
}
function PhraseFeedback({
  open = true,
  card,
  answer,
  submittedAnswer,
  feedback,
  attempt,
  prevScore,
  busy,
  onRetry,
  onNext
}) {
  const { copied, copy, reset: resetCopy } = useCopyFeedback(1600);
  const ttsEnabled = useSharedSelector((s) => !(s.settings && s.settings.ttsEnabled === false));
  const ttsState = useTtsState();
  const explainAbortRef = (0, import_react20.useRef)(null);
  const bodyRef = (0, import_react20.useRef)(null);
  const initialAnalysis = feedback && feedback.analysis ? feedback.analysis : null;
  const [analysis, setAnalysis] = (0, import_react20.useState)(initialAnalysis);
  const [analysisOpen, setAnalysisOpen] = (0, import_react20.useState)(
    () => Boolean(initialAnalysis && (!feedback.correct || clamp(Number(feedback.score) || 0, 0, 100) < 88))
  );
  const [analysisLoading, setAnalysisLoading] = (0, import_react20.useState)(false);
  const [analysisError, setAnalysisError] = (0, import_react20.useState)("");
  const displayScore = useCountUp(feedback ? feedback.score : 0, !!feedback);
  const bodyFade = useScrollFade(bodyRef, [feedback, analysisOpen, analysisLoading, analysis, analysisError]);
  (0, import_react20.useEffect)(() => {
    resetCopy();
    if (explainAbortRef.current) {
      explainAbortRef.current.abort();
      explainAbortRef.current = null;
    }
    const nextAnalysis = feedback && feedback.analysis ? feedback.analysis : null;
    setAnalysis(nextAnalysis);
    setAnalysisOpen(Boolean(nextAnalysis && (!feedback.correct || clamp(Number(feedback.score) || 0, 0, 100) < 88)));
    setAnalysisLoading(false);
    setAnalysisError("");
    return () => {
      if (explainAbortRef.current) {
        explainAbortRef.current.abort();
        explainAbortRef.current = null;
      }
    };
  }, [feedback, resetCopy]);
  (0, import_react20.useEffect)(() => {
    if (!open || !feedback || busy) return void 0;
    const onKeyDown = (e) => {
      if (e.key !== "Enter" || e.isComposing || e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return;
      const el = e.target;
      if (isEditableElement(el) || el && el.closest && el.closest("button, a")) return;
      e.preventDefault();
      if (feedback.correct) onNext();
      else if (onRetry) onRetry();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, feedback, busy, onNext, onRetry]);
  const handleCopy = () => {
    if (feedback && feedback.reference) copy(feedback.reference);
  };
  const ok = !!feedback.correct;
  const verdict = phraseVerdict(feedback);
  const promptZh = feedback.zh || card && card.zh || "";
  const mine = String(submittedAnswer !== void 0 ? submittedAnswer : answer || "").trim();
  const reference = feedback.reference || "";
  const corrected = feedback.corrected || "";
  const score = clamp(Number(feedback.score) || 0, 0, 100);
  const hasEnglishAttempt = /[a-zA-Z]{2,}/.test(mine);
  const showCorrected = score >= 40 && hasEnglishAttempt && corrected && normalizeEnglish(corrected) !== normalizeEnglish(reference) && normalizeEnglish(corrected) !== normalizeEnglish(mine);
  const bankWords = Array.isArray(feedback.bankWords) && feedback.bankWords.length ? feedback.bankWords : card && Array.isArray(card.bankWords) ? card.bankWords : [];
  const refParts = reference && bankWords.length ? splitByTerms(reference, bankWords) : [reference || "—"];
  const highlights = Array.isArray(feedback.highlights) ? feedback.highlights : [];
  const delta = prevScore !== null && prevScore !== void 0 ? score - prevScore : 0;
  const canRetry = !!(card && onRetry);
  const fromSession = (feedback.source || card && card.source) === "session";
  const canExplain = Boolean(promptZh && reference);
  const requestAnalysis = (0, import_react20.useCallback)(async () => {
    if (!promptZh || !reference) return;
    if (explainAbortRef.current) {
      explainAbortRef.current.abort();
    }
    const ac = new AbortController();
    explainAbortRef.current = ac;
    setAnalysisOpen(true);
    setAnalysisLoading(true);
    setAnalysisError("");
    try {
      const res = await api("/phrase/explain", {
        method: "POST",
        body: JSON.stringify({
          id: card && card.id || "",
          zh: promptZh,
          reference,
          answer: mine
        }),
        signal: ac.signal
      });
      if (explainAbortRef.current !== ac || ac.signal.aborted) return;
      const next = res && res.analysis ? res.analysis : null;
      if (!hasAnalysisContent(next)) {
        setAnalysis(null);
        setAnalysisError("暂未生成有效解析，请重试");
        return;
      }
      setAnalysis(next);
    } catch (e) {
      if (explainAbortRef.current !== ac || ac.signal.aborted || e && e.name === "AbortError") return;
      setAnalysisError(e && e.message || "翻译解析失败，请重试");
    } finally {
      if (explainAbortRef.current === ac) {
        explainAbortRef.current = null;
        setAnalysisLoading(false);
      }
    }
  }, [card, promptZh, reference, mine]);
  const toggleAnalysis = (0, import_react20.useCallback)(() => {
    if (analysisLoading) return;
    if (analysisOpen) {
      setAnalysisOpen(false);
      return;
    }
    if (hasAnalysisContent(analysis)) {
      setAnalysisOpen(true);
      return;
    }
    requestAnalysis();
  }, [analysisLoading, analysisOpen, analysis, requestAnalysis]);
  return /* @__PURE__ */ import_react20.default.createElement("div", { className: "eg-fb is-phrase " + verdict.tone, "data-nodrag": "true" }, /* @__PURE__ */ import_react20.default.createElement("div", { className: "eg-fb-hero" }, /* @__PURE__ */ import_react20.default.createElement(ScoreRing, { score, displayScore }), /* @__PURE__ */ import_react20.default.createElement("div", { className: "eg-fb-verdict" }, /* @__PURE__ */ import_react20.default.createElement("div", { className: "eg-fb-headline" }, /* @__PURE__ */ import_react20.default.createElement("span", { className: "eg-fb-status" }, verdict.title), feedback.exact ? /* @__PURE__ */ import_react20.default.createElement("span", { className: "eg-fb-pill tone" }, "完全匹配") : null, fromSession ? /* @__PURE__ */ import_react20.default.createElement("span", { className: "eg-fb-pill" }, "结合当前会话") : null, attempt > 1 ? /* @__PURE__ */ import_react20.default.createElement("span", { className: "eg-fb-pill" }, "第 " + attempt + " 次尝试") : null, delta > 0 ? /* @__PURE__ */ import_react20.default.createElement("span", { className: "eg-fb-pill up" }, "↑ +" + delta + " 分") : null), /* @__PURE__ */ import_react20.default.createElement("div", { className: "eg-fb-sub" }, verdict.sub))), /* @__PURE__ */ import_react20.default.createElement(
    "div",
    {
      ref: bodyRef,
      className: "eg-fb-body eg-scroll-fade" + (bodyFade.top ? " has-fade-top" : "") + (bodyFade.bottom ? " has-fade-bottom" : "")
    },
    promptZh ? /* @__PURE__ */ import_react20.default.createElement("div", { className: "eg-fb-prompt" }, /* @__PURE__ */ import_react20.default.createElement("span", { className: "eg-fb-tag" }, "原句"), /* @__PURE__ */ import_react20.default.createElement("span", { className: "eg-fb-zh" }, promptZh)) : null,
    /* @__PURE__ */ import_react20.default.createElement("div", { className: "eg-fb-mine" }, /* @__PURE__ */ import_react20.default.createElement("div", { className: "eg-fb-boxhead" }, /* @__PURE__ */ import_react20.default.createElement("span", { className: "lbl" }, /* @__PURE__ */ import_react20.default.createElement("span", { "aria-hidden": "true" }, ok ? "✓" : "✗"), "你的作答")), /* @__PURE__ */ import_react20.default.createElement("div", { className: "eg-fb-mine-text" + (mine ? "" : " empty") }, mine || "（未输入有效内容）")),
    /* @__PURE__ */ import_react20.default.createElement("div", { className: "eg-fb-ref" }, /* @__PURE__ */ import_react20.default.createElement("div", { className: "eg-fb-boxhead" }, /* @__PURE__ */ import_react20.default.createElement("div", { className: "eg-fb-boxhead-left" }, /* @__PURE__ */ import_react20.default.createElement("span", { className: "lbl" }, "参考译文"), bankWords.length ? /* @__PURE__ */ import_react20.default.createElement("span", { className: "eg-fb-banktag", title: "融入的词库词" }, "词库 · " + bankWords.join(" / ")) : null), reference ? /* @__PURE__ */ import_react20.default.createElement("div", { className: "eg-fb-head-actions" }, /* @__PURE__ */ import_react20.default.createElement(
      SpeakButton,
      {
        speakKey: "phrase-ref-" + reference.slice(0, 36),
        text: reference,
        variant: "pill",
        label: "朗读",
        playingLabel: "停止",
        title: "朗读参考译文"
      }
    ), /* @__PURE__ */ import_react20.default.createElement(
      "button",
      {
        type: "button",
        className: "eg-copybtn" + (copied ? " copied" : ""),
        onClick: handleCopy,
        title: "复制参考译文"
      },
      copied ? "已复制 ✓" : "复制"
    )) : null), /* @__PURE__ */ import_react20.default.createElement("div", { className: "eg-fb-ref-text" }, refParts.map(
      (part, i) => i % 2 ? /* @__PURE__ */ import_react20.default.createElement("mark", { className: "eg-eg-hit", key: i }, part) : /* @__PURE__ */ import_react20.default.createElement("span", { key: i }, part)
    ))),
    showCorrected ? /* @__PURE__ */ import_react20.default.createElement("div", { className: "eg-fb-corr" }, /* @__PURE__ */ import_react20.default.createElement("div", { className: "eg-fb-boxhead" }, /* @__PURE__ */ import_react20.default.createElement("span", { className: "lbl" }, "贴近你思路的改写"), /* @__PURE__ */ import_react20.default.createElement(
      SpeakButton,
      {
        speakKey: "phrase-corr-" + corrected.slice(0, 36),
        text: corrected,
        variant: "pill",
        label: "朗读",
        playingLabel: "停止",
        title: "朗读改写句"
      }
    )), /* @__PURE__ */ import_react20.default.createElement("div", { className: "eg-fb-corr-text" }, corrected)) : null,
    canExplain ? /* @__PURE__ */ import_react20.default.createElement("div", { className: "eg-fb-analysis" + (analysisOpen ? " is-open" : "") }, /* @__PURE__ */ import_react20.default.createElement(
      "button",
      {
        type: "button",
        className: "eg-fb-analysis-toggle",
        "aria-expanded": analysisOpen ? "true" : "false",
        onClick: toggleAnalysis,
        disabled: analysisLoading
      },
      /* @__PURE__ */ import_react20.default.createElement("span", { className: "eg-fb-analysis-left" }, /* @__PURE__ */ import_react20.default.createElement("span", { className: "caret", "aria-hidden": "true" }, "▸"), /* @__PURE__ */ import_react20.default.createElement("span", { className: "title" }, "翻译与语序解析")),
      /* @__PURE__ */ import_react20.default.createElement("span", { className: "meta" }, analysisLoading ? "解析中…" : analysisOpen ? "收起" : hasAnalysisContent(analysis) ? "展开语序拆解" : "拆解语序与译法")
    ), /* @__PURE__ */ import_react20.default.createElement("div", { className: "eg-collapse" + (analysisOpen ? " open" : ""), "aria-hidden": analysisOpen ? "false" : "true" }, /* @__PURE__ */ import_react20.default.createElement("div", { className: "eg-collapse-inner" }, /* @__PURE__ */ import_react20.default.createElement("div", { className: "eg-fb-analysis-body" }, analysisLoading ? /* @__PURE__ */ import_react20.default.createElement("div", { className: "eg-analysis-loading" }, /* @__PURE__ */ import_react20.default.createElement("span", { className: "eg-spin" }), "正在拆解英文语序与译法…") : analysisError ? /* @__PURE__ */ import_react20.default.createElement("div", { className: "eg-analysis-err" }, /* @__PURE__ */ import_react20.default.createElement("span", null, analysisError), /* @__PURE__ */ import_react20.default.createElement(
      "button",
      {
        type: "button",
        className: "eg-fb-analysis-retry",
        tabIndex: analysisOpen ? void 0 : -1,
        onClick: requestAnalysis
      },
      "重试"
    )) : hasAnalysisContent(analysis) ? /* @__PURE__ */ import_react20.default.createElement(import_react20.default.Fragment, null, Array.isArray(analysis.blocks) && analysis.blocks.length ? /* @__PURE__ */ import_react20.default.createElement("div", { className: "eg-order-sec" }, /* @__PURE__ */ import_react20.default.createElement("div", { className: "eg-analysis-sub" }, "英文组装顺序"), /* @__PURE__ */ import_react20.default.createElement("ol", { className: "eg-order-list" }, analysis.blocks.map((blk, bi) => /* @__PURE__ */ import_react20.default.createElement("li", { className: "eg-order-step", key: bi }, /* @__PURE__ */ import_react20.default.createElement("span", { className: "eg-order-num", "aria-hidden": "true" }, bi + 1), /* @__PURE__ */ import_react20.default.createElement("div", { className: "eg-order-main" }, /* @__PURE__ */ import_react20.default.createElement("div", { className: "eg-order-top" }, /* @__PURE__ */ import_react20.default.createElement("span", { className: "eg-order-role" }, blk.role), /* @__PURE__ */ import_react20.default.createElement("span", { className: "eg-order-en" }, blk.en)), /* @__PURE__ */ import_react20.default.createElement("div", { className: "eg-order-zh" }, blk.zh)))))) : null, analysis.orderNote ? /* @__PURE__ */ import_react20.default.createElement("div", { className: "eg-analysis-note" }, /* @__PURE__ */ import_react20.default.createElement("span", { className: "b" }, "语序思路"), /* @__PURE__ */ import_react20.default.createElement("span", { className: "txt" }, analysis.orderNote)) : null, Array.isArray(analysis.points) && analysis.points.length ? /* @__PURE__ */ import_react20.default.createElement("ul", { className: "eg-analysis-pts" }, analysis.points.map((pt, pi) => /* @__PURE__ */ import_react20.default.createElement("li", { className: "eg-analysis-pt", key: pi }, /* @__PURE__ */ import_react20.default.createElement("span", { className: "focus" }, pt.focus), /* @__PURE__ */ import_react20.default.createElement("span", { className: "note" }, pt.note)))) : null) : null)))) : null,
    feedback.tip ? /* @__PURE__ */ import_react20.default.createElement("div", { className: "eg-fb-tip" }, /* @__PURE__ */ import_react20.default.createElement("span", { className: "b" }, "点评"), /* @__PURE__ */ import_react20.default.createElement("span", null, feedback.tip)) : null,
    highlights.length ? /* @__PURE__ */ import_react20.default.createElement("div", { className: "eg-fb-hl" }, /* @__PURE__ */ import_react20.default.createElement("div", { className: "eg-fb-hl-lbl" }, "核心表达"), /* @__PURE__ */ import_react20.default.createElement("div", { className: "eg-fb-hl-list" }, highlights.map((item, i) => {
      const hlKey = `phrase-hl-${i}-${String(item.en || "").slice(0, 24)}`;
      const isPlaying = ttsEnabled && ttsState.activeKey === hlKey && ttsState.status === "playing";
      return /* @__PURE__ */ import_react20.default.createElement(
        "span",
        {
          className: "eg-hl-chip" + (ttsEnabled && item.en ? " is-speakable" : "") + (isPlaying ? " is-playing" : ""),
          key: i,
          role: ttsEnabled && item.en ? "button" : void 0,
          tabIndex: ttsEnabled && item.en ? 0 : void 0,
          title: ttsEnabled && item.en ? "点击朗读：" + item.en : void 0,
          onClick: ttsEnabled && item.en ? () => playTts({ key: hlKey, text: item.en }) : void 0,
          onKeyDown: ttsEnabled && item.en ? (e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              playTts({ key: hlKey, text: item.en });
            }
          } : void 0
        },
        ttsEnabled && item.en ? /* @__PURE__ */ import_react20.default.createElement(SpeakIcon, { status: isPlaying ? "playing" : "idle", size: 11 }) : null,
        /* @__PURE__ */ import_react20.default.createElement("span", { className: "en" }, item.en),
        /* @__PURE__ */ import_react20.default.createElement("span", { className: "zh" }, item.zh)
      );
    }))) : null
  ), /* @__PURE__ */ import_react20.default.createElement("div", { className: "eg-fb-actions" }, ok ? /* @__PURE__ */ import_react20.default.createElement(import_react20.default.Fragment, null, /* @__PURE__ */ import_react20.default.createElement(
    "button",
    {
      className: "eg-btn primary",
      onClick: onNext,
      onPointerDown: bounceButton,
      disabled: busy,
      title: "回车下一题",
      "aria-keyshortcuts": "Enter"
    },
    "下一题 →"
  ), canRetry ? /* @__PURE__ */ import_react20.default.createElement("button", { className: "eg-btn", onClick: onRetry, disabled: busy }, "↺ 再试一次") : null) : /* @__PURE__ */ import_react20.default.createElement(import_react20.default.Fragment, null, canRetry ? /* @__PURE__ */ import_react20.default.createElement(
    "button",
    {
      className: "eg-btn primary",
      onClick: onRetry,
      onPointerDown: bounceButton,
      disabled: busy,
      title: "回车再试一次",
      "aria-keyshortcuts": "Enter"
    },
    "↺ 再试一次"
  ) : null, /* @__PURE__ */ import_react20.default.createElement("button", { className: canRetry ? "eg-btn" : "eg-btn primary", onClick: onNext, disabled: busy }, "下一题 →")), /* @__PURE__ */ import_react20.default.createElement("span", { className: "eg-kbd", title: ok ? "按 Enter 进入下一题" : "按 Enter 再试一次" }, /* @__PURE__ */ import_react20.default.createElement("kbd", null, "↵"), " ", ok ? "下一题" : "再试")));
}

// src/client/features/phrase/PhraseView.jsx
var INPUT_LINE_HEIGHT = 40;
function PhraseView({
  open = true,
  card,
  answer,
  setAnswer,
  submittedAnswer,
  feedback,
  attempt,
  prevScore,
  retryFocusTick,
  busy,
  streaming,
  error,
  onSubmit,
  onRetry,
  onNext
}) {
  const [hintOpen, setHintOpen] = (0, import_react21.useState)(false);
  const inputRef = (0, import_react21.useRef)(null);
  const isStreaming = Boolean(streaming || card && card.streaming);
  const canSubmit = !busy && !isStreaming && Boolean(card && card.id) && Boolean(answer.trim());
  const cardKey = card ? card.turnKey || card.id : "";
  const syncInputHeight = (0, import_react21.useCallback)(() => {
    const el = inputRef.current;
    if (!el) return;
    el.style.height = INPUT_LINE_HEIGHT + "px";
    const lines = Math.max(1, Math.min(6, Math.ceil((el.scrollHeight - 2) / INPUT_LINE_HEIGHT)));
    el.style.height = lines * INPUT_LINE_HEIGHT + "px";
    el.style.overflowY = lines >= 6 ? "auto" : "hidden";
  }, []);
  useIsoLayoutEffect(() => {
    syncInputHeight();
  }, [answer, cardKey, feedback, syncInputHeight]);
  (0, import_react21.useEffect)(() => {
    const el = inputRef.current;
    if (!el || typeof ResizeObserver !== "function") return void 0;
    const ro = new ResizeObserver(syncInputHeight);
    ro.observe(el);
    return () => ro.disconnect();
  }, [cardKey, feedback, syncInputHeight]);
  (0, import_react21.useEffect)(() => {
    if (!retryFocusTick || feedback || !card) return void 0;
    const timer = setTimeout(() => {
      try {
        const el = inputRef.current;
        if (el) {
          el.focus();
          if (el.select) el.select();
        }
      } catch {
      }
    }, 0);
    return () => clearTimeout(timer);
  }, [retryFocusTick, feedback, card]);
  if (feedback) {
    return /* @__PURE__ */ import_react21.default.createElement(
      PhraseFeedback,
      {
        open,
        card,
        answer,
        submittedAnswer,
        feedback,
        attempt,
        prevScore,
        busy,
        onRetry,
        onNext
      }
    );
  }
  if (!card) {
    if (error) {
      return /* @__PURE__ */ import_react21.default.createElement("div", null, /* @__PURE__ */ import_react21.default.createElement("div", { className: "eg-err" }, error), /* @__PURE__ */ import_react21.default.createElement("div", { className: "eg-foot" }, /* @__PURE__ */ import_react21.default.createElement("button", { className: "eg-btn primary", onClick: onNext, disabled: busy || streaming }, "重试")));
    }
    return /* @__PURE__ */ import_react21.default.createElement("div", { className: "eg-loading is-stage" }, /* @__PURE__ */ import_react21.default.createElement("span", { className: "eg-spin" }), "正在出题…");
  }
  return /* @__PURE__ */ import_react21.default.createElement("div", { className: "eg-drill-stage" }, /* @__PURE__ */ import_react21.default.createElement("div", { className: "eg-cap eg-cap-row" }, /* @__PURE__ */ import_react21.default.createElement("span", null, "把这句话译成英文"), isStreaming ? /* @__PURE__ */ import_react21.default.createElement("span", { className: "eg-stream-pill" }, card.stage === "retrying" ? "匹配词库中…" : card.stage === "thinking" ? "思考中…" : "出题中…") : null, card.source === "session" ? /* @__PURE__ */ import_react21.default.createElement("span", { className: "eg-source-pill", title: "根据当前会话内容生成" }, "结合当前会话") : null, attempt > 0 ? /* @__PURE__ */ import_react21.default.createElement("span", { className: "eg-attempt-pill" }, "第 " + (attempt + 1) + " 次尝试") : null), /* @__PURE__ */ import_react21.default.createElement("div", { className: "eg-zh" + (isStreaming && !card.zh ? " is-pending" : ""), "aria-busy": isStreaming ? "true" : void 0 }, card.zh || (card.stage === "retrying" ? "正在换一句融入词库词…" : card.stage === "thinking" ? "正在构思短语…" : "正在生成短语…"), isStreaming && !card.zhDone ? /* @__PURE__ */ import_react21.default.createElement("span", { className: "eg-stream-caret", "aria-hidden": "true" }) : null), card.hint ? /* @__PURE__ */ import_react21.default.createElement(import_react21.default.Fragment, null, /* @__PURE__ */ import_react21.default.createElement(
    "button",
    {
      className: "eg-hintbtn",
      "aria-expanded": hintOpen ? "true" : "false",
      onClick: () => setHintOpen((v) => !v),
      type: "button"
    },
    /* @__PURE__ */ import_react21.default.createElement("span", { className: "caret", "aria-hidden": "true" }, "▸"),
    "提示"
  ), /* @__PURE__ */ import_react21.default.createElement(
    "div",
    {
      className: "eg-collapse eg-hint-collapse" + (hintOpen ? " open" : ""),
      "aria-hidden": hintOpen ? "false" : "true"
    },
    /* @__PURE__ */ import_react21.default.createElement("div", { className: "eg-collapse-inner" }, /* @__PURE__ */ import_react21.default.createElement("div", { className: "eg-hintbox" }, card.hint))
  )) : null, /* @__PURE__ */ import_react21.default.createElement("div", { className: "eg-inputwrap" }, /* @__PURE__ */ import_react21.default.createElement(
    "textarea",
    {
      ref: inputRef,
      rows: 1,
      className: "eg-input" + (error ? " error" : ""),
      value: answer,
      disabled: isStreaming,
      placeholder: isStreaming ? "正在生成题目…" : "在这里写下你的英文…",
      onChange: (e) => setAnswer(e.target.value),
      onKeyDown: (e) => {
        if (e.key !== "Enter" || e.isComposing || e.keyCode === 229 || e.altKey) return;
        if (e.shiftKey) return;
        e.preventDefault();
        if (canSubmit) onSubmit();
      }
    }
  )), error ? /* @__PURE__ */ import_react21.default.createElement("div", { className: "eg-err" }, error) : null, /* @__PURE__ */ import_react21.default.createElement("div", { className: "eg-foot" }, /* @__PURE__ */ import_react21.default.createElement(
    "button",
    {
      className: "eg-btn primary" + (busy ? " is-loading" : ""),
      onClick: onSubmit,
      onPointerDown: bounceButton,
      disabled: !canSubmit
    },
    "提交"
  ), /* @__PURE__ */ import_react21.default.createElement("button", { className: "eg-btn", onClick: onNext, disabled: busy }, "换一题"), /* @__PURE__ */ import_react21.default.createElement("span", { className: "eg-kbd", title: "回车提交（Shift + Enter 换行）" }, /* @__PURE__ */ import_react21.default.createElement("kbd", null, "↵"))));
}

// src/client/features/word/WordView.jsx
var import_react31 = __toESM(require("react"), 1);

// src/client/features/word/WordExampleBlock.jsx
var import_react22 = __toESM(require("react"), 1);
function WordExampleBlock({ example, exampleZh, word, highlight, itemId }) {
  const en = String(example || "");
  const zh = String(exampleZh || "");
  if (!en && !zh) return null;
  const parts = en && highlight && word ? splitByWord(en, word) : [en];
  return /* @__PURE__ */ import_react22.default.createElement("div", { className: "eg-eg" + (highlight ? " done" : "") }, en ? /* @__PURE__ */ import_react22.default.createElement("div", { className: "eg-eg-en" }, /* @__PURE__ */ import_react22.default.createElement("span", { className: "eg-eg-en-row" }, /* @__PURE__ */ import_react22.default.createElement("span", null, parts.map(
    (part, i) => i % 2 ? /* @__PURE__ */ import_react22.default.createElement("mark", { className: "eg-eg-hit", key: i }, part) : /* @__PURE__ */ import_react22.default.createElement("span", { key: i }, part)
  )), highlight ? /* @__PURE__ */ import_react22.default.createElement(
    SpeakButton,
    {
      className: "eg-eg-spk",
      speakKey: "word-eg-" + itemId,
      wordId: itemId,
      content: "sentence",
      text: en,
      variant: "mini",
      title: "朗读例句",
      ariaLabel: "朗读例句"
    }
  ) : null)) : null, zh ? /* @__PURE__ */ import_react22.default.createElement("div", { className: "eg-eg-zh" }, zh) : null);
}

// src/client/core/format.js
var WEEKDAY_NAMES = ["", "周一", "周二", "周三", "周四", "周五", "周六", "周日"];
function shortBankName(name) {
  return String(name || "").replace(/^内置\s*·\s*/, "");
}
function formatScheduleLabel(weekly) {
  if (!weekly || !weekly.enabled) return "未订阅";
  const wd = WEEKDAY_NAMES[weekly.weekday] || "每周";
  const t = weekly.time ? String(weekly.time).slice(0, 5) : "";
  const prefix = wd === "每周" ? "每周" : "每" + wd;
  return t ? prefix + " " + t : prefix;
}
function formatDshStatusLabel(dshStatus) {
  if (dshStatus === "paused") return "已在 DSH 中暂停";
  if (dshStatus === "ended") return "DSH 任务已结束";
  if (dshStatus === "active") return "DSH 定时任务运行中";
  return "未开启";
}

// src/client/features/word/wordSrsFormat.js
var MODES = [
  { id: "smart", label: "智能", title: "按 FSRS 算法优先复习最易遗忘的到期词，每复习 3 个穿插 1 个新词" },
  { id: "review", label: "待复习", title: "专注清理当前词库已到复习时间的单词" },
  { id: "new", label: "新词", title: "跳过到期复习，优先抽取尚未背过的新词" }
];
var FSRS_RATINGS = [
  { rating: 2, key: "hard", keyHint: "1", label: "模糊" },
  { rating: 3, key: "good", keyHint: "2", label: "记得" },
  { rating: 4, key: "easy", keyHint: "3", label: "很熟" }
];
function formatStabilityShort(days) {
  const n = Number(days);
  if (!Number.isFinite(n) || n <= 0) return "";
  if (n < 1) return Math.max(1, Math.round(n * 24)) + " 小时";
  return Math.max(1, Math.round(n)) + " 天";
}
function memoryLabel(srs) {
  if (!srs || srs.kind === "new") return "新词";
  if (srs.kind === "mastered" || srs.mastered) return "已掌握回顾";
  if (srs.state === "learning" || srs.state === "relearning") return "巩固中";
  if (srs.kind === "upcoming") {
    const st2 = formatStabilityShort(srs.stability);
    return st2 ? "提前巩固 · 稳定 " + st2 : "提前巩固";
  }
  if (srs.retrievability != null) return "复习 · 记忆 " + srs.retrievability + "%";
  const st = formatStabilityShort(srs.stability);
  return st ? "复习 · 稳定 " + st : "复习";
}
function memoryTooltip(srs) {
  if (!srs || srs.kind === "new") return "首次学习该词，将按 FSRS 记忆算法安排复习";
  const parts = [];
  const st = formatStabilityShort(srs.stability);
  if (st) parts.push("稳定度 " + st);
  if (srs.difficulty > 0) parts.push("难度 " + srs.difficulty + "/10");
  if (srs.retrievability != null) parts.push("回忆概率 " + srs.retrievability + "%");
  parts.push("复习 " + (srs.reps || 0) + " 次 / 遗忘 " + (srs.lapses || 0) + " 次");
  return parts.join(" · ");
}

// src/client/features/word/useWordPractice.js
var import_react23 = require("react");

// src/shared/wordSpeech.js
function wordOpeningContent(autoWord, content, studyCard) {
  if (autoWord === "before") return content;
  return studyCard && autoWord === "after" ? "word" : "";
}
function wordAnswerContents(settings, correct, example) {
  const clips = [];
  if (correct && settings.ttsOnCorrect && example?.trim()) clips.push("sentence");
  if (settings.ttsAutoWord === "after" && !clips.includes(settings.ttsWordContent)) {
    clips.push(settings.ttsWordContent);
  }
  return clips;
}

// src/client/features/word/wordLesson.js
function spellingLetters(word) {
  return String(word || "").toLowerCase().replace(/[^a-z]/g, "").split("");
}
function guidedLetters(word) {
  const letters = spellingLetters(word);
  const slots = /* @__PURE__ */ new Set();
  const count = Math.max(1, Math.round(letters.length / 3));
  for (let i = 1; i < letters.length && slots.size < count; i++) {
    if (letters[i] === letters[i - 1] && !slots.has(i - 1)) slots.add(i);
  }
  for (let i = 0; i < count && slots.size < count; i++) {
    const pos = Math.floor((i + 0.5) * letters.length / count);
    if (!slots.has(pos - 1) && !slots.has(pos + 1)) slots.add(pos);
  }
  return letters.map((ch, i) => slots.has(i) ? "" : ch);
}
function nextEditable(given, start, step) {
  for (let i = start + step; i >= 0 && i < given.length; i += step) {
    if (!given[i]) return i;
  }
  return -1;
}
function canAdvance(event) {
  return !(event.defaultPrevented || event.repeat || event.isComposing || event.nativeEvent?.isComposing || event.keyCode === 229 || event.ctrlKey || event.altKey || event.shiftKey || event.metaKey);
}

// src/client/features/word/wordFocus.js
function resolveWordFocusIndex(cells) {
  if (!Array.isArray(cells) || cells.length === 0) return -1;
  const firstBlank = cells.findIndex((ch) => !ch);
  return firstBlank >= 0 ? firstBlank : cells.length - 1;
}
function focusWordInput(inputRefs, cells, doc = typeof document !== "undefined" ? document : null) {
  let idx = resolveWordFocusIndex(cells);
  if (idx < 0 || !Array.isArray(inputRefs)) return false;
  if (cells[idx]) {
    while (idx > 0 && inputRefs[idx]?.disabled) idx--;
  }
  const el = inputRefs[idx];
  if (!el || el.disabled || el.isConnected === false || typeof el.focus !== "function") return false;
  try {
    el.focus({ preventScroll: true });
  } catch {
    try {
      el.focus();
    } catch {
      return false;
    }
  }
  return !doc || doc.activeElement === el;
}

// src/client/features/word/wordSpeech.js
function wordListenTarget(id, result, content) {
  const key = "word-listen-" + id;
  if (!result) return { key, wordId: id, content };
  const example = String(result.example || "").trim();
  if (content === "sentence" && example) return { key: "word-eg-" + id, wordId: id, content, text: example };
  return { key, text: String(result.reference || "").trim() };
}
async function playWordAnswer(id, result, revealed, settings, play, isCurrent) {
  if (!settings.ttsEnabled || !result.correct && !revealed) return;
  let lastText = "";
  for (const content of wordAnswerContents(settings, result.correct, result.example)) {
    const clip = wordListenTarget(id, result, content);
    if (!clip.text || clip.text === lastText) continue;
    lastText = clip.text;
    if (!isCurrent() || !await play({ ...clip, toggle: false })) return;
  }
}

// src/client/features/word/useWordPractice.js
var PHONETIC_NEXT = {
  ipa: "both",
  both: "respelling",
  respelling: "ipa"
};
var cachedWord = {
  item: null,
  lesson: null,
  cells: [],
  res: null,
  revealed: false,
  revealedEver: false,
  mode: "smart",
  srsStats: null,
  bankRev: 0
};
var lastConsumedWordReqTick = 0;
function useWordPractice({ open = true, bankRev = 0 } = {}) {
  const {
    wordModeRequest,
    statsWordSrs,
    statsWordBankName,
    firstLetterHint,
    phoneticMode,
    wordBankRev,
    ttsEnabled,
    ttsAutoWord,
    ttsWordContent,
    ttsReady,
    ttsOnCorrect,
    ttsAccent,
    ttsRate
  } = useSharedSelector(
    (s) => ({
      wordModeRequest: s.wordModeRequest,
      statsWordSrs: s.stats && s.stats.wordSrs,
      statsWordBankName: s.stats && s.stats.wordBank && s.stats.wordBank.name,
      firstLetterHint: Boolean(s.settings && s.settings.wordFirstLetterHint),
      phoneticMode: s.settings && s.settings.phoneticMode || "ipa",
      wordBankRev: s.wordBankRev || 0,
      ttsEnabled: !(s.settings && s.settings.ttsEnabled === false),
      ttsAutoWord: s.settings && s.settings.ttsAutoWord || "after",
      ttsWordContent: s.settings.ttsWordContent || "word",
      ttsReady: s.ttsReady,
      ttsOnCorrect: s.settings.ttsOnCorrect,
      ttsAccent: s.settings.ttsAccent,
      ttsRate: s.settings.ttsRate
    }),
    shallowEqual
  );
  const effectiveBankRev = bankRev || wordBankRev;
  const [item, setItem] = (0, import_react23.useState)(() => cachedWord.item);
  const [lesson, setLesson] = (0, import_react23.useState)(() => cachedWord.lesson);
  const card = lesson?.phase === "card";
  const guide = lesson?.phase === "guide";
  const primaryRef = (0, import_react23.useRef)(null);
  const [cells, setCells] = (0, import_react23.useState)(() => cachedWord.cells);
  const [res, setRes] = (0, import_react23.useState)(() => cachedWord.res);
  const [revealed, setRevealed] = (0, import_react23.useState)(() => cachedWord.revealed);
  const [busy, setBusy] = (0, import_react23.useState)(false);
  const [rateBusy, setRateBusy] = (0, import_react23.useState)(false);
  const [error, setError] = (0, import_react23.useState)("");
  const [mode, setMode] = (0, import_react23.useState)(() => cachedWord.mode);
  const [srsStats, setSrsStats] = (0, import_react23.useState)(() => cachedWord.srsStats);
  const refs = (0, import_react23.useRef)([]);
  const reqGenRef = (0, import_react23.useRef)(0);
  const abortRef = (0, import_react23.useRef)(null);
  const revealedEverRef = (0, import_react23.useRef)(cachedWord.revealedEver);
  const lastAutoBeforeIdRef = (0, import_react23.useRef)(cachedWord.item?.id || "");
  const speechRound = (0, import_react23.useRef)(0);
  const cancelPrefetch = (0, import_react23.useRef)(null);
  const cancelSpeech = (0, import_react23.useCallback)(() => {
    speechRound.current += 1;
    stopTts();
  }, []);
  const leaveWord = (0, import_react23.useCallback)(() => {
    cancelSpeech();
    cancelPrefetch.current?.();
  }, [cancelSpeech]);
  useIsoLayoutEffect(() => () => {
    speechRound.current += 1;
  }, [open]);
  const speakAnswer = (0, import_react23.useCallback)((id, result, revealed2, round) => {
    const current = () => store.open && round === speechRound.current;
    if (!current() || !store.ttsReady) return;
    stopTts();
    void playWordAnswer(id, result, revealed2, store.settings, playTts, current);
  }, []);
  const modeRef = (0, import_react23.useRef)(mode);
  modeRef.current = mode;
  const cellsRef = (0, import_react23.useRef)(cells);
  cellsRef.current = cells;
  (0, import_react23.useEffect)(() => {
    return () => {
      if (abortRef.current) abortRef.current.abort();
    };
  }, []);
  (0, import_react23.useEffect)(() => {
    cachedWord.item = item;
    cachedWord.lesson = lesson;
    cachedWord.cells = cells;
    cachedWord.res = res;
    cachedWord.revealed = revealed;
    cachedWord.revealedEver = revealedEverRef.current;
    cachedWord.mode = mode;
    cachedWord.srsStats = srsStats;
  }, [item, lesson, cells, res, revealed, mode, srsStats]);
  const load = (0, import_react23.useCallback)(async (requestedMode, guidedId) => {
    leaveWord();
    const gen = ++reqGenRef.current;
    if (abortRef.current) abortRef.current.abort();
    const ac = new AbortController();
    abortRef.current = ac;
    const targetMode = requestedMode === "review" || requestedMode === "new" || requestedMode === "smart" ? requestedMode : modeRef.current;
    setBusy(true);
    setRateBusy(false);
    setError("");
    try {
      const data = await api("/word/next", {
        method: "POST",
        body: JSON.stringify({ mode: targetMode, learning: true, guidedId }),
        signal: ac.signal
      });
      if (gen !== reqGenRef.current || ac.signal.aborted) return;
      if (data.srsStats) {
        setSrsStats(data.srsStats);
        store.setWordSrs(data.srsStats);
      }
      setRes(null);
      setRevealed(false);
      revealedEverRef.current = false;
      setLesson(data.study ? { phase: "card", info: data.study } : null);
      setItem(data);
      if (data.done) {
        setCells([]);
      } else {
        setCells(new Array(Math.max(0, data.letters || 0)).fill(""));
      }
    } catch (e) {
      if (gen !== reqGenRef.current || ac.signal.aborted || e && e.name === "AbortError") return;
      setError(e.message || "出题失败");
    } finally {
      if (gen === reqGenRef.current) {
        abortRef.current = null;
        setBusy(false);
      }
    }
  }, [leaveWord]);
  (0, import_react23.useEffect)(() => {
    const req = wordModeRequest;
    if (req && req.tick && req.tick !== lastConsumedWordReqTick) {
      lastConsumedWordReqTick = req.tick;
      cachedWord.bankRev = effectiveBankRev;
      const nextMode = req.mode || "review";
      setMode(nextMode);
      modeRef.current = nextMode;
      load(nextMode);
      return;
    }
    if (effectiveBankRev !== cachedWord.bankRev) {
      cachedWord.bankRev = effectiveBankRev;
      setItem(null);
      setLesson(null);
      setRes(null);
      load(modeRef.current);
      return;
    }
    if (!cachedWord.item) load(modeRef.current);
  }, [wordModeRequest, effectiveBankRev, load]);
  const rate = (0, import_react23.useCallback)(
    async (rating) => {
      if (!item || item.done || !res || !res.correct || !res.srs || !res.srs.canRate || busy || rateBusy) return;
      if (res.srs.rating === rating) return;
      const gen = reqGenRef.current;
      const targetId = item.id;
      setRateBusy(true);
      setError("");
      try {
        const r = await api("/word/rate", {
          method: "POST",
          body: JSON.stringify({ id: targetId, rating })
        });
        if (gen !== reqGenRef.current) return;
        if (r && r.srs) {
          setRes((prev) => prev ? { ...prev, srs: r.srs } : prev);
        }
        if (r && r.srsStats) setSrsStats(r.srsStats);
        if (r && r.summary) store.setStats(r.summary);
        else if (r && r.srsStats) store.setWordSrs(r.srsStats);
      } catch (e) {
        if (gen !== reqGenRef.current) return;
        setError(e.message || "调整评分失败");
      } finally {
        if (gen === reqGenRef.current) setRateBusy(false);
      }
    },
    [item, res, busy, rateBusy]
  );
  const retry = (0, import_react23.useCallback)(() => {
    if (!item || busy) return;
    cancelSpeech();
    setRes(null);
    setError("");
    setRevealed(false);
    if (res?.reference && item.learningMode && item.learningMode !== "test") {
      setLesson({ phase: "card", info: res, retry: true });
    }
    setCells(new Array(Math.max(0, item.letters || 0)).fill(""));
  }, [item, busy, cancelSpeech, res]);
  const beginSpelling = (0, import_react23.useCallback)((skipGuide = false) => {
    if (busy || !lesson) return;
    cancelSpeech();
    setError("");
    if (!skipGuide && item.learningMode === "progressive") {
      const given = guidedLetters(lesson.info.reference);
      setLesson({ ...lesson, phase: "guide", given, hints: [] });
      setCells(given);
    } else {
      setLesson(null);
      setCells(Array(item.letters).fill(""));
    }
  }, [busy, lesson, item, cancelSpeech]);
  const restudy = () => {
    if (!guide || busy) return;
    cancelSpeech();
    setError("");
    setLesson({ ...lesson, phase: "card" });
  };
  const hint = () => {
    if (!guide || busy) return;
    const target = spellingLetters(lesson.info.reference);
    const missing = cells.findIndex((ch, i2) => ch.toLowerCase() !== target[i2] && !lesson.hints[i2]);
    const i = missing >= 0 ? missing : cells.findIndex((ch, j) => ch.toLowerCase() !== target[j]);
    if (i < 0) return;
    const hints = lesson.hints.slice();
    hints[i] = target[i];
    const next = cells.slice();
    next[i] = "";
    setCells(next);
    setLesson({ ...lesson, hints });
    setError("");
    refs.current[i]?.focus();
  };
  const activeItemId = item && !item.done ? item.id : "";
  const disclosed = card ? lesson.info : res && (res.correct || revealed) ? res : null;
  const listenTarget = wordListenTarget(activeItemId, disclosed, ttsWordContent);
  const answered = Boolean(res);
  const cellCount = cells.length;
  useIsoLayoutEffect(() => {
    if (!open || busy || !item?.done && (!activeItemId || cellCount <= 0)) return void 0;
    const ae = typeof document !== "undefined" ? document.activeElement : null;
    if (ae && ae !== document.body && ae !== document.documentElement && (!ae.closest || !ae.closest(".eg-panel, .eg-pill-main"))) {
      return void 0;
    }
    if (card || answered || item?.done) {
      primaryRef.current?.focus({ preventScroll: true });
      return;
    }
    let cancelled = false;
    let raf = 0;
    if (!focusWordInput(refs.current, cellsRef.current) && typeof requestAnimationFrame === "function") {
      raf = requestAnimationFrame(() => {
        raf = 0;
        if (!cancelled) focusWordInput(refs.current, cellsRef.current);
      });
    }
    return () => {
      cancelled = true;
      if (raf && typeof cancelAnimationFrame === "function") cancelAnimationFrame(raf);
    };
  }, [open, activeItemId, item?.done, answered, busy, cellCount, card, guide]);
  const autoSentence = ttsOnCorrect || ttsAutoWord === "after" && ttsWordContent === "sentence";
  const prepareId = open && ttsReady && ttsEnabled && autoSentence && item?.example?.trim() ? activeItemId : "";
  useIsoLayoutEffect(() => {
    if (!prepareId || res?.correct || abortRef.current) return;
    const cancel = prefetchWordSentence(prepareId, ttsAccent, ttsRate);
    cancelPrefetch.current = cancel;
    return cancel;
  }, [prepareId, ttsAccent, ttsRate]);
  (0, import_react23.useEffect)(() => {
    const content = wordOpeningContent(ttsAutoWord, ttsWordContent, card);
    if (!open || !ttsReady || !ttsEnabled || !content) return;
    if (!activeItemId || answered || busy || abortRef.current) return;
    if (lastAutoBeforeIdRef.current === activeItemId) return;
    lastAutoBeforeIdRef.current = activeItemId;
    playTts({ ...wordListenTarget(activeItemId, card ? lesson.info : null, content), toggle: false });
  }, [open, ttsReady, ttsEnabled, ttsAutoWord, ttsWordContent, activeItemId, answered, busy, card, lesson]);
  (0, import_react23.useEffect)(() => {
    if (!open || !ttsEnabled || !activeItemId || busy) return void 0;
    const onSpeakShortcut = (e) => {
      if (e.isComposing || e.keyCode === 229 || e.ctrlKey || e.metaKey || !e.altKey) return;
      if (e.code !== "KeyS" || e.repeat || abortRef.current) return;
      e.preventDefault();
      playTts(wordListenTarget(activeItemId, disclosed, ttsWordContent));
    };
    window.addEventListener("keydown", onSpeakShortcut);
    return () => window.removeEventListener("keydown", onSpeakShortcut);
  }, [open, ttsEnabled, activeItemId, busy, disclosed, ttsWordContent]);
  (0, import_react23.useEffect)(() => {
    if (!open || !res && !card && !item?.done) return void 0;
    const onKeyDown = (e) => {
      if (busy || rateBusy) return;
      if (!canAdvance(e)) {
        if (e.key === "Enter" && e.target === primaryRef.current) e.preventDefault();
        return;
      }
      const el = e.target;
      if (e.key === "Enter") {
        if (isEditableElement(el) || el && el.closest && el.closest("button, a")) return;
        e.preventDefault();
        primaryRef.current?.click();
        return;
      }
      if (res?.correct && res.srs && res.srs.canRate && (e.key === "1" || e.key === "2" || e.key === "3")) {
        if (isEditableElement(el)) return;
        e.preventDefault();
        rate(e.key === "1" ? 2 : e.key === "2" ? 3 : 4);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, res, card, item?.done, busy, rateBusy, rate]);
  const switchMode = (0, import_react23.useCallback)(
    (nextMode) => {
      if (busy || nextMode === modeRef.current) return;
      setMode(nextMode);
      modeRef.current = nextMode;
      load(nextMode);
    },
    [busy, load]
  );
  const submit = (0, import_react23.useCallback)(async () => {
    if (!item || item.done || busy || rateBusy || res || card) return;
    if (guide) {
      const target = spellingLetters(lesson.info.reference);
      const next = cells.map((ch, i) => ch.toLowerCase() === target[i] ? ch : "");
      if (next.includes("")) {
        setCells(next);
        setError("再试试空出的字母");
        focusWordInput(refs.current, next);
        return;
      }
      if (lesson.retry) beginSpelling(true);
      else load(modeRef.current, item.id);
      return;
    }
    if (cells.some((c) => !c)) return;
    const gen = reqGenRef.current;
    cancelSpeech();
    const round = speechRound.current;
    setBusy(true);
    setRateBusy(false);
    setError("");
    setRevealed(false);
    try {
      const r = await api("/word/check", {
        method: "POST",
        body: JSON.stringify({
          id: item.id,
          answer: cells.join(""),
          revealed: revealedEverRef.current
        })
      });
      if (gen !== reqGenRef.current) return;
      setRes(r);
      if (r.correct && store.open && round === speechRound.current) {
        store.celebrate();
        speakAnswer(item.id, r, false, round);
      }
      if (r.srsStats) setSrsStats(r.srsStats);
      if (r.summary) store.setStats(r.summary);
      else if (r.srsStats) store.setWordSrs(r.srsStats);
    } catch (e) {
      if (gen !== reqGenRef.current) return;
      setError(e.message || "判分失败");
    } finally {
      if (gen === reqGenRef.current) setBusy(false);
    }
  }, [item, cells, busy, rateBusy, res, cancelSpeech, speakAnswer, card, guide, lesson, beginSpelling, load]);
  const markMastered = (0, import_react23.useCallback)(async () => {
    if (!item || item.done || busy || rateBusy) return;
    leaveWord();
    const gen = ++reqGenRef.current;
    setBusy(true);
    setRateBusy(false);
    setError("");
    try {
      const r = await api("/word/master", {
        method: "POST",
        body: JSON.stringify({ id: item.id, word: res && res.reference || "" })
      });
      if (gen !== reqGenRef.current) return;
      if (r.srsStats) setSrsStats(r.srsStats);
      if (r.summary) store.setStats(r.summary);
      else if (r.srsStats) store.setWordSrs(r.srsStats);
      setBusy(false);
      load(modeRef.current);
    } catch (e) {
      if (gen !== reqGenRef.current) return;
      setError(e.message || "操作失败");
      setBusy(false);
    }
  }, [item, res, busy, rateBusy, load, leaveWord]);
  const revealAnswer = (0, import_react23.useCallback)(async () => {
    if (!item || item.done || busy || rateBusy || res) return;
    const gen = reqGenRef.current;
    cancelSpeech();
    const round = speechRound.current;
    setBusy(true);
    setRateBusy(false);
    setError("");
    try {
      const r = await api("/word/check", {
        method: "POST",
        body: JSON.stringify({
          id: item.id,
          answer: "",
          revealed: true,
          giveUp: true
        })
      });
      if (gen !== reqGenRef.current) return;
      revealedEverRef.current = true;
      setRevealed(true);
      setCells(new Array(Math.max(0, item.letters || 0)).fill(""));
      setRes(r);
      speakAnswer(item.id, r, true, round);
      if (r.srsStats) setSrsStats(r.srsStats);
      if (r.summary) store.setStats(r.summary);
      else if (r.srsStats) store.setWordSrs(r.srsStats);
    } catch (e) {
      if (gen !== reqGenRef.current) return;
      setError(e.message || "查看答案失败");
    } finally {
      if (gen === reqGenRef.current) setBusy(false);
    }
  }, [item, busy, rateBusy, res, cancelSpeech, speakAnswer]);
  const toggleReveal = (0, import_react23.useCallback)(() => {
    if (revealed) cancelSpeech();
    else if (!revealedEverRef.current) {
      revealedEverRef.current = true;
      speakAnswer(item.id, res, true, speechRound.current);
    }
    setRevealed(!revealed);
  }, [revealed, item, res, cancelSpeech, speakAnswer]);
  const step = (i, direction) => guide ? nextEditable(lesson.given, i, direction) : i + direction;
  const setCell = (i, v) => {
    if (guide && lesson.given[i]) return;
    const ch = String(v || "").replace(/[^a-zA-Z]/g, "").slice(-1);
    if (guide) setError("");
    setCells((prev) => {
      const next = prev.slice();
      next[i] = ch;
      return next;
    });
    if (ch) {
      popElement(refs.current[i], "is-pop", 180);
      refs.current[step(i, 1)]?.focus();
    }
  };
  const onKey = (i, e) => {
    if (e.isComposing || e.nativeEvent?.isComposing || e.keyCode === 229) return;
    if (e.key === "Enter") {
      const advance = canAdvance(e);
      e.preventDefault();
      if (!advance || busy) return;
      if (guide && cells.includes("")) hint();
      else submit();
    } else if (e.key === "Backspace" && !cells[i]) {
      e.preventDefault();
      const prev = step(i, -1);
      if (prev < 0) return;
      setCells((old) => {
        const next = old.slice();
        next[prev] = "";
        return next;
      });
      refs.current[prev]?.focus();
    } else if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
      e.preventDefault();
      refs.current[step(i, e.key === "ArrowLeft" ? -1 : 1)]?.focus();
    }
  };
  const cyclePhoneticMode = (0, import_react23.useCallback)(() => {
    const next = PHONETIC_NEXT[phoneticMode] || "both";
    store.setSettings({ phoneticMode: next });
    api("/settings", {
      method: "POST",
      body: JSON.stringify({ phoneticMode: next })
    }).catch(() => {
    });
  }, [phoneticMode]);
  const liveStats = statsWordSrs || srsStats || null;
  const dueCount = liveStats ? Number(liveStats.due) || 0 : 0;
  const learningCount = liveStats ? Number(liveStats.learning) || 0 : 0;
  const masteredCount = liveStats ? Number(liveStats.mastered) || 0 : 0;
  const bankLabel = shortBankName(item && item.bankName || statsWordBankName || "");
  return {
    item,
    lesson,
    primaryRef,
    beginSpelling,
    restudy,
    hint,
    cells,
    res,
    revealed,
    busy,
    rateBusy,
    error,
    mode,
    refs,
    liveStats,
    firstLetterHint,
    listenTarget,
    listenSentence: ttsWordContent === "sentence" && (!disclosed || Boolean(disclosed.example?.trim())),
    phoneticMode,
    dueCount,
    learningCount,
    masteredCount,
    bankLabel,
    load,
    rate,
    cyclePhoneticMode,
    switchMode,
    submit,
    revealAnswer,
    markMastered,
    retry,
    toggleReveal,
    setCell,
    onKey
  };
}

// src/client/features/word/WordTopBar.jsx
var import_react24 = __toESM(require("react"), 1);
function WordTopBar({ mode, dueCount, busy, liveStats, learningCount, masteredCount, bankLabel, onSwitchMode }) {
  const [hoverMode, setHoverMode] = (0, import_react24.useState)("");
  const shownMode = MODES.find((m) => m.id === (hoverMode || mode)) || MODES[0];
  const items = MODES.map((m) => ({
    id: m.id,
    label: m.label,
    title: m.title,
    badge: m.id === "review" && dueCount > 0 ? dueCount : null
  }));
  return /* @__PURE__ */ import_react24.default.createElement("div", { className: "eg-srs-bar", "data-nodrag": "true" }, /* @__PURE__ */ import_react24.default.createElement(
    SlidingTabs,
    {
      items,
      value: mode,
      onChange: onSwitchMode,
      onHoverChange: setHoverMode,
      ariaLabel: "出词模式",
      className: "eg-srs-modes",
      itemClassName: "eg-srs-mode",
      indicatorClassName: "eg-srs-indicator",
      disabled: busy,
      measureDeps: [dueCount]
    }
  ), /* @__PURE__ */ import_react24.default.createElement("div", { className: "eg-srs-hint" }, shownMode.title), liveStats || bankLabel ? /* @__PURE__ */ import_react24.default.createElement("div", { className: "eg-srs-meta", title: "词库可在「设置 → 单词词库」切换" }, [bankLabel, liveStats ? "学习中 " + learningCount : "", liveStats ? "已掌握 " + masteredCount : ""].filter(Boolean).join(" · ")) : null);
}

// src/client/features/word/WordLetterGrid.jsx
var import_react25 = __toESM(require("react"), 1);
function WordLetterGrid({
  cells,
  given,
  hints,
  answered,
  ok,
  reference,
  firstLetterHint = "",
  busy,
  inputRefs,
  onSetCell,
  onKey
}) {
  const target = String(reference || "").toLowerCase().replace(/[^a-z]/g, "");
  const letterGap = cells.length > 7 ? 8 : 10;
  const letterFont = cells.length > 12 ? 15 : cells.length > 9 ? 17 : 22;
  return /* @__PURE__ */ import_react25.default.createElement(
    "div",
    {
      className: "eg-letters" + (answered ? " answered" + (ok ? " is-ok" : " is-bad") : ""),
      style: { gap: letterGap }
    },
    cells.map((ch, i) => {
      const fixed = Boolean(given?.[i]);
      const hint = hints?.[i] || (!answered && i === 0 ? firstLetterHint : "");
      let cls = fixed ? "eg-letter is-given" : "eg-letter";
      if (answered) {
        if (ok) {
          cls += " ok";
        } else {
          const typed = String(ch || "").toLowerCase();
          const expected = target[i] || "";
          if (typed && expected && typed === expected) cls += " ok";
          else if (!typed && expected) cls += " miss";
          else cls += " bad";
        }
      } else if (hint) {
        cls += " has-hint";
      }
      return /* @__PURE__ */ import_react25.default.createElement(
        "input",
        {
          key: i,
          ref: (el) => {
            inputRefs.current[i] = el;
          },
          className: cls,
          value: answered ? ch || target[i] || "" : ch,
          placeholder: hint || void 0,
          style: { fontSize: letterFont, "--i": i },
          maxLength: 1,
          inputMode: "text",
          autoCapitalize: "off",
          autoComplete: "off",
          autoCorrect: "off",
          spellCheck: false,
          disabled: fixed || answered || busy,
          "aria-label": hint ? `第 ${i + 1} 个字母（提示：${hint}）` : "第 " + (i + 1) + " 个字母",
          onChange: (e) => onSetCell(i, e.target.value),
          onKeyDown: (e) => onKey(i, e)
        }
      );
    })
  );
}

// src/client/features/word/WordStudyCard.jsx
var import_react29 = __toESM(require("react"), 1);

// src/client/features/word/WordPhoneticRow.jsx
var import_react27 = __toESM(require("react"), 1);

// src/shared/respelling.js
var RESPELLING_GUIDE = [
  // Vowels / Rhymes (16)
  { group: "vowel", code: "a", eg: "car", note: "拼音 啊（car / cat / cup）" },
  { group: "vowel", code: "o", eg: "water", note: "拼音 哦（hot / water / law）" },
  { group: "vowel", code: "e", eg: "about", note: "拼音 额（about / bed）" },
  { group: "vowel", code: "i", eg: "see", note: "拼音 衣（see / sit）" },
  { group: "vowel", code: "u", eg: "food", note: "拼音 乌（food / book）" },
  { group: "vowel", code: "er", eg: "bird", note: "拼音 儿·卷舌（bird / water）" },
  { group: "vowel", code: "ei", eg: "day", note: "拼音 ei（day / nation）" },
  { group: "vowel", code: "ai", eg: "island", note: "拼音 ai（eye / island）" },
  { group: "vowel", code: "ou", eg: "go", note: "拼音 ou（go / ocean）" },
  { group: "vowel", code: "ao", eg: "now", note: "拼音 ao（now / doubt）" },
  { group: "vowel", code: "oi", eg: "boy", note: "拼音 o+i（boy / coin）" },
  { group: "vowel", code: "ar", eg: "car", note: "啊+卷舌（car / star）" },
  { group: "vowel", code: "or", eg: "more", note: "哦+卷舌（more / door）" },
  { group: "vowel", code: "air", eg: "care", note: "爱+卷舌（care / air）" },
  { group: "vowel", code: "ier", eg: "here", note: "衣+卷舌（here / ear）" },
  { group: "vowel", code: "uer", eg: "pure", note: "乌+卷舌（pure / tour）" },
  // Consonants (23)
  { group: "consonant", code: "th", eg: "think", note: "咬舌轻/浊音（think / this）" },
  { group: "consonant", code: "zh", eg: "vision", note: "浊音 日（vision / genre）" },
  { group: "consonant", code: "sh", eg: "she", note: "拼音 sh 嘘（she / nation）" },
  { group: "consonant", code: "ch", eg: "church", note: "拼音 ch 吃（church / chair）" },
  { group: "consonant", code: "j", eg: "judge", note: "类似“吉”（judge / job）" },
  { group: "consonant", code: "ng", eg: "sing", note: "后鼻音 嗯（sing / king）" },
  { group: "consonant", code: "v", eg: "vision", note: "上齿轻咬下唇（very / vision）" },
  { group: "consonant", code: "r", eg: "red", note: "卷舌轻读 r（red / right）" },
  { group: "consonant", code: "y", eg: "yes", note: "拼音 y 衣（yes / queue）" },
  { group: "consonant", code: "w", eg: "water", note: "拼音 w 乌（water / we）" },
  { group: "consonant", code: "p", eg: "pen", note: "拼音 p 轻送气（pen / map）" },
  { group: "consonant", code: "b", eg: "book", note: "拼音 b（book / big）" },
  { group: "consonant", code: "t", eg: "time", note: "拼音 t 轻读（time / cat）" },
  { group: "consonant", code: "d", eg: "day", note: "拼音 d（day / good）" },
  { group: "consonant", code: "k", eg: "key", note: "拼音 k（key / back）" },
  { group: "consonant", code: "g", eg: "go", note: "拼音 g（go / big）" },
  { group: "consonant", code: "f", eg: "food", note: "拼音 f（food / off）" },
  { group: "consonant", code: "s", eg: "see", note: "拼音 s（see / bus）" },
  { group: "consonant", code: "z", eg: "zoo", note: "浊音 z（zoo / is）" },
  { group: "consonant", code: "h", eg: "hat", note: "拼音 h 轻呼气（hat / hi）" },
  { group: "consonant", code: "m", eg: "map", note: "拼音 m 闭唇（map / time）" },
  { group: "consonant", code: "n", eg: "no", note: "拼音 n 鼻音（no / sun）" },
  { group: "consonant", code: "l", eg: "law", note: "拼音 l（law / all）" }
];
function filterRespellingGuide(query) {
  const q = String(query || "").trim().toLowerCase();
  if (!q) return RESPELLING_GUIDE;
  const scored = [];
  RESPELLING_GUIDE.forEach((item, index) => {
    const code = item.code.toLowerCase();
    const eg = item.eg.toLowerCase();
    const note = item.note.toLowerCase();
    let rank = 99;
    if (code === q) rank = 0;
    else if (code.startsWith(q)) rank = 1;
    else if (code.includes(q)) rank = 2;
    else if (eg.includes(q) || note.includes(q)) rank = 3;
    if (rank < 99) scored.push({ item, rank, index });
  });
  scored.sort((a, b) => a.rank - b.rank || a.index - b.index);
  return scored.map((entry) => entry.item);
}
var ONSETS_3 = /* @__PURE__ */ new Set(["spr", "str", "skr", "spl", "skw", "skj", "spj", "stj"]);
var ONSETS_2 = /* @__PURE__ */ new Set([
  "pr",
  "br",
  "tr",
  "dr",
  "kr",
  "gr",
  "fr",
  "θr",
  "ʃr",
  "pl",
  "bl",
  "kl",
  "gl",
  "fl",
  "sl",
  "tw",
  "dw",
  "kw",
  "gw",
  "sw",
  "θw",
  "sp",
  "st",
  "sk",
  "sm",
  "sn",
  "sf",
  "pj",
  "bj",
  "tj",
  "dj",
  "kj",
  "gj",
  "fj",
  "vj",
  "mj",
  "nj",
  "hj",
  "lj",
  "sj",
  "zj",
  "θj"
]);
var TRIPHTHONGS = [
  ["aɪə", "ai", "e"],
  ["aɪɝ", "ai", "er"],
  ["aɪɚ", "ai", "er"],
  ["aʊə", "ao", "e"],
  ["aʊɝ", "ao", "er"],
  ["aʊɚ", "ao", "er"],
  ["eɪə", "ei", "e"],
  ["əʊə", "ou", "e"],
  ["oʊə", "ou", "e"]
];
var VOWELS = [
  // Diphthongs
  ["eɪ", "ei"],
  ["aɪ", "ai"],
  ["ɔɪ", "oi"],
  ["oɪ", "oi"],
  ["aʊ", "ao"],
  ["əʊ", "ou"],
  ["əu", "ou"],
  ["oʊ", "ou"],
  ["ɪə", "ier"],
  ["iə", "ier"],
  ["ɛə", "air"],
  ["eə", "air"],
  ["ʊə", "uer"],
  ["uə", "uer"],
  // Long / r-colored / US tense vowels
  ["iː", "i"],
  ["uː", "u"],
  ["ɑː", "a"],
  ["ɔː", "o"],
  ["ɜː", "er"],
  ["ɝ", "er"],
  ["ɚ", "er"],
  ["i", "i"],
  ["u", "u"],
  ["ɑ", "a"],
  ["ɔ", "o"],
  ["o", "o"],
  ["ɜ", "er"],
  // Short / lax vowels
  ["æ", "a"],
  ["ɛ", "e"],
  ["e", "e"],
  ["ɪ", "i"],
  ["ɒ", "o"],
  ["ʌ", "a"],
  ["ʊ", "u"],
  ["a", "a"],
  // Schwa / near-open central
  ["ə", "e"],
  ["ɐ", "e"]
];
var CONSONANTS = [
  ["tʃ", "ch"],
  ["dʒ", "j"],
  ["ʃ", "sh"],
  ["ʒ", "zh"],
  ["θ", "th"],
  ["ð", "th"],
  ["ŋ", "ng"],
  ["j", "y"],
  ["p", "p"],
  ["b", "b"],
  ["t", "t"],
  ["d", "d"],
  ["k", "k"],
  ["g", "g"],
  ["f", "f"],
  ["v", "v"],
  ["s", "s"],
  ["z", "z"],
  ["h", "h"],
  ["m", "m"],
  ["n", "n"],
  ["l", "l"],
  ["r", "r"],
  ["w", "w"]
];
var R_MERGE = /* @__PURE__ */ new Map([
  ["ɑ", "ar"],
  ["ɑː", "ar"],
  ["ɔ", "or"],
  ["ɔː", "or"],
  ["ɛ", "air"],
  ["e", "air"],
  ["i", "ier"],
  ["iː", "ier"],
  ["ɪ", "ier"],
  ["ʊ", "uer"],
  ["u", "uer"],
  ["uː", "uer"]
]);
var CENTRING_DIPHTHONGS = /* @__PURE__ */ new Set(["ɪə", "iə", "ɛə", "eə", "ʊə", "uə"]);
function cleanIpaForRespelling(ipa) {
  let s = String(ipa == null ? "" : ipa).trim();
  if (!s) return "";
  s = s.replace(/\(for\s+[^)]+\)/gi, "");
  s = s.replace(/^[/[\]\s]+|[/[\]\s]+$/g, "");
  s = s.replace(/\(r\)(?=\s|$)/g, "");
  s = s.replace(/[()]/g, "");
  s = s.replace(/\u03b5/g, "ɛ").replace(/\u0279/g, "r").replace(/\u026b/g, "l").replace(/\u0261/g, "g").replace(/'/g, "ˈ").replace(/:/g, "ː").replace(/[.\s]+/g, "");
  return s.trim();
}
function tokenizeIpa(cleaned) {
  const s = String(cleaned || "");
  const tokens = [];
  let i = 0;
  let pendingStress = 0;
  while (i < s.length) {
    const ch = s[i];
    if (ch === "ˈ") {
      pendingStress = 1;
      i += 1;
      continue;
    }
    if (ch === "ˌ") {
      if (pendingStress !== 1) pendingStress = 2;
      i += 1;
      continue;
    }
    if (ch === "ː") {
      i += 1;
      continue;
    }
    let matched = false;
    for (const [pat, firstPart, secondPart] of TRIPHTHONGS) {
      if (s.startsWith(pat, i)) {
        tokens.push({
          kind: "V",
          ipa: pat.slice(0, 2),
          rep: firstPart,
          splitSecond: secondPart,
          stress: pendingStress
        });
        pendingStress = 0;
        i += pat.length;
        matched = true;
        break;
      }
    }
    if (matched) continue;
    for (const [pat, rep] of VOWELS) {
      if (pat === "iə" && (s.startsWith("əʊ", i + 1) || s.startsWith("əu", i + 1))) {
        continue;
      }
      if (s.startsWith(pat, i)) {
        tokens.push({
          kind: "V",
          ipa: pat,
          rep,
          splitSecond: "",
          stress: pendingStress
        });
        pendingStress = 0;
        i += pat.length;
        matched = true;
        break;
      }
    }
    if (matched) continue;
    for (const [pat, rep] of CONSONANTS) {
      if (s.startsWith(pat, i)) {
        tokens.push({
          kind: "C",
          ipa: pat,
          rep,
          preStress: pendingStress
        });
        pendingStress = 0;
        i += pat.length;
        matched = true;
        break;
      }
    }
    if (!matched) i += 1;
  }
  let carry = 0;
  for (const tok of tokens) {
    if (tok.kind === "C") {
      if (tok.preStress) {
        carry = tok.preStress === 1 || carry === 1 ? 1 : 2;
      }
    } else if (tok.kind === "V" && carry) {
      tok.stress = tok.stress === 1 || carry === 1 ? 1 : 2;
      carry = 0;
    }
  }
  return tokens;
}
function isValidOnset(cs) {
  if (cs.length === 0) return true;
  if (cs.length === 1) return cs[0].ipa !== "ŋ";
  const key = cs.map((c) => c.ipa).join("");
  if (cs.length === 2) return ONSETS_2.has(key);
  if (cs.length === 3) return ONSETS_3.has(key);
  return false;
}
function splitConsonants(cs) {
  let split = cs.length;
  for (let k = 0; k <= cs.length; k += 1) {
    if (isValidOnset(cs.slice(k))) {
      split = k;
      break;
    }
  }
  return [cs.slice(0, split), cs.slice(split)];
}
function ipaToSyllables(ipa, options = {}) {
  const cleaned = cleanIpaForRespelling(ipa);
  if (!cleaned) return [];
  const word = String(options.word || "").trim();
  if (word.length >= 4 && cleaned.replace(/[ˈˌː]/g, "").length <= 1) {
    return [];
  }
  const tokens = tokenizeIpa(cleaned);
  const vowelIndexes = [];
  for (let i = 0; i < tokens.length; i += 1) {
    if (tokens[i].kind === "V") vowelIndexes.push(i);
  }
  if (!vowelIndexes.length) return [];
  const syls = vowelIndexes.map(() => ({ onset: [], vowel: null, coda: [], stress: 0 }));
  syls[0].onset = tokens.slice(0, vowelIndexes[0]);
  for (let s = 0; s < vowelIndexes.length; s += 1) {
    const v = tokens[vowelIndexes[s]];
    syls[s].vowel = v;
    syls[s].stress = v.stress;
    if (s + 1 < vowelIndexes.length) {
      const between = tokens.slice(vowelIndexes[s] + 1, vowelIndexes[s + 1]);
      const [coda, onset] = splitConsonants(between);
      syls[s].coda = coda;
      syls[s + 1].onset = onset;
    } else {
      syls[s].coda = tokens.slice(vowelIndexes[s] + 1);
    }
  }
  const expanded = [];
  for (let s = 0; s < syls.length; s += 1) {
    const syl = syls[s];
    const v = syl.vowel;
    const onsetStr = syl.onset.map((c) => c.rep).join("");
    let codaArr = syl.coda.slice();
    if (v.splitSecond) {
      expanded.push({ rawText: onsetStr + v.rep, stress: syl.stress === 1 ? 1 : syl.stress });
      const codaStr2 = codaArr.map((c) => c.rep).join("");
      expanded.push({ rawText: v.splitSecond + codaStr2, stress: 0 });
      continue;
    }
    let vStr = v.rep;
    if (codaArr.length > 0 && codaArr[0].ipa === "r" && R_MERGE.has(v.ipa)) {
      vStr = R_MERGE.get(v.ipa);
      codaArr = codaArr.slice(1);
    } else if (CENTRING_DIPHTHONGS.has(v.ipa) && codaArr.length === 0 && syls[s + 1] && syls[s + 1].onset.length > 0 && syls[s + 1].onset[0].ipa === "r") {
      syls[s + 1].onset = syls[s + 1].onset.slice(1);
    } else if ((v.ipa === "ə" || v.ipa === "ɐ") && v.stress === 1) {
      vStr = "a";
    }
    const codaStr = codaArr.map((c) => c.rep).join("");
    const rawText = onsetStr + vStr + codaStr;
    if (rawText) {
      expanded.push({ rawText, stress: syl.stress });
    }
  }
  if (!expanded.length) return [];
  const isMulti = expanded.length > 1;
  return expanded.map((item) => {
    const isPrimary = isMulti && item.stress === 1;
    const cleanText = item.rawText.replace(/[^A-Za-z]/g, "");
    return {
      text: isPrimary ? cleanText.toUpperCase() : cleanText.toLowerCase(),
      stress: isPrimary ? 1 : item.stress === 2 ? 2 : 0
    };
  }).filter((item) => item.text.length > 0);
}
function buildRespellingDisplay({ uk, us, phonetic, word } = {}) {
  const ukSyllables = uk ? ipaToSyllables(uk, { accent: "uk", word }) : [];
  const usSyllables = us ? ipaToSyllables(us, { accent: "us", word }) : [];
  const genericSyllables = !uk && !us && phonetic ? ipaToSyllables(phonetic, { accent: "us", word }) : [];
  const ukText = ukSyllables.map((s) => s.text).join("-");
  const usText = usSyllables.map((s) => s.text).join("-");
  const genericText = genericSyllables.map((s) => s.text).join("-");
  if (ukSyllables.length && usSyllables.length) {
    if (ukText.toLowerCase() === usText.toLowerCase()) {
      return { kind: "merged", syllables: usSyllables, text: usText };
    }
    return {
      kind: "dual",
      uk: { syllables: ukSyllables, text: ukText },
      us: { syllables: usSyllables, text: usText }
    };
  }
  if (ukSyllables.length) {
    return { kind: "single", tag: "英", syllables: ukSyllables, text: ukText };
  }
  if (usSyllables.length) {
    return { kind: "single", tag: "美", syllables: usSyllables, text: usText };
  }
  if (genericSyllables.length) {
    return { kind: "single", tag: "", syllables: genericSyllables, text: genericText };
  }
  return null;
}

// src/client/features/word/WordRespellingGuide.jsx
var import_react26 = __toESM(require("react"), 1);
function GuideGroup({ title, items }) {
  if (!items.length) return null;
  return /* @__PURE__ */ import_react26.default.createElement("div", { className: "eg-respell-guide-group" }, /* @__PURE__ */ import_react26.default.createElement("div", { className: "eg-respell-guide-group-title" }, `${title}（${items.length}）`), /* @__PURE__ */ import_react26.default.createElement("div", { className: "eg-respell-guide-grid" }, items.map((item) => /* @__PURE__ */ import_react26.default.createElement("div", { className: "eg-respell-guide-item", key: item.code }, /* @__PURE__ */ import_react26.default.createElement("span", { className: "eg-respell-guide-code" }, item.code), /* @__PURE__ */ import_react26.default.createElement("span", { className: "eg-respell-guide-note" }, item.note)))));
}
function WordRespellingGuide({ hidden = false, onClose }) {
  const [query, setQuery] = (0, import_react26.useState)("");
  const inputRef = (0, import_react26.useRef)(null);
  const filteredGuide = (0, import_react26.useMemo)(() => filterRespellingGuide(query), [query]);
  const vowelGuide = (0, import_react26.useMemo)(() => filteredGuide.filter((item) => item.group === "vowel"), [filteredGuide]);
  const consonantGuide = (0, import_react26.useMemo)(() => filteredGuide.filter((item) => item.group === "consonant"), [filteredGuide]);
  const tabIndex = hidden ? -1 : void 0;
  (0, import_react26.useEffect)(() => {
    if (!hidden) return;
    try {
      const el = inputRef.current;
      if (el && typeof document !== "undefined" && document.activeElement === el) {
        el.blur();
      }
    } catch {
    }
  }, [hidden]);
  return /* @__PURE__ */ import_react26.default.createElement("div", { className: "eg-respell-guide", role: "region", "aria-label": "通俗拼读速查" }, /* @__PURE__ */ import_react26.default.createElement("div", { className: "eg-respell-guide-head" }, /* @__PURE__ */ import_react26.default.createElement("span", null, /* @__PURE__ */ import_react26.default.createElement("strong", null, "大写加粗"), " = 重读音节 · ", /* @__PURE__ */ import_react26.default.createElement("code", null, "-"), " = 音节拆分"), /* @__PURE__ */ import_react26.default.createElement(
    "button",
    {
      type: "button",
      className: "eg-respell-guide-close",
      "aria-label": "关闭速查",
      tabIndex,
      onClick: onClose
    },
    "×"
  )), /* @__PURE__ */ import_react26.default.createElement("div", { className: "eg-respell-search-wrap" }, /* @__PURE__ */ import_react26.default.createElement(
    "input",
    {
      ref: inputRef,
      type: "text",
      className: "eg-respell-search",
      value: query,
      disabled: hidden,
      tabIndex,
      onChange: (e) => setQuery(e.target.value),
      placeholder: "搜索拼读符号（共 39 种），如 air / th / zh…",
      "aria-label": "搜索拼读符号"
    }
  ), query ? /* @__PURE__ */ import_react26.default.createElement(
    "button",
    {
      type: "button",
      className: "eg-respell-search-clear",
      "aria-label": "清空搜索",
      tabIndex,
      onClick: () => setQuery("")
    },
    "×"
  ) : null), /* @__PURE__ */ import_react26.default.createElement("div", { className: "eg-respell-guide-body" }, !vowelGuide.length && !consonantGuide.length ? /* @__PURE__ */ import_react26.default.createElement("div", { className: "eg-respell-guide-empty" }, "未找到「" + query.trim() + "」对应的拼读说明") : /* @__PURE__ */ import_react26.default.createElement(import_react26.default.Fragment, null, /* @__PURE__ */ import_react26.default.createElement(GuideGroup, { title: "元音 / 韵母", items: vowelGuide }), /* @__PURE__ */ import_react26.default.createElement(GuideGroup, { title: "辅音 / 声母", items: consonantGuide }))));
}

// src/client/features/word/WordPhoneticRow.jsx
var MODE_META = {
  ipa: { next: "both", label: "拼读", title: "开启通俗拼读（音标 + 拼读）" },
  both: { next: "respelling", label: "仅拼读", title: "当前：音标 + 拼读，点击切换为仅通俗拼读" },
  respelling: { next: "ipa", label: "音标", title: "当前：仅通俗拼读，点击切回国际音标" }
};
function RespellingSyllables({ syllables }) {
  if (!Array.isArray(syllables) || !syllables.length) return null;
  return /* @__PURE__ */ import_react27.default.createElement("span", { className: "eg-respell-word" }, syllables.map((syl, idx) => /* @__PURE__ */ import_react27.default.createElement(import_react27.default.Fragment, { key: idx }, idx > 0 ? /* @__PURE__ */ import_react27.default.createElement("span", { className: "eg-respell-sep", "aria-hidden": "true" }, "-") : null, /* @__PURE__ */ import_react27.default.createElement("span", { className: syl.stress === 1 ? "eg-respell-syl is-stress" : "eg-respell-syl" }, syl.text))));
}
function PhoneticChip({ word, accent = "", speakKey, ttsEnabled, ttsState, tag, tagClassName = "", children }) {
  const canSpeak = Boolean(ttsEnabled && word);
  if (!canSpeak) {
    return /* @__PURE__ */ import_react27.default.createElement("span", { className: "eg-phonetic" }, tag ? /* @__PURE__ */ import_react27.default.createElement("span", { className: "eg-phonetic-tag" + (tagClassName ? " " + tagClassName : "") }, tag) : null, children);
  }
  const isActive = ttsState.activeKey === speakKey;
  const status = isActive ? ttsState.status : "idle";
  const isPlaying = status === "playing";
  const isLoading = status === "loading";
  const accentLabel = accent === "uk" ? "英音" : accent === "us" ? "美音" : "发音";
  const handleClick = (e) => {
    e.stopPropagation();
    if (e && e.detail > 0 && e.currentTarget) e.currentTarget.blur();
    playTts({ key: speakKey, text: word, accent });
  };
  return /* @__PURE__ */ import_react27.default.createElement(
    "button",
    {
      type: "button",
      className: "eg-phonetic-btn" + (isPlaying ? " is-playing" : "") + (isLoading ? " is-loading" : ""),
      title: isPlaying ? "停止朗读" : "点击播放" + accentLabel,
      "aria-label": isPlaying ? "停止朗读" : isLoading ? "取消朗读" : "播放" + accentLabel,
      "aria-pressed": isPlaying ? "true" : "false",
      onClick: handleClick
    },
    tag ? /* @__PURE__ */ import_react27.default.createElement("span", { className: "eg-phonetic-tag" + (tagClassName ? " " + tagClassName : "") }, tag) : null,
    children,
    isLoading ? /* @__PURE__ */ import_react27.default.createElement("span", { className: "eg-spin eg-spk-spin", "aria-hidden": "true" }) : /* @__PURE__ */ import_react27.default.createElement(SpeakIcon, { status, size: 12 })
  );
}
function WordPhoneticRow({ uk, us, phonetic, word, phoneticMode = "ipa", onCyclePhoneticMode }) {
  const mode = phoneticMode || "ipa";
  const ttsEnabled = useSharedSelector((s) => !(s.settings && s.settings.ttsEnabled === false));
  const ttsState = useTtsState();
  const [guideOpen, setGuideOpen] = (0, import_react27.useState)(false);
  const wrapRef = (0, import_react27.useRef)(null);
  const respelling = (0, import_react27.useMemo)(() => buildRespellingDisplay({ uk, us, phonetic, word }), [uk, us, phonetic, word]);
  const showIpa = mode === "ipa" || mode === "both" || !respelling;
  const showRespelling = Boolean(respelling && (mode === "respelling" || mode === "both"));
  (0, import_react27.useEffect)(() => {
    setGuideOpen(false);
  }, [uk, us, phonetic, word, mode]);
  (0, import_react27.useEffect)(() => {
    if (!guideOpen) return void 0;
    const onPointerDown = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) {
        setGuideOpen(false);
      }
    };
    const onKeyDown = (e) => {
      if (e.key === "Escape" && !e.isComposing && e.keyCode !== 229) {
        e.preventDefault();
        e.stopPropagation();
        setGuideOpen(false);
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("keydown", onKeyDown, true);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("keydown", onKeyDown, true);
    };
  }, [guideOpen]);
  if (!uk && !us && !phonetic) return null;
  const modeMeta = MODE_META[mode] || MODE_META.ipa;
  const cycleMode = (e) => {
    if (e && e.detail > 0 && e.currentTarget) e.currentTarget.blur();
    onCyclePhoneticMode?.();
  };
  const toggleGuide = (e) => {
    if (e && e.detail > 0 && e.currentTarget) e.currentTarget.blur();
    setGuideOpen((prev) => !prev);
  };
  const tools = respelling ? /* @__PURE__ */ import_react27.default.createElement("span", { className: "eg-phonetic-tools" }, /* @__PURE__ */ import_react27.default.createElement(
    "button",
    {
      type: "button",
      className: "eg-phonetic-toggle",
      title: modeMeta.title,
      onClick: cycleMode
    },
    modeMeta.label
  ), showRespelling ? /* @__PURE__ */ import_react27.default.createElement(
    "button",
    {
      type: "button",
      className: "eg-phonetic-help" + (guideOpen ? " active" : ""),
      "aria-expanded": guideOpen ? "true" : "false",
      "aria-label": "通俗拼读速查说明",
      title: "查看通俗拼读规则与常见音节对照",
      onClick: toggleGuide
    },
    "?"
  ) : null) : null;
  const wordKey = String(word || "").trim().toLowerCase();
  return /* @__PURE__ */ import_react27.default.createElement("div", { className: "eg-phonetics-wrap", ref: wrapRef }, showIpa ? uk || us ? /* @__PURE__ */ import_react27.default.createElement("div", { className: "eg-phonetics", "aria-label": "英美音标" }, uk ? /* @__PURE__ */ import_react27.default.createElement(
    PhoneticChip,
    {
      word,
      accent: "uk",
      speakKey: "ph-uk-" + wordKey,
      ttsEnabled,
      ttsState,
      tag: "英"
    },
    /* @__PURE__ */ import_react27.default.createElement("span", { className: "eg-phonetic-ipa" }, "/" + uk + "/")
  ) : null, us ? /* @__PURE__ */ import_react27.default.createElement(
    PhoneticChip,
    {
      word,
      accent: "us",
      speakKey: "ph-us-" + wordKey,
      ttsEnabled,
      ttsState,
      tag: "美"
    },
    /* @__PURE__ */ import_react27.default.createElement("span", { className: "eg-phonetic-ipa" }, "/" + us + "/")
  ) : null, tools) : /* @__PURE__ */ import_react27.default.createElement("div", { className: "eg-phonetics", "aria-label": "音标" }, /* @__PURE__ */ import_react27.default.createElement(
    PhoneticChip,
    {
      word,
      accent: "",
      speakKey: "ph-def-" + wordKey,
      ttsEnabled,
      ttsState
    },
    /* @__PURE__ */ import_react27.default.createElement("span", { className: "eg-phonetic-ipa" }, "/" + phonetic + "/")
  ), tools) : null, showRespelling ? /* @__PURE__ */ import_react27.default.createElement("div", { className: "eg-phonetics eg-respell-row", "aria-label": "通俗拼读" }, respelling.kind === "dual" ? /* @__PURE__ */ import_react27.default.createElement(import_react27.default.Fragment, null, /* @__PURE__ */ import_react27.default.createElement(
    PhoneticChip,
    {
      word,
      accent: "uk",
      speakKey: "rs-uk-" + wordKey,
      ttsEnabled,
      ttsState,
      tag: "英"
    },
    /* @__PURE__ */ import_react27.default.createElement(RespellingSyllables, { syllables: respelling.uk.syllables })
  ), /* @__PURE__ */ import_react27.default.createElement(
    PhoneticChip,
    {
      word,
      accent: "us",
      speakKey: "rs-us-" + wordKey,
      ttsEnabled,
      ttsState,
      tag: "美"
    },
    /* @__PURE__ */ import_react27.default.createElement(RespellingSyllables, { syllables: respelling.us.syllables })
  )) : /* @__PURE__ */ import_react27.default.createElement(
    PhoneticChip,
    {
      word,
      accent: respelling.tag === "英" ? "uk" : respelling.tag === "美" ? "us" : "",
      speakKey: "rs-single-" + wordKey,
      ttsEnabled,
      ttsState,
      tag: respelling.tag || "拼读",
      tagClassName: "is-respell"
    },
    /* @__PURE__ */ import_react27.default.createElement(RespellingSyllables, { syllables: respelling.syllables })
  ), !showIpa ? tools : null) : null, showRespelling ? /* @__PURE__ */ import_react27.default.createElement(
    "div",
    {
      className: "eg-collapse eg-respell-collapse" + (guideOpen ? " open" : ""),
      "aria-hidden": guideOpen ? "false" : "true"
    },
    /* @__PURE__ */ import_react27.default.createElement("div", { className: "eg-collapse-inner" }, /* @__PURE__ */ import_react27.default.createElement(WordRespellingGuide, { hidden: !guideOpen, onClose: () => setGuideOpen(false) }))
  ) : null);
}

// src/client/features/word/WordMorphemeBlock.jsx
var import_react28 = __toESM(require("react"), 1);
var KIND_LABEL = {
  prefix: "前缀",
  root: "词根",
  suffix: "后缀"
};
var ORIGIN_LABEL = {
  latin: "拉丁",
  greek: "希腊",
  old_english: "古英语",
  french: "法语",
  germanic: "日耳曼"
};
var MAX_CACHE = 120;
var morphemeCache = /* @__PURE__ */ new Map();
function cacheKeyFor2(word, bankId) {
  return String(word || "").trim().toLowerCase() + "\0" + String(bankId || "");
}
function setCachedMorpheme(key, value) {
  if (morphemeCache.size >= MAX_CACHE && !morphemeCache.has(key)) {
    const oldest = morphemeCache.keys().next().value;
    if (oldest !== void 0) morphemeCache.delete(oldest);
  }
  morphemeCache.set(key, value);
}
function shortWordMeaning(meaning) {
  const raw = String(meaning || "").trim();
  if (!raw) return "";
  const first = raw.split(/[；;，,、]/)[0].replace(/^\[[^\]]*\]\s*/, "").trim();
  return first || raw;
}
function WordMorphemeBlock({ word, meaning, pos, bankId, visible = true, initialBreakdown, onToggleLayout }) {
  const key = cacheKeyFor2(word, bankId);
  const autoExpand = useSharedSelector((s) => s.open && s.settings.wordAutoExpandMorpheme === true);
  const prepared = initialBreakdown?.morpheme?.wordKey === word?.trim().toLowerCase() ? initialBreakdown : null;
  const [open, setOpen] = (0, import_react28.useState)(() => Boolean(visible && word && autoExpand && (prepared || morphemeCache.has(key))));
  const [loading, setLoading] = (0, import_react28.useState)(false);
  const [data, setData] = (0, import_react28.useState)(() => morphemeCache.get(key) || prepared || null);
  const [error, setError] = (0, import_react28.useState)("");
  const [selectedAffix, setSelectedAffix] = (0, import_react28.useState)(null);
  const morphAbortRef = (0, import_react28.useRef)(null);
  const familyAbortRef = (0, import_react28.useRef)(null);
  const abortAll = (0, import_react28.useCallback)(() => {
    if (morphAbortRef.current) {
      morphAbortRef.current.abort();
      morphAbortRef.current = null;
    }
    if (familyAbortRef.current) {
      familyAbortRef.current.abort();
      familyAbortRef.current = null;
    }
  }, []);
  (0, import_react28.useEffect)(() => {
    if (typeof onToggleLayout === "function") onToggleLayout();
  }, [open, loading, data, error, selectedAffix, onToggleLayout]);
  const fetchMorpheme = (0, import_react28.useCallback)(
    async (force = false) => {
      if (!word) return;
      if (morphAbortRef.current) morphAbortRef.current.abort();
      if (familyAbortRef.current) {
        familyAbortRef.current.abort();
        familyAbortRef.current = null;
      }
      const ac = new AbortController();
      morphAbortRef.current = ac;
      setOpen(true);
      setLoading(true);
      setError("");
      if (force) setSelectedAffix(null);
      try {
        const res = await api("/word/morpheme", {
          method: "POST",
          body: JSON.stringify({
            word,
            meaning: meaning || "",
            pos: pos || "",
            bankId: bankId || "",
            force
          }),
          signal: ac.signal
        });
        if (morphAbortRef.current !== ac || ac.signal.aborted) return;
        if (!res || !res.morpheme) {
          setError("暂未生成有效拆解，请重试");
          return;
        }
        const payload = { morpheme: res.morpheme, family: res.family || null };
        setCachedMorpheme(key, payload);
        setData(payload);
      } catch (e) {
        if (morphAbortRef.current !== ac || ac.signal.aborted || e && e.name === "AbortError") return;
        setError(e && e.message || "构词拆解失败，请重试");
      } finally {
        if (morphAbortRef.current === ac) {
          morphAbortRef.current = null;
          setLoading(false);
        }
      }
    },
    [word, meaning, pos, bankId, key]
  );
  (0, import_react28.useEffect)(() => {
    if (prepared && !morphemeCache.has(key)) setCachedMorpheme(key, prepared);
    const cached = morphemeCache.get(key) || null;
    const expand = Boolean(visible && word && autoExpand);
    setOpen(expand);
    setLoading(false);
    setError("");
    setSelectedAffix(null);
    setData(cached);
    if (expand && !cached) fetchMorpheme();
    return abortAll;
  }, [key, visible, word, autoExpand, prepared, abortAll, fetchMorpheme]);
  const handleToggle = (e) => {
    if (e && e.detail > 0 && e.currentTarget) e.currentTarget.blur();
    if (open) {
      setOpen(false);
      return;
    }
    if (loading || data?.morpheme) {
      setOpen(true);
      return;
    }
    fetchMorpheme(false);
  };
  const handleRetry = (e) => {
    if (e && e.detail > 0 && e.currentTarget) e.currentTarget.blur();
    if (!loading) fetchMorpheme(false);
  };
  const handleForceRegen = (e) => {
    if (e && e.detail > 0 && e.currentTarget) e.currentTarget.blur();
    if (!loading) fetchMorpheme(true);
  };
  const toggleAffixFamily = async (part, e) => {
    if (e && e.detail > 0 && e.currentTarget) e.currentTarget.blur();
    if (!part || !part.affixKey || !part.kind) return;
    if (selectedAffix && selectedAffix.affixKey === part.affixKey && selectedAffix.affixKind === part.kind) {
      if (familyAbortRef.current) {
        familyAbortRef.current.abort();
        familyAbortRef.current = null;
      }
      setSelectedAffix(null);
      return;
    }
    if (part.kind === "root" && data && data.family && data.family.affixKey === part.affixKey && data.family.affixKind === "root") {
      setSelectedAffix({
        affixKey: part.affixKey,
        affixKind: part.kind,
        loading: false,
        data: { affix: data.family.affix, words: data.family.words || [] },
        error: ""
      });
      return;
    }
    if (familyAbortRef.current) familyAbortRef.current.abort();
    const ac = new AbortController();
    familyAbortRef.current = ac;
    setSelectedAffix({
      affixKey: part.affixKey,
      affixKind: part.kind,
      loading: true,
      data: null,
      error: ""
    });
    try {
      const res = await api("/word/affix-family", {
        method: "POST",
        body: JSON.stringify({
          affixKey: part.affixKey,
          affixKind: part.kind,
          bankId: bankId || "",
          excludeWord: word,
          limit: 12
        }),
        signal: ac.signal
      });
      if (familyAbortRef.current !== ac || ac.signal.aborted) return;
      setSelectedAffix({
        affixKey: part.affixKey,
        affixKind: part.kind,
        loading: false,
        data: {
          affix: res && res.affix || null,
          words: res && Array.isArray(res.words) ? res.words : []
        },
        error: ""
      });
    } catch (e2) {
      if (familyAbortRef.current !== ac || ac.signal.aborted || e2 && e2.name === "AbortError") return;
      setSelectedAffix({
        affixKey: part.affixKey,
        affixKind: part.kind,
        loading: false,
        data: null,
        error: e2 && e2.message || "同族词加载失败"
      });
    } finally {
      if (familyAbortRef.current === ac) familyAbortRef.current = null;
    }
  };
  if (!word) return null;
  const morpheme = data && data.morpheme ? data.morpheme : null;
  const family = data && data.family ? data.family : null;
  const parts = morpheme && Array.isArray(morpheme.parts) ? morpheme.parts : [];
  const metaLabel = loading ? "解析中…" : open ? "收起" : morpheme ? "展开拆解" : "拆解词根词缀";
  const isInteractive = Boolean(visible && open);
  return /* @__PURE__ */ import_react28.default.createElement("div", { className: "eg-morph" + (open ? " is-open" : ""), "data-nodrag": "true" }, /* @__PURE__ */ import_react28.default.createElement(
    "button",
    {
      type: "button",
      className: "eg-morph-toggle",
      "aria-expanded": open ? "true" : "false",
      tabIndex: visible ? void 0 : -1,
      onClick: handleToggle
    },
    /* @__PURE__ */ import_react28.default.createElement("span", { className: "eg-morph-toggle-left" }, /* @__PURE__ */ import_react28.default.createElement("span", { className: "caret", "aria-hidden": "true" }, "▸"), /* @__PURE__ */ import_react28.default.createElement("span", { className: "title" }, "构词拆解")),
    /* @__PURE__ */ import_react28.default.createElement("span", { className: "meta" }, metaLabel)
  ), /* @__PURE__ */ import_react28.default.createElement("div", { className: "eg-collapse" + (open ? " open" : ""), "aria-hidden": open ? "false" : "true" }, /* @__PURE__ */ import_react28.default.createElement("div", { className: "eg-collapse-inner" }, /* @__PURE__ */ import_react28.default.createElement("div", { className: "eg-morph-body" }, loading && !morpheme ? /* @__PURE__ */ import_react28.default.createElement("div", { className: "eg-morph-loading" }, /* @__PURE__ */ import_react28.default.createElement("span", { className: "eg-spin" }), "正在拆解词根与词缀…") : error && !morpheme ? /* @__PURE__ */ import_react28.default.createElement("div", { className: "eg-morph-err" }, /* @__PURE__ */ import_react28.default.createElement("span", null, error), /* @__PURE__ */ import_react28.default.createElement(
    "button",
    {
      type: "button",
      className: "eg-morph-retry",
      tabIndex: isInteractive ? void 0 : -1,
      onClick: handleRetry
    },
    "重试"
  )) : morpheme ? /* @__PURE__ */ import_react28.default.createElement(import_react28.default.Fragment, null, error ? /* @__PURE__ */ import_react28.default.createElement("div", { className: "eg-morph-err is-inline" }, /* @__PURE__ */ import_react28.default.createElement("span", null, error), /* @__PURE__ */ import_react28.default.createElement(
    "button",
    {
      type: "button",
      className: "eg-morph-retry",
      tabIndex: isInteractive ? void 0 : -1,
      onClick: handleForceRegen
    },
    "重试"
  )) : null, morpheme.splittable && parts.length > 0 ? /* @__PURE__ */ import_react28.default.createElement(import_react28.default.Fragment, null, /* @__PURE__ */ import_react28.default.createElement("div", { className: "eg-morph-parts", role: "group", "aria-label": "构词部件（点击查看同族词）" }, parts.map((part, idx) => {
    const isActive = selectedAffix && selectedAffix.affixKey === part.affixKey && selectedAffix.affixKind === part.kind;
    return /* @__PURE__ */ import_react28.default.createElement(import_react28.default.Fragment, { key: `${part.kind}-${part.affixKey}-${idx}` }, idx > 0 ? /* @__PURE__ */ import_react28.default.createElement("span", { className: "eg-morph-plus", "aria-hidden": "true" }, "+") : null, /* @__PURE__ */ import_react28.default.createElement(
      "button",
      {
        type: "button",
        className: "eg-morph-part is-" + part.kind + (isActive ? " is-active" : ""),
        "aria-pressed": isActive ? "true" : "false",
        tabIndex: isInteractive ? void 0 : -1,
        title: `点击查看 ${part.affixKey}（${KIND_LABEL[part.kind] || part.kind}）同族词`,
        onClick: (e) => toggleAffixFamily(part, e)
      },
      /* @__PURE__ */ import_react28.default.createElement("span", { className: "eg-morph-part-top" }, /* @__PURE__ */ import_react28.default.createElement("span", { className: "eg-morph-kind" }, KIND_LABEL[part.kind] || part.kind), /* @__PURE__ */ import_react28.default.createElement("span", { className: "eg-morph-text" }, part.text)),
      part.meaning ? /* @__PURE__ */ import_react28.default.createElement("span", { className: "eg-morph-meaning" }, part.meaning) : null
    ));
  })), selectedAffix ? /* @__PURE__ */ import_react28.default.createElement("div", { className: "eg-morph-drawer" }, /* @__PURE__ */ import_react28.default.createElement("div", { className: "eg-morph-drawer-head" }, /* @__PURE__ */ import_react28.default.createElement("div", { className: "eg-morph-drawer-title" }, /* @__PURE__ */ import_react28.default.createElement("span", { className: "eg-morph-drawer-key" }, selectedAffix.data && selectedAffix.data.affix && selectedAffix.data.affix.display || selectedAffix.affixKey), /* @__PURE__ */ import_react28.default.createElement("span", { className: "eg-morph-drawer-kind" }, KIND_LABEL[selectedAffix.affixKind] || selectedAffix.affixKind), selectedAffix.data && selectedAffix.data.affix && selectedAffix.data.affix.origin ? /* @__PURE__ */ import_react28.default.createElement("span", { className: "eg-morph-drawer-origin" }, ORIGIN_LABEL[selectedAffix.data.affix.origin] || selectedAffix.data.affix.origin) : null), /* @__PURE__ */ import_react28.default.createElement(
    "button",
    {
      type: "button",
      className: "eg-morph-drawer-close",
      tabIndex: isInteractive ? void 0 : -1,
      "aria-label": "收起词缀详情",
      onClick: () => setSelectedAffix(null)
    },
    "×"
  )), selectedAffix.data && selectedAffix.data.affix && selectedAffix.data.affix.meaningZh ? /* @__PURE__ */ import_react28.default.createElement("div", { className: "eg-morph-drawer-def" }, /* @__PURE__ */ import_react28.default.createElement("span", null, selectedAffix.data.affix.meaningZh), selectedAffix.data.affix.note ? /* @__PURE__ */ import_react28.default.createElement("span", { className: "eg-morph-drawer-note" }, " · ", selectedAffix.data.affix.note) : null) : null, selectedAffix.loading ? /* @__PURE__ */ import_react28.default.createElement("div", { className: "eg-morph-loading is-sub" }, /* @__PURE__ */ import_react28.default.createElement("span", { className: "eg-spin" }), "正在查找当前词库同族词…") : selectedAffix.error ? /* @__PURE__ */ import_react28.default.createElement("div", { className: "eg-morph-err" }, selectedAffix.error) : selectedAffix.data && selectedAffix.data.words.length > 0 ? /* @__PURE__ */ import_react28.default.createElement("div", { className: "eg-morph-chips" }, selectedAffix.data.words.map((item) => /* @__PURE__ */ import_react28.default.createElement("span", { className: "eg-morph-chip", key: item.wordKey }, /* @__PURE__ */ import_react28.default.createElement("span", { className: "w" }, item.word), item.meaning ? /* @__PURE__ */ import_react28.default.createElement("span", { className: "m" }, shortWordMeaning(item.meaning)) : null))) : /* @__PURE__ */ import_react28.default.createElement("div", { className: "eg-morph-drawer-empty" }, "当前词库暂无更多已拆解的同族词")) : null, morpheme.mnemonic ? /* @__PURE__ */ import_react28.default.createElement("div", { className: "eg-morph-mnemonic" }, morpheme.mnemonic) : null, morpheme.etymology ? /* @__PURE__ */ import_react28.default.createElement("div", { className: "eg-morph-etym" }, "词源 · " + morpheme.etymology) : null, !selectedAffix && family && Array.isArray(family.words) && family.words.length > 0 ? /* @__PURE__ */ import_react28.default.createElement("div", { className: "eg-morph-family" }, /* @__PURE__ */ import_react28.default.createElement("div", { className: "eg-morph-family-lbl" }, "同词根 · " + family.affixKey), /* @__PURE__ */ import_react28.default.createElement("div", { className: "eg-morph-chips" }, family.words.map((item) => /* @__PURE__ */ import_react28.default.createElement("span", { className: "eg-morph-chip", key: item.wordKey }, /* @__PURE__ */ import_react28.default.createElement("span", { className: "w" }, item.word), item.meaning ? /* @__PURE__ */ import_react28.default.createElement("span", { className: "m" }, shortWordMeaning(item.meaning)) : null)))) : null) : /* @__PURE__ */ import_react28.default.createElement("div", { className: "eg-morph-native" }, /* @__PURE__ */ import_react28.default.createElement("div", { className: "eg-morph-native-row" }, /* @__PURE__ */ import_react28.default.createElement("span", { className: "eg-morph-native-tag" }, "整体记忆词"), /* @__PURE__ */ import_react28.default.createElement("span", { className: "eg-morph-mnemonic" }, morpheme.mnemonic || "该词无常规拉丁/希腊构词拆解。")), morpheme.etymology ? /* @__PURE__ */ import_react28.default.createElement("div", { className: "eg-morph-etym" }, "词源 · " + morpheme.etymology) : null), /* @__PURE__ */ import_react28.default.createElement("div", { className: "eg-morph-foot" }, /* @__PURE__ */ import_react28.default.createElement("span", { className: "eg-morph-src" }, morpheme.source === "builtin" ? "内置精校" : "AI 解析"), /* @__PURE__ */ import_react28.default.createElement(
    "button",
    {
      type: "button",
      className: "eg-morph-regen",
      tabIndex: isInteractive ? void 0 : -1,
      disabled: loading,
      onClick: handleForceRegen
    },
    loading ? "生成中…" : "↻ 重新拆解"
  ))) : null))));
}

// src/client/features/word/WordStudyCard.jsx
function WordStudyCard({ item, lesson, phoneticMode, onCycle, onLayoutChange }) {
  const { reference, uk, us, phonetic, example, exampleZh } = lesson.info;
  const doubles = [...new Set(reference.toLowerCase().match(/([a-z])\1/g) || [])];
  return /* @__PURE__ */ import_react29.default.createElement("div", { className: "eg-word-stage eg-study-card" }, /* @__PURE__ */ import_react29.default.createElement("div", { className: "eg-study-title" }, /* @__PURE__ */ import_react29.default.createElement("strong", { lang: "en" }, reference), /* @__PURE__ */ import_react29.default.createElement(SpeakButton, { speakKey: "word-listen-" + item.id, text: reference, variant: "icon", title: "朗读单词", ariaLabel: "朗读单词" })), /* @__PURE__ */ import_react29.default.createElement(WordPhoneticRow, { uk, us, phonetic, word: reference, phoneticMode, onCyclePhoneticMode: onCycle }), /* @__PURE__ */ import_react29.default.createElement("div", { className: "eg-study-meaning" }, item.pos ? /* @__PURE__ */ import_react29.default.createElement("span", null, formatPos(item.pos)) : null, formatMeaning(item.zh)), doubles.length > 0 ? /* @__PURE__ */ import_react29.default.createElement("div", { className: "eg-study-spelling" }, "注意双写 ", /* @__PURE__ */ import_react29.default.createElement("b", null, doubles.join(" · "))) : null, /* @__PURE__ */ import_react29.default.createElement(WordExampleBlock, { itemId: item.id, example, exampleZh, word: reference, highlight: true }), /* @__PURE__ */ import_react29.default.createElement(
    WordMorphemeBlock,
    {
      word: reference,
      meaning: item.zh,
      pos: item.pos,
      bankId: item.bankId,
      initialBreakdown: lesson.info.breakdown,
      onToggleLayout: onLayoutChange
    }
  ));
}
function WordLessonActions({ lesson, item, primaryRef, busy, start, submit, hint, restudy, incomplete }) {
  const card = lesson.phase === "card";
  const progressive = item.learningMode === "progressive";
  const label = card ? progressive ? "开始补写" : "开始默写" : incomplete ? "提示" : "继续";
  const advance = card ? () => start() : incomplete ? hint : submit;
  return /* @__PURE__ */ import_react29.default.createElement("div", { className: "eg-word-foot eg-lesson-foot" }, /* @__PURE__ */ import_react29.default.createElement("button", { ref: primaryRef, className: "eg-btn primary", onClick: advance, disabled: busy, "aria-keyshortcuts": "Enter" }, label, " ", /* @__PURE__ */ import_react29.default.createElement("kbd", { "aria-hidden": "true" }, "↵")), card && progressive ? /* @__PURE__ */ import_react29.default.createElement("button", { className: "eg-btn", onClick: () => start(true), disabled: busy }, "直接默写") : null, !card ? /* @__PURE__ */ import_react29.default.createElement("button", { className: "eg-btn", onClick: restudy, disabled: busy }, "再看一遍") : null);
}

// src/client/features/word/WordFeedback.jsx
var import_react30 = __toESM(require("react"), 1);
function WordFeedback({
  res,
  itemId,
  revealed,
  busy,
  rateBusy,
  phoneticMode,
  bankId,
  onLayoutChange,
  onCyclePhoneticMode,
  onRate
}) {
  const nextBadgeRef = (0, import_react30.useRef)(null);
  const prevScheduleRef = (0, import_react30.useRef)(null);
  const nextReviewText = res && res.srs ? res.srs.nextReviewText || "" : "";
  const rating = res && res.srs ? res.srs.rating : null;
  (0, import_react30.useEffect)(() => {
    if (!res || !res.correct || !nextReviewText) {
      prevScheduleRef.current = null;
      return;
    }
    const key = `${rating ?? ""}|${nextReviewText}`;
    if (prevScheduleRef.current && prevScheduleRef.current !== key) {
      popElement(nextBadgeRef.current, "is-pulse", 340);
    }
    prevScheduleRef.current = key;
  }, [res, nextReviewText, rating]);
  if (!res) return null;
  if (res.correct) {
    return /* @__PURE__ */ import_react30.default.createElement("div", { className: "eg-fb ok" }, /* @__PURE__ */ import_react30.default.createElement("div", { className: "eg-fb-top" }, /* @__PURE__ */ import_react30.default.createElement("span", { className: "eg-fb-status" }, "拼对了"), nextReviewText ? /* @__PURE__ */ import_react30.default.createElement("span", { ref: nextBadgeRef, className: "eg-srs-next" }, nextReviewText) : null), res.srs && res.srs.canRate && res.srs.ratingPreviews ? /* @__PURE__ */ import_react30.default.createElement("div", { className: "eg-fsrs-rate", role: "group", "aria-label": "记忆体感评分（快捷键 1 / 2 / 3）" }, /* @__PURE__ */ import_react30.default.createElement("span", { className: "eg-fsrs-rate-lbl" }, "记忆体感"), /* @__PURE__ */ import_react30.default.createElement("div", { className: "eg-fsrs-rate-btns" }, FSRS_RATINGS.map((opt) => {
      const preview = res.srs.ratingPreviews[opt.key];
      if (!preview) return null;
      const active = res.srs.rating === opt.rating;
      return /* @__PURE__ */ import_react30.default.createElement(
        "button",
        {
          key: opt.key,
          type: "button",
          className: "eg-fsrs-btn" + (active ? " active" : ""),
          "aria-pressed": active ? "true" : "false",
          disabled: busy || rateBusy,
          title: "快捷键 " + opt.keyHint + "：" + opt.label + "（" + preview.text + "）",
          onClick: () => onRate(opt.rating)
        },
        /* @__PURE__ */ import_react30.default.createElement("kbd", { className: "eg-fsrs-key" }, opt.keyHint),
        /* @__PURE__ */ import_react30.default.createElement("span", { className: "eg-fsrs-lbl" }, opt.label),
        /* @__PURE__ */ import_react30.default.createElement("span", { className: "eg-fsrs-iv" }, preview.text)
      );
    }))) : null, res.reference && /[^a-zA-Z]/.test(res.reference) ? /* @__PURE__ */ import_react30.default.createElement("div", { className: "eg-fb-ref" }, /* @__PURE__ */ import_react30.default.createElement("span", { className: "lbl" }, "正确拼写"), res.reference) : null, /* @__PURE__ */ import_react30.default.createElement(
      WordPhoneticRow,
      {
        uk: res.uk,
        us: res.us,
        phonetic: res.phonetic,
        word: res.reference,
        phoneticMode,
        onCyclePhoneticMode
      }
    ), /* @__PURE__ */ import_react30.default.createElement(WordExampleBlock, { itemId, example: res.example, exampleZh: res.exampleZh, word: res.reference, highlight: true }), /* @__PURE__ */ import_react30.default.createElement(
      WordMorphemeBlock,
      {
        word: res.reference,
        meaning: res.zh,
        pos: res.pos,
        bankId,
        visible: true,
        onToggleLayout: onLayoutChange
      }
    ));
  }
  return /* @__PURE__ */ import_react30.default.createElement("div", { className: "eg-fb bad" }, /* @__PURE__ */ import_react30.default.createElement("div", { className: "eg-collapse eg-word-miss-wrap" + (!revealed ? " open" : ""), "aria-hidden": revealed ? "true" : "false" }, /* @__PURE__ */ import_react30.default.createElement("div", { className: "eg-collapse-inner" }, /* @__PURE__ */ import_react30.default.createElement("div", { className: "eg-word-miss" }, (res.revealed ? "已按错误记录，可再试一次或查看答案 · " : "拼写有误，可再试一次或查看答案 · ") + (res.srs && res.srs.nextReviewText || "5 分钟后再次巩固")))), /* @__PURE__ */ import_react30.default.createElement("div", { className: "eg-collapse eg-word-reveal" + (revealed ? " open" : ""), "aria-hidden": revealed ? "false" : "true", inert: revealed ? void 0 : true }, /* @__PURE__ */ import_react30.default.createElement("div", { className: "eg-collapse-inner" }, res.revealed ? /* @__PURE__ */ import_react30.default.createElement("div", { className: "eg-word-miss is-reveal" }, "已按错误记录，可点“再试一次”拼写 · " + (res.srs && res.srs.nextReviewText || "5 分钟后再次巩固")) : null, /* @__PURE__ */ import_react30.default.createElement("div", { className: "eg-fb-ref" }, /* @__PURE__ */ import_react30.default.createElement("span", { className: "lbl" }, "正确拼写"), res.reference), /* @__PURE__ */ import_react30.default.createElement(
    WordPhoneticRow,
    {
      uk: res.uk,
      us: res.us,
      phonetic: res.phonetic,
      word: res.reference,
      phoneticMode,
      onCyclePhoneticMode
    }
  ), /* @__PURE__ */ import_react30.default.createElement(WordExampleBlock, { itemId, example: res.example, exampleZh: res.exampleZh, word: res.reference, highlight: true }), /* @__PURE__ */ import_react30.default.createElement(
    WordMorphemeBlock,
    {
      word: res.reference,
      meaning: res.zh,
      pos: res.pos,
      bankId,
      visible: revealed,
      onToggleLayout: onLayoutChange
    }
  ))));
}

// src/client/features/word/WordView.jsx
function WordView({ open = true, bankRev = 0 } = {}) {
  const {
    item,
    lesson,
    primaryRef,
    beginSpelling,
    hint,
    restudy,
    cells,
    res,
    revealed,
    busy,
    rateBusy,
    error,
    mode,
    refs,
    liveStats,
    firstLetterHint,
    listenTarget,
    listenSentence,
    phoneticMode,
    cyclePhoneticMode,
    dueCount,
    learningCount,
    masteredCount,
    bankLabel,
    load,
    rate,
    switchMode,
    submit,
    revealAnswer,
    markMastered,
    retry,
    toggleReveal,
    setCell,
    onKey
  } = useWordPractice({ open, bankRev });
  const mainRef = (0, import_react31.useRef)(null);
  const [layoutTick, setLayoutTick] = (0, import_react31.useState)(0);
  const bumpLayout = (0, import_react31.useCallback)(() => setLayoutTick((n) => n + 1), []);
  const card = lesson?.phase === "card";
  const guide = lesson?.phase === "guide";
  const answered = !!res;
  const mainFade = useScrollFade(mainRef, [item && item.id, card, guide, answered, revealed, phoneticMode, error, layoutTick]);
  const topBar = /* @__PURE__ */ import_react31.default.createElement(
    WordTopBar,
    {
      mode,
      dueCount,
      busy,
      liveStats,
      learningCount,
      masteredCount,
      bankLabel,
      onSwitchMode: switchMode
    }
  );
  const showAnswer = Boolean(res && (res.correct || revealed));
  useIsoLayoutEffect(() => {
    const main = mainRef.current;
    if (!main) return;
    const board = main.parentElement;
    if (board.scrollHeight > board.clientHeight) board.scrollTop = board.scrollHeight;
    if (card) {
      main.scrollTop = 0;
      return;
    }
    const target = showAnswer ? main.querySelector(".eg-eg.done") || main.querySelector(".eg-phonetics-wrap") : main.querySelector(answered ? ".eg-word-miss" : ".eg-letters");
    if (!target) return;
    const reveal = () => {
      const box = main.getBoundingClientRect();
      const row = target.getBoundingClientRect();
      const offset = Math.min(row.bottom - box.bottom + 18, row.top - box.top - 16);
      main.scrollTop = Math.max(0, main.scrollTop + offset);
    };
    reveal();
    const sync = (e) => {
      if (e.propertyName === "grid-template-rows" && e.target.matches(".eg-word-pre-eg, .eg-word-reveal, .eg-word-miss-wrap")) reveal();
    };
    main.addEventListener("transitionend", sync);
    return () => main.removeEventListener("transitionend", sync);
  }, [item?.id, card, guide, answered, showAnswer]);
  if (!item) {
    return /* @__PURE__ */ import_react31.default.createElement("div", { className: "eg-word" }, topBar, /* @__PURE__ */ import_react31.default.createElement("div", { className: "eg-word-main" }, error ? /* @__PURE__ */ import_react31.default.createElement("div", { className: "eg-err" }, error) : /* @__PURE__ */ import_react31.default.createElement("div", { className: "eg-loading" }, /* @__PURE__ */ import_react31.default.createElement("span", { className: "eg-spin" }), "正在取词…"), error ? /* @__PURE__ */ import_react31.default.createElement("div", { className: "eg-foot" }, /* @__PURE__ */ import_react31.default.createElement("button", { className: "eg-btn primary", onClick: () => load(), disabled: busy }, "重试")) : null));
  }
  if (item.done) {
    return /* @__PURE__ */ import_react31.default.createElement("div", { className: "eg-word" }, topBar, /* @__PURE__ */ import_react31.default.createElement("div", { className: "eg-word-main" }, /* @__PURE__ */ import_react31.default.createElement("div", { className: "eg-srs-done", key: "done-" + mode }, /* @__PURE__ */ import_react31.default.createElement("div", { className: "eg-srs-done-title" }, "到期单词已全部复习完成"), /* @__PURE__ */ import_react31.default.createElement("div", { className: "eg-srs-done-sub" }, (bankLabel ? bankLabel + "：" : "当前词库：") + "学习中 " + learningCount + " 词 · 已掌握 " + masteredCount + " 词"), /* @__PURE__ */ import_react31.default.createElement("button", { ref: primaryRef, type: "button", className: "eg-btn primary", disabled: busy, onClick: () => switchMode("smart") }, "切回智能模式继续学习"))));
  }
  const ok = answered && !!res.correct;
  const relearn = item.learningMode && item.learningMode !== "test";
  const srsInfo = item.srs || null;
  const activeSrs = res && res.srs || srsInfo;
  const srsFam = activeSrs ? Number(activeSrs.familiarity) || 0 : 0;
  const srsMaxFam = activeSrs && Number(activeSrs.maxFamiliarity) || 5;
  const showDots = srsInfo && srsInfo.kind !== "new" && srsFam > 0;
  const cleanMeaning = formatMeaning(item.zh);
  const meaningClass = "eg-zh" + (cleanMeaning.length > 28 ? " is-xlong" : cleanMeaning.length > 16 ? " is-long" : "");
  const footerActions = lesson ? /* @__PURE__ */ import_react31.default.createElement(
    WordLessonActions,
    {
      lesson,
      item,
      primaryRef,
      busy,
      start: beginSpelling,
      submit,
      hint,
      restudy,
      incomplete: cells.includes("")
    }
  ) : answered ? /* @__PURE__ */ import_react31.default.createElement("div", { className: "eg-word-foot" }, ok ? /* @__PURE__ */ import_react31.default.createElement(import_react31.default.Fragment, null, /* @__PURE__ */ import_react31.default.createElement(
    "button",
    {
      ref: primaryRef,
      className: "eg-btn primary",
      onClick: () => load(),
      disabled: busy || rateBusy,
      title: "回车继续",
      "aria-keyshortcuts": "Enter"
    },
    "下一个",
    /* @__PURE__ */ import_react31.default.createElement("kbd", { className: "eg-enter-icon", "aria-hidden": "true" }, "↵")
  ), !(res.srs && res.srs.mastered) ? /* @__PURE__ */ import_react31.default.createElement("button", { className: "eg-btn", onClick: markMastered, disabled: busy || rateBusy, title: "太简单，直接标为已掌握" }, "已掌握") : null) : /* @__PURE__ */ import_react31.default.createElement(import_react31.default.Fragment, null, /* @__PURE__ */ import_react31.default.createElement(
    "button",
    {
      ref: primaryRef,
      className: "eg-btn primary",
      onClick: retry,
      disabled: busy,
      title: relearn ? "回车重新学习" : "回车重新拼写",
      "aria-keyshortcuts": "Enter"
    },
    relearn ? "重新学习" : "再试一次",
    /* @__PURE__ */ import_react31.default.createElement("kbd", { className: "eg-enter-icon", "aria-hidden": "true" }, "↵")
  ), /* @__PURE__ */ import_react31.default.createElement(
    "button",
    {
      className: "eg-btn",
      onClick: toggleReveal,
      disabled: busy,
      "aria-expanded": revealed ? "true" : "false"
    },
    revealed ? "收起答案" : "显示答案"
  ), /* @__PURE__ */ import_react31.default.createElement("button", { className: "eg-btn", onClick: () => load(), disabled: busy }, "下一个")), /* @__PURE__ */ import_react31.default.createElement("span", { className: "eg-kbd", title: ok ? "按 Enter 进入下一个" : relearn ? "按 Enter 重新学习" : "按 Enter 重新拼写" }, /* @__PURE__ */ import_react31.default.createElement("kbd", null, "↵"), " ", ok ? "下一个" : relearn ? "重学" : "再试")) : /* @__PURE__ */ import_react31.default.createElement("div", { className: "eg-word-foot" }, /* @__PURE__ */ import_react31.default.createElement(
    "button",
    {
      className: "eg-btn primary" + (busy ? " is-loading" : ""),
      onClick: submit,
      onPointerDown: bounceButton,
      disabled: busy || cells.some((c) => !c)
    },
    "提交",
    /* @__PURE__ */ import_react31.default.createElement("kbd", { className: "eg-enter-icon", "aria-hidden": "true" }, "↵")
  ), /* @__PURE__ */ import_react31.default.createElement(
    "button",
    {
      className: "eg-btn",
      onClick: revealAnswer,
      disabled: busy,
      title: "直接查看答案并按错误记录，方便记下后重新拼写"
    },
    "查看答案"
  ), /* @__PURE__ */ import_react31.default.createElement("button", { className: "eg-btn", onClick: () => load(), disabled: busy }, "换一个"), /* @__PURE__ */ import_react31.default.createElement("button", { className: "eg-btn", onClick: markMastered, disabled: busy, title: "太简单，直接标为已掌握" }, "已掌握"), /* @__PURE__ */ import_react31.default.createElement("span", { className: "eg-kbd", title: "回车提交" }, /* @__PURE__ */ import_react31.default.createElement("kbd", null, "↵")));
  return /* @__PURE__ */ import_react31.default.createElement(
    "div",
    {
      className: "eg-word",
      onKeyDown: (e) => {
        if (!card || e.target !== primaryRef.current || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
        const main = mainRef.current;
        const page = Math.max(40, main.clientHeight - 28);
        const distance = { ArrowUp: -40, ArrowDown: 40, PageUp: -page, PageDown: page }[e.key];
        if (!distance) return;
        e.preventDefault();
        main.scrollTop += distance;
      }
    },
    topBar,
    /* @__PURE__ */ import_react31.default.createElement(
      "div",
      {
        ref: mainRef,
        inert: busy ? true : void 0,
        onMouseDown: (e) => {
          if (e.target.closest(".eg-spk")) e.preventDefault();
        },
        className: "eg-word-main eg-scroll-fade" + (mainFade.top ? " has-fade-top" : "") + (mainFade.bottom ? " has-fade-bottom" : "")
      },
      card ? /* @__PURE__ */ import_react31.default.createElement(
        WordStudyCard,
        {
          key: item.id,
          item,
          lesson,
          phoneticMode,
          onCycle: cyclePhoneticMode,
          onLayoutChange: bumpLayout
        }
      ) : /* @__PURE__ */ import_react31.default.createElement("div", { className: "eg-word-stage", key: item.id }, /* @__PURE__ */ import_react31.default.createElement("div", { className: "eg-word-meta" }, item.pos ? /* @__PURE__ */ import_react31.default.createElement("span", { className: "eg-pos-text", title: "词性提示" }, formatPos(item.pos)) : null, item.pos ? /* @__PURE__ */ import_react31.default.createElement("span", { className: "eg-meta-sep", "aria-hidden": "true" }, "·") : null, /* @__PURE__ */ import_react31.default.createElement(
        "span",
        {
          className: "eg-srs-tag" + (srsInfo && srsInfo.kind === "review" ? " is-review" : ""),
          title: memoryTooltip(srsInfo)
        },
        guide ? "引导拼写" : item.recall && !answered ? "独立回忆" : memoryLabel(srsInfo),
        showDots ? /* @__PURE__ */ import_react31.default.createElement("span", { className: "eg-srs-dots", "aria-hidden": "true" }, Array.from({ length: srsMaxFam }, (_, idx) => /* @__PURE__ */ import_react31.default.createElement("i", { key: idx, className: "eg-srs-dot" + (idx < srsFam ? " on" : "") }))) : null,
        srsInfo && srsInfo.isHardWord ? /* @__PURE__ */ import_react31.default.createElement("span", { className: "eg-srs-hard", title: "高难度或多次遗忘词汇" }, "易错") : null
      ), /* @__PURE__ */ import_react31.default.createElement(
        SpeakButton,
        {
          className: "eg-word-listen",
          speakKey: listenTarget.key,
          wordId: busy ? "" : listenTarget.wordId,
          content: listenTarget.content,
          text: busy ? "" : listenTarget.text,
          variant: "icon",
          title: listenSentence ? "听整句（Alt+S）" : "听单词（Alt+S）",
          ariaLabel: listenSentence ? "朗读当前例句" : "朗读当前单词"
        }
      )), /* @__PURE__ */ import_react31.default.createElement("div", { className: meaningClass }, cleanMeaning), item.example ? /* @__PURE__ */ import_react31.default.createElement("div", { className: "eg-collapse eg-word-pre-eg" + (!answered ? " open" : ""), "aria-hidden": answered ? "true" : "false" }, /* @__PURE__ */ import_react31.default.createElement("div", { className: "eg-collapse-inner" }, /* @__PURE__ */ import_react31.default.createElement(WordExampleBlock, { example: item.example }))) : null, /* @__PURE__ */ import_react31.default.createElement(
        WordLetterGrid,
        {
          cells,
          answered,
          ok,
          reference: res && res.reference,
          given: guide ? lesson.given : null,
          hints: guide ? lesson.hints : null,
          firstLetterHint: firstLetterHint && !guide && !answered ? item.firstLetter || "" : "",
          busy,
          inputRefs: refs,
          onSetCell: setCell,
          onKey
        }
      ), /* @__PURE__ */ import_react31.default.createElement(
        WordFeedback,
        {
          itemId: item.id,
          res,
          revealed,
          busy,
          rateBusy,
          phoneticMode,
          bankId: item && item.bankId,
          onLayoutChange: bumpLayout,
          onCyclePhoneticMode: cyclePhoneticMode,
          onRate: rate
        }
      )),
      error ? /* @__PURE__ */ import_react31.default.createElement("div", { className: "eg-err", role: "alert" }, error) : null
    ),
    footerActions
  );
}

// src/client/features/report/useReport.js
var import_react32 = require("react");
function localDayKey(date = /* @__PURE__ */ new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}
function useReport({ open, active }) {
  const [report, setReport] = (0, import_react32.useState)(null);
  const [loading, setLoading] = (0, import_react32.useState)(false);
  const [enriching, setEnriching] = (0, import_react32.useState)(false);
  const [enrichError, setEnrichError] = (0, import_react32.useState)("");
  const [error, setError] = (0, import_react32.useState)("");
  const genRef = (0, import_react32.useRef)(0);
  const abortRef = (0, import_react32.useRef)(null);
  const enrichAbortRef = (0, import_react32.useRef)(null);
  const startedRef = (0, import_react32.useRef)(false);
  const reportRef = (0, import_react32.useRef)(null);
  (0, import_react32.useEffect)(() => {
    reportRef.current = report;
  }, [report]);
  (0, import_react32.useEffect)(() => {
    return () => {
      if (abortRef.current) abortRef.current.abort();
      if (enrichAbortRef.current) enrichAbortRef.current.abort();
    };
  }, []);
  const runEnrich = (0, import_react32.useCallback)(async (target, gen, hop = 0) => {
    if (!target || target.fallback || target.enriched !== false) return;
    if (enrichAbortRef.current) enrichAbortRef.current.abort();
    const ac = new AbortController();
    enrichAbortRef.current = ac;
    setEnriching(true);
    setEnrichError("");
    try {
      const next = await api("/report/enrich", {
        method: "POST",
        body: JSON.stringify({ date: target.date, id: target.id }),
        signal: ac.signal
      });
      if (gen !== genRef.current || ac.signal.aborted) return;
      if (target.id && next && next.id && next.id !== target.id) {
        if (!next.fallback && next.body) {
          setReport(next);
          if (next.enriched === false && hop < 1) {
            runEnrich(next, gen, hop + 1);
          }
          return;
        }
        setEnrichError("文章已更新，请点击重试");
        return;
      }
      setReport(next);
    } catch (e) {
      if (gen !== genRef.current || ac.signal.aborted || e && e.name === "AbortError") return;
      const msg = String(e && e.message || "");
      setEnrichError(/timed out/i.test(msg) ? "后台补全超时，请点击重试" : msg || "译文与练习加载失败");
    } finally {
      if (enrichAbortRef.current === ac) enrichAbortRef.current = null;
      if (gen === genRef.current) setEnriching(false);
    }
  }, []);
  const refresh = (0, import_react32.useCallback)(
    async (force) => {
      if (force) stopTts();
      const gen = ++genRef.current;
      if (abortRef.current) abortRef.current.abort();
      if (enrichAbortRef.current) {
        enrichAbortRef.current.abort();
        enrichAbortRef.current = null;
      }
      const ac = new AbortController();
      abortRef.current = ac;
      startedRef.current = true;
      setLoading(true);
      setEnriching(false);
      setEnrichError("");
      setError("");
      if (force) setReport(null);
      try {
        const next = force ? await api("/report/refresh", { method: "POST", signal: ac.signal }) : await api("/report", { signal: ac.signal });
        if (gen !== genRef.current || ac.signal.aborted) return;
        setReport(next);
        if (next && !next.fallback && next.enriched === false) {
          runEnrich(next, gen);
        }
      } catch (e) {
        if (gen !== genRef.current || ac.signal.aborted || e && e.name === "AbortError") return;
        setError(e.message || "文章加载失败");
      } finally {
        if (abortRef.current === ac) abortRef.current = null;
        if (gen === genRef.current) setLoading(false);
      }
    },
    [runEnrich]
  );
  const retryEnrich = (0, import_react32.useCallback)(() => {
    const current = reportRef.current;
    if (!current || current.fallback || current.enriched !== false) return;
    runEnrich(current, genRef.current);
  }, [runEnrich]);
  (0, import_react32.useEffect)(() => {
    if (!open || !active || loading || error) return;
    const today = localDayKey();
    const staleDate = Boolean(report && report.date && report.date !== today);
    const retryFallback = Boolean(report && report.fallback && !startedRef.current);
    if (!report && !startedRef.current || staleDate || retryFallback) {
      refresh(false);
    }
  }, [open, active, report, loading, error, refresh]);
  (0, import_react32.useEffect)(() => {
    if (!open && (error || report && report.fallback)) {
      startedRef.current = false;
      if (error) setError("");
    }
  }, [open, error, report]);
  const invalidate = (0, import_react32.useCallback)(() => {
    genRef.current += 1;
    if (abortRef.current) {
      abortRef.current.abort();
      abortRef.current = null;
    }
    if (enrichAbortRef.current) {
      enrichAbortRef.current.abort();
      enrichAbortRef.current = null;
    }
    startedRef.current = false;
    setReport(null);
    setError("");
    setEnrichError("");
    setLoading(false);
    setEnriching(false);
  }, []);
  return { report, loading, enriching, enrichError, error, refresh, retryEnrich, invalidate };
}

// src/client/features/report/ReportView.jsx
var import_react35 = __toESM(require("react"), 1);

// src/client/features/report/reportHighlight.js
function segmentReportParagraphs(paragraphs, highlights, options = {}) {
  const list = Array.isArray(paragraphs) ? paragraphs : [];
  const firstOnly = options.firstOnly !== false;
  const items = [];
  const byKey = /* @__PURE__ */ new Map();
  for (const raw of Array.isArray(highlights) ? highlights : []) {
    if (!raw || typeof raw !== "object") continue;
    const word = String(raw.word || "").trim().replace(/\s+/g, " ");
    const zh = String(raw.zh || "").trim();
    if (!word || !zh) continue;
    const key = word.toLowerCase();
    if (byKey.has(key)) continue;
    const item = { ...raw, word, zh };
    byKey.set(key, item);
    items.push(item);
  }
  if (!items.length) {
    return {
      segmentsByParagraph: list.map((p) => [{ type: "text", text: String(p || "") }]),
      matchedCount: 0
    };
  }
  items.sort((a, b) => b.word.length - a.word.length);
  let pattern = "";
  try {
    const alts = items.map((i) => escapeRegExp(i.word)).join("|");
    pattern = new RegExp(`(?<![A-Za-z0-9'’-])(?:${alts})(?![A-Za-z0-9'’-])`, "gi");
  } catch {
    return {
      segmentsByParagraph: list.map((p) => [{ type: "text", text: String(p || "") }]),
      matchedCount: 0
    };
  }
  const seenKeys = /* @__PURE__ */ new Set();
  let nextId = 0;
  const segmentsByParagraph = list.map((rawPara) => {
    const source = String(rawPara || "");
    if (!source) return [{ type: "text", text: "" }];
    pattern.lastIndex = 0;
    const segs = [];
    let cursor = 0;
    let m;
    while ((m = pattern.exec(source)) !== null) {
      const matchedText = m[0];
      if (!matchedText) {
        pattern.lastIndex += 1;
        continue;
      }
      const key = matchedText.toLowerCase().replace(/\s+/g, " ");
      const item = byKey.get(key);
      if (!item || firstOnly && seenKeys.has(key)) continue;
      if (m.index > cursor) {
        segs.push({ type: "text", text: source.slice(cursor, m.index) });
      }
      seenKeys.add(key);
      segs.push({ type: "term", id: "hl-" + nextId++, text: matchedText, item });
      cursor = m.index + matchedText.length;
    }
    if (cursor < source.length) {
      segs.push({ type: "text", text: source.slice(cursor) });
    }
    return segs.length ? segs : [{ type: "text", text: source }];
  });
  return { segmentsByParagraph, matchedCount: nextId };
}
function groupSegmentsBySentence(paragraphText, segs, sentences) {
  const source = String(paragraphText || "");
  const list = Array.isArray(sentences) ? sentences : [];
  const parts = Array.isArray(segs) ? segs : [];
  if (!source || !list.length) return null;
  if (parts.map((s) => String(s && s.text || "")).join("") !== source) return null;
  const ranges = [];
  let cursor = 0;
  for (let i = 0; i < list.length; i += 1) {
    const en = String(list[i] && list[i].en || "");
    const at = en ? source.indexOf(en, cursor) : -1;
    if (at < 0) return null;
    ranges.push({ start: at, end: at + en.length, index: i });
    cursor = at + en.length;
  }
  const cutPoints = Array.from(new Set(ranges.flatMap((r) => [r.start, r.end]))).sort((a, b) => a - b);
  const containerAt = (pos) => {
    for (const r of ranges) if (pos >= r.start && pos < r.end) return r.index;
    return -1;
  };
  const pieces = [];
  let offset = 0;
  for (const seg of parts) {
    const start = offset;
    const end = offset + seg.text.length;
    offset = end;
    if (!seg.text) continue;
    if (seg.type === "term") {
      pieces.push({ container: containerAt(start), seg });
      continue;
    }
    let from = start;
    for (const cut of [...cutPoints.filter((c) => c > start && c < end), end]) {
      pieces.push({ container: containerAt(from), seg: { type: "text", text: source.slice(from, cut) } });
      from = cut;
    }
  }
  const groups = [];
  for (const piece of pieces) {
    const last = groups[groups.length - 1];
    if (last && last.container === piece.container) last.segs.push(piece.seg);
    else groups.push({ container: piece.container, segs: [piece.seg] });
  }
  return groups.map(
    (g) => g.container < 0 ? { type: "gap", segs: g.segs } : { type: "sentence", index: g.container, segs: g.segs }
  );
}
function annotateSentenceSegments(sentenceEn, segs, hint = {}) {
  const source = String(sentenceEn || "");
  const parts = Array.isArray(segs) ? segs : [];
  if (!source || !parts.length) return parts;
  if (parts.map((s) => String(s && s.text || "")).join("") !== source) return parts;
  const slashPositions = /* @__PURE__ */ new Set();
  const rawChunks = hint && Array.isArray(hint.chunks) ? hint.chunks : [];
  if (rawChunks.length >= 2) {
    let cursor = 0;
    const ends = [];
    let ok = true;
    for (const raw of rawChunks) {
      const chunk = String(raw || "").replace(/\s+/g, " ").trim();
      while (cursor < source.length && /\s/.test(source[cursor])) cursor += 1;
      if (!chunk || !source.startsWith(chunk, cursor)) {
        ok = false;
        break;
      }
      cursor += chunk.length;
      ends.push(cursor);
    }
    while (cursor < source.length && /\s/.test(source[cursor])) cursor += 1;
    if (ok && cursor === source.length) {
      for (let i = 0; i < ends.length - 1; i += 1) slashPositions.add(ends[i]);
    }
  }
  let coreRanges = [];
  const rawCore = hint && Array.isArray(hint.core) ? hint.core : [];
  if (rawCore.length) {
    const lower = source.toLowerCase();
    let cursor = 0;
    const ranges = [];
    let ok = true;
    for (const raw of rawCore) {
      const piece = String(raw || "").replace(/\s+/g, " ").trim();
      if (!piece) continue;
      let at = source.indexOf(piece, cursor);
      if (at < 0) at = lower.indexOf(piece.toLowerCase(), cursor);
      if (at < 0) {
        ok = false;
        break;
      }
      ranges.push({ start: at, end: at + piece.length });
      cursor = at + piece.length;
    }
    if (ok && ranges.length) coreRanges = ranges;
  }
  if (!slashPositions.size && !coreRanges.length) return parts;
  const out = [];
  const emittedSlashes = /* @__PURE__ */ new Set();
  const maybePushSlash = (pos) => {
    if (slashPositions.has(pos) && !emittedSlashes.has(pos)) {
      emittedSlashes.add(pos);
      out.push({ type: "slash" });
    }
  };
  const isInsideCore = (start, end) => coreRanges.some((r) => start < r.end && end > r.start);
  let offset = 0;
  for (const seg of parts) {
    const text = String(seg && seg.text || "");
    const start = offset;
    const end = offset + text.length;
    offset = end;
    if (!text) continue;
    maybePushSlash(start);
    if (seg.type === "term") {
      out.push({ ...seg, inCore: isInsideCore(start, end) });
      maybePushSlash(end);
      continue;
    }
    const cuts = /* @__PURE__ */ new Set();
    for (const pos of slashPositions) {
      if (pos > start && pos < end) cuts.add(pos);
    }
    for (const r of coreRanges) {
      if (r.start > start && r.start < end) cuts.add(r.start);
      if (r.end > start && r.end < end) cuts.add(r.end);
    }
    const sortedCuts = Array.from(cuts).sort((a, b) => a - b);
    let from = start;
    for (const cut of [...sortedCuts, end]) {
      maybePushSlash(from);
      const sliceText = source.slice(from, cut);
      if (sliceText) {
        out.push({ type: "text", text: sliceText, inCore: isInsideCore(from, cut) });
      }
      from = cut;
    }
    maybePushSlash(end);
  }
  return out;
}

// src/client/features/report/ReportParagraph.jsx
var import_react33 = __toESM(require("react"), 1);
function hasSentenceHint(s) {
  return Boolean(
    s && (Array.isArray(s.chunks) && s.chunks.length >= 2 || Array.isArray(s.core) && s.core.length > 0)
  );
}
function SentenceExplainBox({ exp, open, onRetry }) {
  const expLoading = !!(exp && exp.loading);
  const expData = exp && exp.data;
  const expErr = exp && exp.error;
  const hasContent = Boolean(expLoading || expErr || expData);
  return /* @__PURE__ */ import_react33.default.createElement("div", { className: "eg-collapse eg-rexplain-collapse" + (open ? " open" : ""), "aria-hidden": open ? "false" : "true" }, /* @__PURE__ */ import_react33.default.createElement("div", { className: "eg-collapse-inner" }, hasContent ? /* @__PURE__ */ import_react33.default.createElement("div", { className: "eg-rexplain" }, expLoading ? /* @__PURE__ */ import_react33.default.createElement("div", { className: "eg-rexplain-loading" }, /* @__PURE__ */ import_react33.default.createElement("span", { className: "eg-spin" }), "正在解析句型与译法…") : expErr ? /* @__PURE__ */ import_react33.default.createElement("div", { className: "eg-rexplain-err" }, /* @__PURE__ */ import_react33.default.createElement("span", null, expErr), /* @__PURE__ */ import_react33.default.createElement("button", { type: "button", className: "eg-rslot-btn", tabIndex: open ? void 0 : -1, onClick: onRetry }, "重试")) : expData ? /* @__PURE__ */ import_react33.default.createElement(import_react33.default.Fragment, null, expData.structure ? /* @__PURE__ */ import_react33.default.createElement("div", { className: "eg-rexplain-sec" }, /* @__PURE__ */ import_react33.default.createElement("span", { className: "eg-rexplain-label" }, "句型"), /* @__PURE__ */ import_react33.default.createElement("span", { className: "eg-rexplain-text" }, expData.structure)) : null, expData.points && expData.points.length ? /* @__PURE__ */ import_react33.default.createElement("ul", { className: "eg-rexplain-pts" }, expData.points.map((pt, pi) => /* @__PURE__ */ import_react33.default.createElement("li", { key: pi, className: "eg-rexplain-pt" }, /* @__PURE__ */ import_react33.default.createElement("span", { className: "eg-rexplain-phrase" }, pt.phrase), /* @__PURE__ */ import_react33.default.createElement("span", { className: "eg-rexplain-note" }, pt.note)))) : null, expData.nuance ? /* @__PURE__ */ import_react33.default.createElement("div", { className: "eg-rexplain-sec" }, /* @__PURE__ */ import_react33.default.createElement("span", { className: "eg-rexplain-label" }, "译法"), /* @__PURE__ */ import_react33.default.createElement("span", { className: "eg-rexplain-text" }, expData.nuance)) : null) : null) : null));
}
function ReportParagraph({
  index,
  segs,
  paragraphText,
  info,
  enriching,
  reveal,
  explains,
  activeTermId,
  onToggleGist,
  onToggleSentence,
  onExplainToggle,
  onWordClick
}) {
  const renderSeg = (seg, j) => {
    if (seg.type === "slash") {
      return /* @__PURE__ */ import_react33.default.createElement("span", { key: "sl-" + j, className: "eg-rslash", "aria-hidden": "true" }, "/");
    }
    if (seg.type !== "term") {
      return seg.inCore ? /* @__PURE__ */ import_react33.default.createElement("span", { key: "c-" + j, className: "eg-rcore" }, seg.text) : seg.text;
    }
    const isActive = activeTermId === seg.id;
    return /* @__PURE__ */ import_react33.default.createElement(
      "mark",
      {
        key: seg.id + "-" + j,
        className: "eg-rword" + (isActive ? " is-active" : "") + (seg.inCore ? " is-core" : ""),
        role: "button",
        tabIndex: 0,
        "aria-expanded": isActive ? "true" : "false",
        onClick: (e) => onWordClick(e, seg),
        onKeyDown: (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            e.stopPropagation();
            onWordClick(e, seg);
          }
        }
      },
      seg.text
    );
  };
  if (!info || !info.groups && !info.gist && !enriching) {
    return /* @__PURE__ */ import_react33.default.createElement("p", { className: "eg-rp" }, segs.map(renderSeg));
  }
  const handleSentenceClick = (e, key) => {
    if (e.altKey) return;
    const sel = typeof window !== "undefined" && window.getSelection ? window.getSelection() : null;
    if (sel && String(sel).trim()) return;
    if (e.target && e.target.closest && e.target.closest(".eg-rword")) return;
    onToggleSentence(key);
  };
  const handleSentenceKeyDown = (e, key) => {
    if (e.target !== e.currentTarget) return;
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      e.stopPropagation();
      onToggleSentence(key);
    }
  };
  const children = info.groups ? info.groups.map((g, gi) => {
    if (g.type !== "sentence") {
      return /* @__PURE__ */ import_react33.default.createElement(import_react33.default.Fragment, { key: "gap-" + gi }, g.segs.map(renderSeg));
    }
    const n = info.base + g.index;
    const s = info.sentences[g.index] || {};
    const key = "s" + n;
    const canReveal = Boolean(s && s.zh || enriching && s && s.en);
    const isOpen = canReveal && !!reveal[key];
    const segList = isOpen && hasSentenceHint(s) ? annotateSentenceSegments(s.en, g.segs, s) : g.segs;
    return /* @__PURE__ */ import_react33.default.createElement(
      "span",
      {
        key,
        className: "eg-rsent" + (canReveal ? " can-reveal" : "") + (isOpen ? " is-open" : ""),
        tabIndex: canReveal ? 0 : void 0,
        "aria-expanded": canReveal ? isOpen ? "true" : "false" : void 0,
        title: canReveal ? isOpen ? "点击收起本句译文" : "点击查看本句译文" : void 0,
        onClick: canReveal ? (e) => handleSentenceClick(e, key) : void 0,
        onKeyDown: canReveal ? (e) => handleSentenceKeyDown(e, key) : void 0
      },
      segList.map(renderSeg),
      isOpen ? /* @__PURE__ */ import_react33.default.createElement("sup", { className: "eg-rsent-n", "aria-hidden": "true" }, String(n + 1)) : null
    );
  }) : segs.map(renderSeg);
  const gistKey = "g" + index;
  const canShowGist = Boolean(info.gist || enriching);
  const gistOpen = !!(canShowGist && reveal[gistKey]);
  const sentenceRows = info.sentences.map((s, si) => ({ s, si, n: info.base + si })).filter(({ s }) => Boolean(s && s.zh || enriching && s && s.en));
  const hasOpenSentence = sentenceRows.some(({ n }) => Boolean(reveal["s" + n]));
  const hasSlotTargets = canShowGist || sentenceRows.length > 0;
  const slotOpen = gistOpen || hasOpenSentence;
  return /* @__PURE__ */ import_react33.default.createElement(import_react33.default.Fragment, null, /* @__PURE__ */ import_react33.default.createElement("p", { className: "eg-rp" }, children, canShowGist ? /* @__PURE__ */ import_react33.default.createElement(
    "button",
    {
      type: "button",
      className: "eg-rgist-btn",
      "aria-expanded": gistOpen ? "true" : "false",
      title: gistOpen ? "收起本段大意" : "看本段大意（中文）",
      onClick: () => onToggleGist(gistKey)
    },
    "段意"
  ) : null), hasSlotTargets ? /* @__PURE__ */ import_react33.default.createElement(
    "div",
    {
      className: "eg-collapse eg-rslot-collapse" + (slotOpen ? " open" : ""),
      "aria-hidden": slotOpen ? "false" : "true"
    },
    /* @__PURE__ */ import_react33.default.createElement("div", { className: "eg-collapse-inner" }, /* @__PURE__ */ import_react33.default.createElement("div", { className: "eg-rslot", "aria-live": "polite" }, canShowGist ? /* @__PURE__ */ import_react33.default.createElement("div", { className: "eg-collapse" + (gistOpen ? " open" : ""), "aria-hidden": gistOpen ? "false" : "true" }, /* @__PURE__ */ import_react33.default.createElement("div", { className: "eg-collapse-inner" }, /* @__PURE__ */ import_react33.default.createElement("div", { key: gistKey, className: "eg-rslot-row is-gist" }, /* @__PURE__ */ import_react33.default.createElement("span", { className: "eg-rslot-tag" }, "段意"), info.gist ? /* @__PURE__ */ import_react33.default.createElement("span", { className: "eg-rslot-zh" }, info.gist) : /* @__PURE__ */ import_react33.default.createElement("span", { className: "eg-rslot-zh is-pending" }, /* @__PURE__ */ import_react33.default.createElement("span", { className: "eg-spin" }), "正在加载本段大意…"), /* @__PURE__ */ import_react33.default.createElement(
      "button",
      {
        type: "button",
        className: "eg-rslot-x",
        "aria-label": "收起段意",
        tabIndex: gistOpen ? void 0 : -1,
        onClick: () => onToggleGist(gistKey)
      },
      "×"
    )))) : null, sentenceRows.map(({ s, si, n }) => {
      const skey = "s" + n;
      const rowOpen = Boolean(reveal[skey]);
      const exp = explains[skey] || null;
      const expOpen = !!(rowOpen && exp && exp.open);
      const expLoading = !!(exp && exp.loading);
      const explainPayload = { key: skey, pIdx: index, sIdx: si, sentence: s, paragraphText };
      return /* @__PURE__ */ import_react33.default.createElement("div", { key: skey, className: "eg-collapse" + (rowOpen ? " open" : ""), "aria-hidden": rowOpen ? "false" : "true" }, /* @__PURE__ */ import_react33.default.createElement("div", { className: "eg-collapse-inner" }, /* @__PURE__ */ import_react33.default.createElement("div", { className: "eg-rslot-row" }, /* @__PURE__ */ import_react33.default.createElement("span", { className: "eg-rslot-tag" }, String(n + 1)), /* @__PURE__ */ import_react33.default.createElement("div", { className: "eg-rslot-body" }, s.zh ? /* @__PURE__ */ import_react33.default.createElement(import_react33.default.Fragment, null, /* @__PURE__ */ import_react33.default.createElement("div", { className: "eg-rslot-zh" }, s.zh, s.en ? /* @__PURE__ */ import_react33.default.createElement(
        SpeakButton,
        {
          className: "eg-rslot-spk",
          speakKey: "report-sent-" + index + "-" + si,
          text: s.en,
          variant: "pill",
          label: "朗读",
          playingLabel: "停止",
          tabIndex: rowOpen ? void 0 : -1,
          title: "朗读本句英文"
        }
      ) : null, /* @__PURE__ */ import_react33.default.createElement(
        "button",
        {
          type: "button",
          className: "eg-rslot-btn" + (expOpen ? " is-active" : ""),
          "aria-expanded": expOpen ? "true" : "false",
          disabled: expLoading,
          tabIndex: rowOpen ? void 0 : -1,
          onClick: () => onExplainToggle(explainPayload)
        },
        expLoading ? "解析中…" : expOpen ? "收起讲解" : "为什么？"
      )), /* @__PURE__ */ import_react33.default.createElement(
        SentenceExplainBox,
        {
          exp,
          open: expOpen,
          onRetry: () => onExplainToggle({ ...explainPayload, retry: true })
        }
      )) : /* @__PURE__ */ import_react33.default.createElement("div", { className: "eg-rslot-zh is-pending" }, /* @__PURE__ */ import_react33.default.createElement("span", { className: "eg-spin" }), "正在加载本句译文…")), /* @__PURE__ */ import_react33.default.createElement(
        "button",
        {
          type: "button",
          className: "eg-rslot-x",
          "aria-label": "收起第 " + (n + 1) + " 句译文",
          tabIndex: rowOpen ? void 0 : -1,
          onClick: () => onToggleSentence(skey)
        },
        "×"
      ))));
    })))
  ) : null);
}

// src/client/features/report/ReportPractice.jsx
var import_react34 = __toESM(require("react"), 1);
function ReportPractice({ report, questions, enriching, enrichError, onRetryEnrich }) {
  const [openMap, setOpenMap] = (0, import_react34.useState)({});
  const reportKey = report ? report.id || `${report.date || ""}|${report.title || ""}|${report.body || ""}` : "";
  (0, import_react34.useEffect)(() => {
    setOpenMap({});
  }, [reportKey]);
  if (!questions.length) {
    if (enriching) {
      return /* @__PURE__ */ import_react34.default.createElement("div", { className: "eg-practice" }, /* @__PURE__ */ import_react34.default.createElement("div", { className: "eg-ptitle" }, "练一练"), /* @__PURE__ */ import_react34.default.createElement("div", { className: "eg-practice-pending" }, /* @__PURE__ */ import_react34.default.createElement("span", { className: "eg-spin" }), "正在准备翻译小题…"));
    }
    if (enrichError) {
      return /* @__PURE__ */ import_react34.default.createElement("div", { className: "eg-practice" }, /* @__PURE__ */ import_react34.default.createElement("div", { className: "eg-ptitle" }, "练一练"), /* @__PURE__ */ import_react34.default.createElement("div", { className: "eg-practice-err" }, /* @__PURE__ */ import_react34.default.createElement("span", null, enrichError), onRetryEnrich ? /* @__PURE__ */ import_react34.default.createElement("button", { type: "button", className: "eg-rslot-btn", onClick: onRetryEnrich }, "重试") : null));
    }
    return null;
  }
  return /* @__PURE__ */ import_react34.default.createElement("div", { className: "eg-practice" }, /* @__PURE__ */ import_react34.default.createElement("div", { className: "eg-ptitle" }, "练一练"), questions.map((q, i) => {
    const isOpen = !!openMap[i];
    return /* @__PURE__ */ import_react34.default.createElement("div", { key: i, className: "eg-q" + (isOpen ? " reveal" : "") }, /* @__PURE__ */ import_react34.default.createElement("div", { className: "eg-q-head" }, /* @__PURE__ */ import_react34.default.createElement("span", { className: "eg-q-n" }, String(i + 1)), /* @__PURE__ */ import_react34.default.createElement("span", { className: "eg-q-zh" }, q.zh)), /* @__PURE__ */ import_react34.default.createElement(
      "button",
      {
        className: "eg-q-toggle",
        type: "button",
        "aria-expanded": isOpen ? "true" : "false",
        onClick: () => setOpenMap((prev) => ({ ...prev, [i]: !prev[i] }))
      },
      /* @__PURE__ */ import_react34.default.createElement("span", { className: "caret", "aria-hidden": "true" }, "▸"),
      isOpen ? "收起参考" : "看参考"
    ), /* @__PURE__ */ import_react34.default.createElement("div", { className: "eg-collapse" + (isOpen ? " open" : ""), "aria-hidden": isOpen ? "false" : "true" }, /* @__PURE__ */ import_react34.default.createElement("div", { className: "eg-collapse-inner" }, /* @__PURE__ */ import_react34.default.createElement("div", { className: "eg-q-en" }, q.en))));
  }));
}

// src/client/features/report/ReportView.jsx
function ReportView({
  report,
  loading,
  enriching,
  enrichError,
  error,
  activeTermId = null,
  onWordLookup,
  onRefresh,
  onRetryEnrich
}) {
  const [reveal, setReveal] = (0, import_react35.useState)({});
  const [explains, setExplains] = (0, import_react35.useState)({});
  const reportRef = (0, import_react35.useRef)(null);
  const reportGenRef = (0, import_react35.useRef)(0);
  const reportKey = report ? report.id || `${report.date || ""}|${report.title || ""}|${report.body || ""}` : "";
  (0, import_react35.useEffect)(() => {
    reportGenRef.current += 1;
    stopTts();
    setReveal({});
    setExplains({});
  }, [reportKey]);
  const body = report ? String(report.body || "") : "";
  const highlights = report && Array.isArray(report.highlights) ? report.highlights : [];
  const paragraphs = (0, import_react35.useMemo)(() => body.split(/\n{2,}/).filter(Boolean), [body]);
  const { segmentsByParagraph, matchedCount } = (0, import_react35.useMemo)(
    () => segmentReportParagraphs(paragraphs, highlights),
    [paragraphs, highlights]
  );
  const structure = (0, import_react35.useMemo)(() => {
    const list = report && Array.isArray(report.paragraphs) ? report.paragraphs : [];
    if (!list.length || list.length !== paragraphs.length) return null;
    let base = 0;
    let revealable = 0;
    const items = segmentsByParagraph.map((segs, i) => {
      const p = list[i] || {};
      const sentences = Array.isArray(p.sentences) ? p.sentences : [];
      const groups = groupSegmentsBySentence(paragraphs[i], segs, sentences);
      const item = { gist: groups && p.gist_zh ? String(p.gist_zh) : "", sentences: groups ? sentences : [], groups, base };
      if (groups) {
        base += sentences.length;
        revealable += sentences.filter((s) => s && s.zh).length;
      }
      return item;
    });
    return revealable || items.some((it) => it.gist) || enriching && items.some((it) => it.groups) ? { items, revealable } : null;
  }, [report, paragraphs, segmentsByParagraph, enriching]);
  const toggleGist = (0, import_react35.useCallback)((key) => {
    setReveal((prev) => {
      const next = { ...prev };
      if (next[key]) delete next[key];
      else next[key] = true;
      return next;
    });
  }, []);
  const toggleSentence = (0, import_react35.useCallback)(
    (key) => {
      const wasOpen = !!reveal[key];
      setReveal((prev) => {
        const next = { ...prev };
        if (next[key]) delete next[key];
        else next[key] = true;
        return next;
      });
      if (wasOpen) {
        setExplains((prev) => {
          if (!prev[key] || !prev[key].open) return prev;
          return { ...prev, [key]: { ...prev[key], open: false } };
        });
      }
    },
    [reveal]
  );
  const handleExplainToggle = (0, import_react35.useCallback)(
    async ({ key, pIdx, sIdx, sentence, paragraphText, retry = false }) => {
      const cur = explains[key];
      if (!retry && cur && cur.loading) return;
      if (!retry && cur && cur.open && (cur.data || cur.error)) {
        setExplains((prev) => ({ ...prev, [key]: { ...prev[key], open: false } }));
        return;
      }
      const cached = cur && cur.data || sentence && sentence.explain || null;
      if (!retry && cached) {
        setExplains((prev) => ({ ...prev, [key]: { open: true, loading: false, data: cached, error: "" } }));
        return;
      }
      const gen = reportGenRef.current;
      setExplains((prev) => ({ ...prev, [key]: { open: true, loading: true, data: null, error: "" } }));
      try {
        const res = await api("/report/explain", {
          method: "POST",
          body: JSON.stringify({
            date: report && report.date,
            paragraphIndex: pIdx,
            sentenceIndex: sIdx,
            en: sentence.en,
            zh: sentence.zh || "",
            context: paragraphText,
            level: report && report.level
          })
        });
        if (reportGenRef.current !== gen) return;
        const data = res && res.explain ? res.explain : null;
        setExplains((prev) => ({
          ...prev,
          [key]: data ? { open: true, loading: false, data, error: "" } : { open: true, loading: false, data: null, error: "讲解生成失败，请重试" }
        }));
      } catch (err) {
        if (reportGenRef.current !== gen) return;
        setExplains((prev) => ({
          ...prev,
          [key]: { open: true, loading: false, data: null, error: err && err.message || "讲解生成失败，请重试" }
        }));
      }
    },
    [explains, report]
  );
  if (loading && !report) {
    return /* @__PURE__ */ import_react35.default.createElement("div", { className: "eg-loading is-stage" }, /* @__PURE__ */ import_react35.default.createElement("span", { className: "eg-spin" }), "正在生成今日文章…");
  }
  if (!report) {
    return /* @__PURE__ */ import_react35.default.createElement("div", null, /* @__PURE__ */ import_react35.default.createElement("div", { className: "eg-loading" }, error ? /* @__PURE__ */ import_react35.default.createElement("span", { className: "eg-err" }, error) : "暂无文章。"), /* @__PURE__ */ import_react35.default.createElement("div", { className: "eg-actions" }, /* @__PURE__ */ import_react35.default.createElement("button", { className: "eg-btn primary", onClick: onRefresh }, "生成今日文章")));
  }
  const questions = report.questions || [];
  const wordCount = (body.match(/[A-Za-z0-9]+(?:['’-][A-Za-z0-9]+)*/g) || []).length;
  const meta = [report.date, report.level, wordCount ? wordCount + " 词" : "", matchedCount ? matchedCount + " 个重点词" : ""].filter(Boolean).join(" · ");
  const revealedCount = structure ? structure.items.reduce(
    (sum, it) => sum + it.sentences.filter((s, si) => s && s.zh && reveal["s" + (it.base + si)]).length,
    0
  ) : 0;
  const footHint = enriching ? "中文译文、段意与翻译小题生成中…" : structure ? revealedCount ? `已看 ${revealedCount}/${structure.revealable} 句译文 · 划词或按住 Option/Alt 单击可查义` : "划词或按住 Option/Alt 单击可查义，点句子看译文" : "划词或按住 Option/Alt 单击可查义";
  const handleWordClick = (0, import_react35.useCallback)(
    (e, seg) => {
      if (!onWordLookup || !seg || !seg.text) return;
      e.stopPropagation();
      const target = e.currentTarget;
      const anchorRect = target && typeof target.getBoundingClientRect === "function" ? target.getBoundingClientRect() : null;
      const sentEl = target && typeof target.closest === "function" ? target.closest(".eg-rsent, .eg-rp") : null;
      const rawContext = sentEl ? String(sentEl.textContent || "").replace(/\s+/g, " ").trim() : "";
      onWordLookup({
        text: seg.text,
        context: rawContext,
        anchorRect,
        trigger: "report-mark",
        highlightItem: seg.item || null
      });
    },
    [onWordLookup]
  );
  return /* @__PURE__ */ import_react35.default.createElement("div", { className: "eg-report", ref: reportRef, "data-nodrag": "true" }, /* @__PURE__ */ import_react35.default.createElement("div", { className: "r-top" }, /* @__PURE__ */ import_react35.default.createElement("h2", { className: "eg-rtitle" }, report.title || "Daily Report")), /* @__PURE__ */ import_react35.default.createElement("div", { className: "eg-rmeta-row" }, meta || enriching ? /* @__PURE__ */ import_react35.default.createElement("div", { className: "eg-rmeta-left" }, meta ? /* @__PURE__ */ import_react35.default.createElement("div", { className: "eg-rmeta" }, meta) : null, enriching ? /* @__PURE__ */ import_react35.default.createElement("span", { className: "eg-renrich-pill", role: "status", "aria-live": "polite" }, /* @__PURE__ */ import_react35.default.createElement("span", { className: "eg-spin" }), "中文译文生成中…") : null) : /* @__PURE__ */ import_react35.default.createElement("span", null), /* @__PURE__ */ import_react35.default.createElement("div", { className: "eg-rmeta-actions" }, paragraphs.length ? /* @__PURE__ */ import_react35.default.createElement(
    SpeakButton,
    {
      speakKey: "report-full-" + reportKey,
      items: report.title ? [report.title, ...paragraphs] : paragraphs,
      variant: "pill",
      label: "听全文",
      playingLabel: "停止朗读",
      title: "按段落连续朗读今日文章"
    }
  ) : null, /* @__PURE__ */ import_react35.default.createElement(
    "button",
    {
      type: "button",
      className: "eg-rrefresh",
      onClick: onRefresh,
      disabled: loading,
      title: "重新生成一篇今日文章"
    },
    loading ? "生成中…" : "↻ 换一篇"
  ))), report.fallback ? /* @__PURE__ */ import_react35.default.createElement("div", { className: "eg-rnotice" }, /* @__PURE__ */ import_react35.default.createElement("span", { className: "eg-rnotice-text" }, "生成未成功，当前显示内置示例文章", report.fallbackReason ? `（${report.fallbackReason}）` : ""), /* @__PURE__ */ import_react35.default.createElement("button", { type: "button", className: "eg-rslot-btn", onClick: onRefresh, disabled: loading }, "重试")) : null, enrichError && !enriching && !report.fallback ? /* @__PURE__ */ import_react35.default.createElement("div", { className: "eg-rnotice is-err" }, /* @__PURE__ */ import_react35.default.createElement("span", { className: "eg-rnotice-text" }, enrichError), onRetryEnrich ? /* @__PURE__ */ import_react35.default.createElement("button", { type: "button", className: "eg-rslot-btn", onClick: onRetryEnrich }, "重试") : null) : null, error ? /* @__PURE__ */ import_react35.default.createElement("div", { className: "eg-rnotice is-err" }, error) : null, report.summary_zh ? /* @__PURE__ */ import_react35.default.createElement("p", { className: "eg-rsum" }, report.summary_zh) : null, segmentsByParagraph.map((segs, i) => /* @__PURE__ */ import_react35.default.createElement(
    ReportParagraph,
    {
      key: i,
      index: i,
      segs,
      paragraphText: paragraphs[i],
      info: structure ? structure.items[i] : null,
      enriching,
      reveal,
      explains,
      activeTermId,
      onToggleGist: toggleGist,
      onToggleSentence: toggleSentence,
      onExplainToggle: handleExplainToggle,
      onWordClick: handleWordClick
    }
  )), /* @__PURE__ */ import_react35.default.createElement(
    ReportPractice,
    {
      report,
      questions,
      enriching,
      enrichError,
      onRetryEnrich
    }
  ), /* @__PURE__ */ import_react35.default.createElement("div", { className: "eg-report-foot" }, enrichError && !enriching ? /* @__PURE__ */ import_react35.default.createElement("span", { className: "eg-report-foot-err" }, /* @__PURE__ */ import_react35.default.createElement("span", null, enrichError), onRetryEnrich ? /* @__PURE__ */ import_react35.default.createElement("button", { type: "button", className: "eg-rslot-btn", onClick: onRetryEnrich }, "重试") : null) : /* @__PURE__ */ import_react35.default.createElement("span", { className: "eg-report-foot-hint" }, footHint), /* @__PURE__ */ import_react35.default.createElement("button", { type: "button", className: "eg-btn", onClick: onRefresh, onPointerDown: bounceButton, disabled: loading }, loading ? "生成中…" : "↻ 换一篇")));
}

// src/client/features/coach/CoachView.jsx
var import_react37 = __toESM(require("react"), 1);

// src/client/features/coach/CoachCard.jsx
var import_react36 = __toESM(require("react"), 1);
function renderStressedEnglish(text) {
  const src = String(text || "");
  if (!src) return null;
  const parts = src.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
      return /* @__PURE__ */ import_react36.default.createElement("strong", { className: "eg-coach-stress", key: idx }, part.slice(2, -2));
    }
    return /* @__PURE__ */ import_react36.default.createElement(import_react36.default.Fragment, { key: idx }, part);
  });
}
function stripStress(text) {
  return String(text || "").replace(/\*\*([^*]+)\*\*/g, "$1");
}
function formatRelTime(iso) {
  if (!iso) return "";
  const ts = Date.parse(iso);
  if (!Number.isFinite(ts)) return "";
  const diffSec = Math.max(0, Math.floor((Date.now() - ts) / 1e3));
  if (diffSec < 45) return "刚刚";
  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) return diffMin + " 分钟前";
  const diffHour = Math.floor(diffMin / 60);
  if (diffHour < 24) return diffHour + " 小时前";
  const d = new Date(ts);
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  const hh = String(d.getHours()).padStart(2, "0");
  const min = String(d.getMinutes()).padStart(2, "0");
  return `${mm}-${dd} ${hh}:${min}`;
}
function scoreTone(score) {
  if (score >= 85) return "ok";
  if (score >= 65) return "mid";
  return "warn";
}
function CoachCard({ entry, busy, onDelete }) {
  const { copied, copy } = useCopyFeedback(1500);
  const [expanded, setExpanded] = (0, import_react36.useState)(false);
  const ttsEnabled = useSharedSelector((s) => !(s.settings && s.settings.ttsEnabled === false));
  const ttsState = useTtsState();
  const isZh2En = entry.mode === "zh2en";
  const plainSpoken = stripStress(entry.spokenEn);
  const plainCasual = stripStress(entry.casualEn);
  const highlights = Array.isArray(entry.highlights) ? entry.highlights : [];
  const orig = String(entry.originalText || "");
  const isLongOrig = orig.length > 86;
  const handleCopy = () => {
    if (plainSpoken) copy(plainSpoken);
  };
  return /* @__PURE__ */ import_react36.default.createElement("article", { className: "eg-coach-card " + (isZh2En ? "is-zh2en" : "is-en2zh") }, /* @__PURE__ */ import_react36.default.createElement("header", { className: "eg-coach-card-head" }, /* @__PURE__ */ import_react36.default.createElement("div", { className: "eg-coach-card-meta" }, /* @__PURE__ */ import_react36.default.createElement("span", { className: "eg-coach-dir " + (isZh2En ? "zh2en" : "en2zh") }, isZh2En ? "中→英" : entry.mixed ? "中英补全" : "英→中"), !isZh2En && entry.score !== null && entry.score !== void 0 ? /* @__PURE__ */ import_react36.default.createElement("span", { className: "eg-coach-score " + scoreTone(entry.score) }, entry.score + " 分") : null, !isZh2En && entry.verdict ? /* @__PURE__ */ import_react36.default.createElement("span", { className: "eg-coach-verdict" }, entry.verdict) : null, entry.createdAt ? /* @__PURE__ */ import_react36.default.createElement("span", { className: "eg-coach-time" }, formatRelTime(entry.createdAt)) : null), /* @__PURE__ */ import_react36.default.createElement("div", { className: "eg-coach-card-actions" }, plainSpoken ? /* @__PURE__ */ import_react36.default.createElement(
    "button",
    {
      type: "button",
      className: "eg-copybtn" + (copied ? " copied" : ""),
      onClick: handleCopy,
      title: isZh2En ? "复制口语英文" : "复制地道改写"
    },
    copied ? "已复制 ✓" : "复制"
  ) : null, /* @__PURE__ */ import_react36.default.createElement(
    "button",
    {
      type: "button",
      className: "eg-coach-del",
      disabled: busy,
      title: "删除这条记录",
      "aria-label": "删除这条记录",
      onClick: () => onDelete && onDelete(entry.id)
    },
    "×"
  ))), isZh2En ? /* @__PURE__ */ import_react36.default.createElement("div", { className: "eg-coach-card-body" }, /* @__PURE__ */ import_react36.default.createElement("div", { className: "eg-coach-orig" + (isLongOrig && !expanded ? " is-clamped" : "") }, /* @__PURE__ */ import_react36.default.createElement("span", { className: "eg-coach-lbl" }, "原指令"), /* @__PURE__ */ import_react36.default.createElement("span", { className: "eg-coach-orig-txt" }, orig), isLongOrig ? /* @__PURE__ */ import_react36.default.createElement("button", { type: "button", className: "eg-coach-more", onClick: () => setExpanded((v) => !v) }, expanded ? "收起" : "展开") : null), /* @__PURE__ */ import_react36.default.createElement("div", { className: "eg-coach-en-box" }, /* @__PURE__ */ import_react36.default.createElement("div", { className: "eg-coach-box-lbl" }, /* @__PURE__ */ import_react36.default.createElement("span", null, "地道口语"), /* @__PURE__ */ import_react36.default.createElement("div", { className: "eg-coach-box-right" }, /* @__PURE__ */ import_react36.default.createElement("span", { className: "eg-coach-rhythm-hint" }, "加粗为句内重读词"), plainSpoken ? /* @__PURE__ */ import_react36.default.createElement("div", { className: "eg-coach-box-btns" }, /* @__PURE__ */ import_react36.default.createElement(
    SpeakButton,
    {
      speakKey: "coach-en-" + entry.id,
      text: plainSpoken,
      variant: "pill",
      label: "朗读",
      playingLabel: "停止",
      title: "播放地道口语"
    }
  ), /* @__PURE__ */ import_react36.default.createElement(
    SpeakButton,
    {
      speakKey: "coach-slow-" + entry.id,
      text: plainSpoken,
      rate: "slow",
      variant: "pill",
      label: "慢速",
      playingLabel: "停止",
      title: "0.8× 慢速跟读重音与节奏"
    }
  )) : null)), /* @__PURE__ */ import_react36.default.createElement("div", { className: "eg-coach-en" }, renderStressedEnglish(entry.spokenEn))), entry.casualEn ? /* @__PURE__ */ import_react36.default.createElement("div", { className: "eg-coach-casual" }, /* @__PURE__ */ import_react36.default.createElement("div", { className: "eg-coach-casual-head" }, /* @__PURE__ */ import_react36.default.createElement("span", { className: "eg-coach-lbl" }, "更随口"), /* @__PURE__ */ import_react36.default.createElement(
    SpeakButton,
    {
      speakKey: "coach-casual-" + entry.id,
      text: plainCasual,
      variant: "mini",
      title: "朗读更随口表达"
    }
  )), /* @__PURE__ */ import_react36.default.createElement("span", { className: "eg-coach-casual-txt" }, renderStressedEnglish(entry.casualEn))) : null) : /* @__PURE__ */ import_react36.default.createElement("div", { className: "eg-coach-card-body" }, /* @__PURE__ */ import_react36.default.createElement("div", { className: "eg-coach-orig" + (isLongOrig && !expanded ? " is-clamped" : "") }, /* @__PURE__ */ import_react36.default.createElement("span", { className: "eg-coach-lbl" }, "你说的"), /* @__PURE__ */ import_react36.default.createElement("span", { className: "eg-coach-orig-txt is-en" }, orig), isLongOrig ? /* @__PURE__ */ import_react36.default.createElement("button", { type: "button", className: "eg-coach-more", onClick: () => setExpanded((v) => !v) }, expanded ? "收起" : "展开") : null), /* @__PURE__ */ import_react36.default.createElement("div", { className: "eg-coach-back" }, /* @__PURE__ */ import_react36.default.createElement("span", { className: "eg-coach-lbl" }, "对方听来（中文回译）"), /* @__PURE__ */ import_react36.default.createElement("span", { className: "eg-coach-back-txt" }, entry.summaryZh)), entry.asrHint ? /* @__PURE__ */ import_react36.default.createElement("div", { className: "eg-coach-asr" }, /* @__PURE__ */ import_react36.default.createElement("span", { className: "eg-coach-asr-tag" }, "语音识别提醒"), /* @__PURE__ */ import_react36.default.createElement("span", null, entry.asrHint)) : null, /* @__PURE__ */ import_react36.default.createElement("div", { className: "eg-coach-en-box" }, /* @__PURE__ */ import_react36.default.createElement("div", { className: "eg-coach-box-lbl" }, /* @__PURE__ */ import_react36.default.createElement("span", null, "地道口语"), /* @__PURE__ */ import_react36.default.createElement("div", { className: "eg-coach-box-right" }, entry.score >= 92 ? /* @__PURE__ */ import_react36.default.createElement("span", { className: "eg-coach-nat-tag" }, "表达很自然") : /* @__PURE__ */ import_react36.default.createElement("span", { className: "eg-coach-rhythm-hint" }, "加粗为重读词"), plainSpoken ? /* @__PURE__ */ import_react36.default.createElement("div", { className: "eg-coach-box-btns" }, /* @__PURE__ */ import_react36.default.createElement(
    SpeakButton,
    {
      speakKey: "coach-en-" + entry.id,
      text: plainSpoken,
      variant: "pill",
      label: "朗读",
      playingLabel: "停止",
      title: "播放地道口语"
    }
  ), /* @__PURE__ */ import_react36.default.createElement(
    SpeakButton,
    {
      speakKey: "coach-slow-" + entry.id,
      text: plainSpoken,
      rate: "slow",
      variant: "pill",
      label: "慢速",
      playingLabel: "停止",
      title: "0.8× 慢速跟读重音与节奏"
    }
  )) : null)), /* @__PURE__ */ import_react36.default.createElement("div", { className: "eg-coach-en" }, renderStressedEnglish(entry.spokenEn))), entry.tip ? /* @__PURE__ */ import_react36.default.createElement("div", { className: "eg-coach-tip" }, /* @__PURE__ */ import_react36.default.createElement("span", { className: "eg-coach-tip-lbl" }, "点评"), /* @__PURE__ */ import_react36.default.createElement("span", null, entry.tip)) : null), highlights.length ? /* @__PURE__ */ import_react36.default.createElement("div", { className: "eg-coach-hl" }, highlights.map((item, idx) => {
    const hlKey = `coach-hl-${entry.id}-${idx}`;
    const isPlaying = ttsEnabled && ttsState.activeKey === hlKey && ttsState.status === "playing";
    return /* @__PURE__ */ import_react36.default.createElement(
      "span",
      {
        className: "eg-hl-chip" + (ttsEnabled && item.en ? " is-speakable" : "") + (isPlaying ? " is-playing" : ""),
        key: idx,
        role: ttsEnabled && item.en ? "button" : void 0,
        tabIndex: ttsEnabled && item.en ? 0 : void 0,
        title: ttsEnabled && item.en ? "点击朗读：" + item.en : void 0,
        onClick: ttsEnabled && item.en ? () => playTts({ key: hlKey, text: item.en }) : void 0,
        onKeyDown: ttsEnabled && item.en ? (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            playTts({ key: hlKey, text: item.en });
          }
        } : void 0
      },
      ttsEnabled && item.en ? /* @__PURE__ */ import_react36.default.createElement(SpeakIcon, { status: isPlaying ? "playing" : "idle", size: 11 }) : null,
      /* @__PURE__ */ import_react36.default.createElement("span", { className: "en" }, item.en),
      /* @__PURE__ */ import_react36.default.createElement("span", { className: "zh" }, item.zh)
    );
  })) : null);
}

// src/client/features/coach/CoachView.jsx
var MODE_OPTIONS = [
  { id: "both", label: "双语自动" },
  { id: "zh2en", label: "仅中译英" },
  { id: "en2zh", label: "仅英译中" }
];
var FILTER_OPTIONS = [
  { id: "all", label: "全部" },
  { id: "zh2en", label: "中→英" },
  { id: "en2zh", label: "英→中" }
];
function ModeSegmented({ value, busy, onChange }) {
  return /* @__PURE__ */ import_react37.default.createElement(
    SlidingTabs,
    {
      items: MODE_OPTIONS,
      value,
      onChange,
      role: "group",
      ariaLabel: "伴随方向",
      className: "eg-coach-mode-seg",
      itemClassName: "eg-coach-mode-opt",
      indicatorClassName: "eg-seg-indicator eg-coach-mode-ind",
      disabled: busy
    }
  );
}
function CoachView({ open, active, sessionId }) {
  const {
    scope,
    setScope,
    modeFilter,
    setModeFilter,
    entries,
    loading,
    busy,
    error,
    enabled,
    liveCoachMode,
    analyzing,
    hasSession,
    toggleEnabled,
    setCoachMode,
    deleteItem,
    clearAll
  } = useCoachFeed({ open, active, sessionId });
  const [confirmClear, setConfirmClear] = (0, import_react37.useState)(false);
  const [removingIds, setRemovingIds] = (0, import_react37.useState)({});
  const removeTimersRef = (0, import_react37.useRef)({});
  (0, import_react37.useEffect)(() => {
    setConfirmClear(false);
  }, [scope, modeFilter, entries.length]);
  (0, import_react37.useEffect)(() => {
    if (!confirmClear) return void 0;
    const timer = setTimeout(() => setConfirmClear(false), 3500);
    return () => clearTimeout(timer);
  }, [confirmClear]);
  (0, import_react37.useEffect)(() => {
    return () => {
      const timers = removeTimersRef.current;
      for (const k of Object.keys(timers)) clearTimeout(timers[k]);
    };
  }, []);
  const handleClearClick = () => {
    if (busy) return;
    if (!confirmClear) {
      setConfirmClear(true);
      return;
    }
    setConfirmClear(false);
    clearAll();
  };
  const handleDelete = (id) => {
    if (!id || busy || removingIds[id]) return;
    if (prefersReducedMotion()) {
      deleteItem(id);
      return;
    }
    setRemovingIds((prev) => ({ ...prev, [id]: true }));
    removeTimersRef.current[id] = setTimeout(() => {
      delete removeTimersRef.current[id];
      deleteItem(id);
      setRemovingIds((prev) => {
        if (!prev[id]) return prev;
        const next = { ...prev };
        delete next[id];
        return next;
      });
    }, 190);
  };
  const hasEntries = entries.length > 0;
  const isFilteredEmpty = !hasEntries && !loading && !analyzing && modeFilter !== "all";
  const showFullBar = hasEntries || analyzing || isFilteredEmpty;
  const showMinimalBar = enabled && !showFullBar && !loading;
  return /* @__PURE__ */ import_react37.default.createElement("div", { className: "eg-coach" }, showFullBar ? /* @__PURE__ */ import_react37.default.createElement("div", { className: "eg-coach-bar" }, /* @__PURE__ */ import_react37.default.createElement(
    SlidingTabs,
    {
      items: FILTER_OPTIONS,
      value: modeFilter,
      onChange: setModeFilter,
      role: "group",
      ariaLabel: "方向筛选",
      className: "eg-coach-segs",
      itemClassName: "eg-coach-seg",
      indicatorClassName: "eg-seg-indicator eg-coach-seg-ind"
    }
  ), /* @__PURE__ */ import_react37.default.createElement("div", { className: "eg-coach-bar-right" }, hasSession ? /* @__PURE__ */ import_react37.default.createElement(
    "button",
    {
      type: "button",
      className: "eg-coach-scope-btn" + (scope === "session" ? " active" : ""),
      "aria-pressed": scope === "session" ? "true" : "false",
      title: scope === "session" ? "当前仅看本会话，点击查看全部会话" : "当前看全部会话，点击仅看本会话",
      onClick: () => setScope(scope === "session" ? "all" : "session")
    },
    "仅本会话"
  ) : null, hasEntries ? /* @__PURE__ */ import_react37.default.createElement(
    "button",
    {
      type: "button",
      className: "eg-coach-clear" + (confirmClear ? " is-confirm" : ""),
      disabled: busy,
      onClick: handleClearClick,
      title: confirmClear ? "再次点击确认清空当前列表记录" : "清空当前列表记录"
    },
    confirmClear ? "确认清空？" : "清空"
  ) : null, /* @__PURE__ */ import_react37.default.createElement(
    "button",
    {
      type: "button",
      className: "eg-switch eg-coach-switch",
      role: "switch",
      "aria-checked": enabled ? "true" : "false",
      "aria-label": "口语伴随",
      title: enabled ? "伴随中 · 点击暂停" : "已暂停 · 点击开启",
      disabled: busy,
      onClick: () => toggleEnabled()
    }
  ))) : showMinimalBar ? /* @__PURE__ */ import_react37.default.createElement("div", { className: "eg-coach-bar is-minimal" }, /* @__PURE__ */ import_react37.default.createElement("span", { className: "eg-coach-status" }, /* @__PURE__ */ import_react37.default.createElement("i", { className: "eg-coach-dot", "aria-hidden": "true" }), /* @__PURE__ */ import_react37.default.createElement("span", null, "伴随中")), /* @__PURE__ */ import_react37.default.createElement("div", { className: "eg-coach-bar-right" }, hasSession ? /* @__PURE__ */ import_react37.default.createElement(
    "button",
    {
      type: "button",
      className: "eg-coach-scope-btn" + (scope === "session" ? " active" : ""),
      "aria-pressed": scope === "session" ? "true" : "false",
      title: scope === "session" ? "当前仅看本会话，点击查看全部会话" : "当前看全部会话，点击仅看本会话",
      onClick: () => setScope(scope === "session" ? "all" : "session")
    },
    "仅本会话"
  ) : null, /* @__PURE__ */ import_react37.default.createElement(
    "button",
    {
      type: "button",
      className: "eg-switch eg-coach-switch",
      role: "switch",
      "aria-checked": "true",
      "aria-label": "口语伴随",
      title: "伴随中 · 点击暂停",
      disabled: busy,
      onClick: () => toggleEnabled(false)
    }
  ))) : null, error ? /* @__PURE__ */ import_react37.default.createElement("div", { className: "eg-err" }, error) : null, !enabled && !hasEntries && !loading && !analyzing && modeFilter === "all" ? /* @__PURE__ */ import_react37.default.createElement("div", { className: "eg-coach-stage" }, /* @__PURE__ */ import_react37.default.createElement("span", { className: "eg-coach-eyebrow" }, "真实工作流 · 静音伴随"), /* @__PURE__ */ import_react37.default.createElement("h2", { className: "eg-coach-title" }, "边干活，边练地道口语"), /* @__PURE__ */ import_react37.default.createElement("div", { className: "eg-coach-hints" }, /* @__PURE__ */ import_react37.default.createElement("div", { className: "eg-coach-hint-row" }, /* @__PURE__ */ import_react37.default.createElement("span", { className: "eg-coach-dir zh2en" }, "中→英"), /* @__PURE__ */ import_react37.default.createElement("span", null, "发中文指令，提炼地道口语英文与重读节奏")), /* @__PURE__ */ import_react37.default.createElement("div", { className: "eg-coach-hint-row" }, /* @__PURE__ */ import_react37.default.createElement("span", { className: "eg-coach-dir en2zh" }, "英→中"), /* @__PURE__ */ import_react37.default.createElement("span", null, "发英文指令，静默评分、中文回译核对与改写"))), /* @__PURE__ */ import_react37.default.createElement(ModeSegmented, { value: liveCoachMode, busy, onChange: setCoachMode }), /* @__PURE__ */ import_react37.default.createElement(
    "button",
    {
      type: "button",
      className: "eg-btn primary eg-coach-cta",
      disabled: busy,
      onClick: () => toggleEnabled(true)
    },
    "开启口语伴随"
  ), /* @__PURE__ */ import_react37.default.createElement("div", { className: "eg-coach-footnote" }, "仅分析开启后的新消息 · 自动跳过代码与短口水话 · 不纳入复习队列")) : null, enabled && !hasEntries && !loading && !analyzing && modeFilter === "all" ? /* @__PURE__ */ import_react37.default.createElement("div", { className: "eg-coach-stage" }, /* @__PURE__ */ import_react37.default.createElement("div", { className: "eg-coach-listen-pill" }, /* @__PURE__ */ import_react37.default.createElement("i", { className: "eg-coach-dot", "aria-hidden": "true" }), /* @__PURE__ */ import_react37.default.createElement("span", null, "正在静默伴随")), /* @__PURE__ */ import_react37.default.createElement("p", { className: "eg-coach-sub" }, "直接在 DSH 对话框发中文或英文（含语音输入）即可，结果会静默出现在底部胶囊和这里。"), /* @__PURE__ */ import_react37.default.createElement(ModeSegmented, { value: liveCoachMode, busy, onChange: setCoachMode }), hasSession && scope === "session" ? /* @__PURE__ */ import_react37.default.createElement(
    "button",
    {
      type: "button",
      className: "eg-coach-link",
      onClick: () => setScope("all")
    },
    "查看全部会话历史记录"
  ) : null, /* @__PURE__ */ import_react37.default.createElement("div", { className: "eg-coach-footnote" }, "自动跳过代码、日志与极短确认语 · 不追溯历史消息")) : null, isFilteredEmpty ? /* @__PURE__ */ import_react37.default.createElement("div", { className: "eg-coach-stage is-compact" }, /* @__PURE__ */ import_react37.default.createElement("p", { className: "eg-coach-sub" }, "当前筛选条件下暂无口语记录。"), /* @__PURE__ */ import_react37.default.createElement(
    "button",
    {
      type: "button",
      className: "eg-coach-link",
      onClick: () => setModeFilter("all")
    },
    "显示全部方向"
  )) : null, loading && !hasEntries ? /* @__PURE__ */ import_react37.default.createElement("div", { className: "eg-loading is-stage" }, /* @__PURE__ */ import_react37.default.createElement("span", { className: "eg-spin" }), "正在加载口语复盘流…") : null, analyzing ? /* @__PURE__ */ import_react37.default.createElement("div", { className: "eg-coach-analyzing" }, /* @__PURE__ */ import_react37.default.createElement("span", { className: "eg-spin" }), /* @__PURE__ */ import_react37.default.createElement("span", null, "正在分析刚才发出的指令…")) : null, hasEntries ? /* @__PURE__ */ import_react37.default.createElement("div", { className: "eg-coach-list" }, entries.map((entry) => {
    const removing = Boolean(removingIds[entry.id]);
    return /* @__PURE__ */ import_react37.default.createElement(
      "div",
      {
        key: entry.id,
        className: "eg-collapse eg-coach-item-collapse" + (removing ? "" : " open"),
        "aria-hidden": removing ? "true" : "false"
      },
      /* @__PURE__ */ import_react37.default.createElement("div", { className: "eg-collapse-inner" }, /* @__PURE__ */ import_react37.default.createElement(CoachCard, { entry, busy: busy || removing, onDelete: handleDelete }))
    );
  })) : null);
}

// src/client/features/dashboard/DashboardView.jsx
var import_react44 = __toESM(require("react"), 1);

// src/client/features/dashboard/dashboardHeatmap.js
function pad2(n) {
  return String(n).padStart(2, "0");
}
function dayStr(date) {
  return `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())}`;
}
function levelOf(n) {
  const count = Number(n) || 0;
  if (count > 60) return 4;
  if (count >= 31) return 3;
  if (count >= 11) return 2;
  if (count >= 1) return 1;
  return 0;
}
function parseDay(str) {
  if (typeof str === "string" && /^\d{4}-\d{2}-\d{2}$/.test(str)) {
    const d = /* @__PURE__ */ new Date(str + "T00:00:00");
    if (!Number.isNaN(d.getTime())) return d;
  }
  const now = /* @__PURE__ */ new Date();
  return new Date(now.getFullYear(), now.getMonth(), now.getDate());
}
function buildContributionGrid({ todayStr, range = "last-year", activityMap = {} } = {}) {
  const today = parseDay(todayStr);
  const todayKey = dayStr(today);
  const map = activityMap && typeof activityMap === "object" ? activityMap : {};
  const isYear = typeof range === "string" && /^\d{4}$/.test(range);
  let startDate;
  let endDate;
  let gridStart;
  let gridEnd;
  if (isYear) {
    const yr = Number(range);
    startDate = new Date(yr, 0, 1);
    endDate = new Date(yr, 11, 31);
    gridStart = new Date(yr, 0, 1 - startDate.getDay());
    gridEnd = new Date(yr, 11, 31 + (6 - endDate.getDay()));
  } else {
    const endSunday = new Date(today.getFullYear(), today.getMonth(), today.getDate() - today.getDay());
    startDate = new Date(endSunday.getFullYear(), endSunday.getMonth(), endSunday.getDate() - 52 * 7);
    endDate = today;
    gridStart = startDate;
    gridEnd = new Date(endSunday.getFullYear(), endSunday.getMonth(), endSunday.getDate() + 6);
  }
  const weeks = [];
  let rangeTotal = 0;
  let rangeDays = 0;
  for (let cur = new Date(gridStart.getTime()); cur <= gridEnd; ) {
    const col = [];
    for (let row = 0; row < 7; row += 1) {
      const date = new Date(cur.getTime());
      const key = dayStr(date);
      const out = date < startDate || date > endDate;
      const future = key > todayKey;
      const act = !out ? map[key] || null : null;
      const total = act ? Number(act.total) || 0 : 0;
      const level = !out ? levelOf(total) : 0;
      if (!out && act && total > 0) {
        rangeTotal += total;
        rangeDays += 1;
      }
      col.push({
        key,
        date,
        out,
        future,
        isToday: !out && key === todayKey,
        activity: act,
        level
      });
      cur.setDate(cur.getDate() + 1);
    }
    weeks.push(col);
  }
  const monthLabels = [];
  let lastCol = -10;
  for (let colIdx = 0; colIdx < weeks.length; colIdx += 1) {
    const col = weeks[colIdx];
    let targetCell = col.find((c) => !c.out && c.date.getDate() === 1);
    if (!targetCell && colIdx === 0) {
      targetCell = col.find((c) => !c.out);
    }
    if (!targetCell) continue;
    if (colIdx - lastCol < 3) continue;
    monthLabels.push({
      col: colIdx,
      label: `${targetCell.date.getMonth() + 1}月`
    });
    lastCol = colIdx;
  }
  return {
    weeks,
    monthLabels,
    rangeTotal,
    rangeDays,
    startKey: dayStr(startDate),
    endKey: dayStr(endDate)
  };
}
function getPageItems(totalPages, currentPage) {
  const total = Math.max(1, Math.floor(Number(totalPages) || 1));
  const current = Math.max(1, Math.min(total, Math.floor(Number(currentPage) || 1)));
  if (total <= 7) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }
  const pages = /* @__PURE__ */ new Set([1, total, current - 1, current, current + 1]);
  const sorted = Array.from(pages).filter((p) => p >= 1 && p <= total).sort((a, b) => a - b);
  const items = [];
  let prev = 0;
  for (const p of sorted) {
    if (prev && p - prev > 1) items.push("...");
    items.push(p);
    prev = p;
  }
  return items;
}

// src/client/features/dashboard/DashboardHeatmapCard.jsx
var import_react38 = __toESM(require("react"), 1);
var DOW_LABELS = ["", "一", "", "三", "", "五", ""];
function DashboardHeatmapCard({ range, rangeLabel, grid, onSelectDay }) {
  const [tip, setTip] = (0, import_react38.useState)(null);
  const cardRef = (0, import_react38.useRef)(null);
  const scrollRef = (0, import_react38.useRef)(null);
  useIsoLayoutEffect(() => {
    setTip(null);
    const el = scrollRef.current;
    if (el) el.scrollLeft = el.scrollWidth;
  }, [range, grid]);
  const showTip = (e, cell) => {
    const cardEl = cardRef.current;
    const cellEl = e.currentTarget;
    if (!cardEl || !cellEl) return;
    const cardRect = cardEl.getBoundingClientRect();
    const cellRect = cellEl.getBoundingClientRect();
    const rawX = cellRect.left - cardRect.left + cellRect.width / 2;
    const pad = Math.min(82, Math.max(40, cardRect.width * 0.24));
    const x = Math.round(Math.max(pad, Math.min(Math.max(pad, cardRect.width - pad), rawX)));
    const y = Math.round(cellRect.top - cardRect.top);
    setTip({ x, y, cell });
  };
  const hideTip = () => setTip(null);
  const tipCell = tip ? tip.cell : null;
  const tipAct = tipCell && tipCell.activity;
  const tipText = tipCell ? tipAct ? tipCell.key + " · 单词 " + tipAct.words + " · 句子 " + tipAct.phrases : tipCell.key + " · 无学习记录" : "";
  return /* @__PURE__ */ import_react38.default.createElement("div", { className: "eg-cal-card", ref: cardRef, "data-nodrag": "true" }, /* @__PURE__ */ import_react38.default.createElement("div", { className: "eg-gh-head" }, rangeLabel + "共完成 " + grid.rangeTotal + " 项练习 · " + grid.rangeDays + " 天"), /* @__PURE__ */ import_react38.default.createElement("div", { className: "eg-gh-wrap" }, /* @__PURE__ */ import_react38.default.createElement("div", { className: "eg-gh-dows", "aria-hidden": "true" }, DOW_LABELS.map((lbl, i) => /* @__PURE__ */ import_react38.default.createElement("span", { key: i }, lbl))), /* @__PURE__ */ import_react38.default.createElement("div", { className: "eg-gh-scroll", ref: scrollRef }, /* @__PURE__ */ import_react38.default.createElement("div", { className: "eg-gh-inner" }, /* @__PURE__ */ import_react38.default.createElement("div", { className: "eg-gh-months", style: { width: grid.weeks.length * 11 - 2 + "px" } }, grid.monthLabels.map((m) => /* @__PURE__ */ import_react38.default.createElement("span", { key: m.col, className: "eg-gh-month", style: { left: m.col * 11 + "px" } }, m.label))), /* @__PURE__ */ import_react38.default.createElement("div", { className: "eg-gh-grid", role: "grid", "aria-label": rangeLabel + "学习热力图" }, grid.weeks.map((week, ci) => /* @__PURE__ */ import_react38.default.createElement("div", { className: "eg-gh-col", key: ci }, week.map((cell, ri) => {
    if (cell.out) {
      return /* @__PURE__ */ import_react38.default.createElement("span", { className: "eg-gh-cell out", key: ri, "aria-hidden": "true" });
    }
    const has = Boolean(cell.activity && cell.activity.total > 0);
    const cls = ["eg-gh-cell", "l" + cell.level];
    if (has) cls.push("has");
    if (cell.isToday) cls.push("today");
    return /* @__PURE__ */ import_react38.default.createElement(
      "button",
      {
        key: cell.key,
        type: "button",
        className: cls.join(" "),
        "aria-label": cell.activity ? cell.key + " 单词 " + cell.activity.words + " 句子 " + cell.activity.phrases : cell.key + " 无学习记录",
        onMouseEnter: (e) => showTip(e, cell),
        onMouseLeave: hideTip,
        onFocus: (e) => showTip(e, cell),
        onBlur: hideTip,
        onClick: has ? () => onSelectDay(cell.key) : void 0
      }
    );
  }))))))), /* @__PURE__ */ import_react38.default.createElement("div", { className: "eg-gh-foot" }, /* @__PURE__ */ import_react38.default.createElement("span", { className: "eg-gh-hint" }, "点击绿色方块定位当日记录"), /* @__PURE__ */ import_react38.default.createElement("div", { className: "eg-dash-legend" }, "少", /* @__PURE__ */ import_react38.default.createElement("i", { className: "l0" }), /* @__PURE__ */ import_react38.default.createElement("i", { className: "l1" }), /* @__PURE__ */ import_react38.default.createElement("i", { className: "l2" }), /* @__PURE__ */ import_react38.default.createElement("i", { className: "l3" }), /* @__PURE__ */ import_react38.default.createElement("i", { className: "l4" }), "多")), tip ? /* @__PURE__ */ import_react38.default.createElement("div", { className: "eg-gh-tip", role: "tooltip", style: { left: tip.x + "px", top: tip.y + "px" } }, tipText) : null);
}

// src/client/features/dashboard/DashboardHistoryList.jsx
var import_react39 = __toESM(require("react"), 1);
var WEEKDAYS = ["日", "一", "二", "三", "四", "五", "六"];
var WORD_LIMIT = 5;
var PHRASE_LIMIT = 3;
function DashboardHistoryList({
  pageRecords,
  totalFilteredCount,
  safePage,
  totalPages,
  pageItems,
  flashDay,
  histHeadRef,
  onGoPage
}) {
  const [expanded, setExpanded] = (0, import_react39.useState)({});
  const ttsEnabled = useSharedSelector((s) => !(s.settings && s.settings.ttsEnabled === false));
  const ttsState = useTtsState();
  const closeTimersRef = (0, import_react39.useRef)({});
  const openRafsRef = (0, import_react39.useRef)({});
  (0, import_react39.useEffect)(() => {
    return () => {
      const timers = closeTimersRef.current;
      for (const k of Object.keys(timers)) clearTimeout(timers[k]);
      const rafs = openRafsRef.current;
      if (typeof cancelAnimationFrame === "function") {
        for (const k of Object.keys(rafs)) cancelAnimationFrame(rafs[k]);
      }
    };
  }, []);
  const toggleGroup = (key, extraCount = 0) => {
    const timers = closeTimersRef.current;
    if (timers[key]) {
      clearTimeout(timers[key]);
      delete timers[key];
    }
    const rafs = openRafsRef.current;
    if (rafs[key]) {
      if (typeof cancelAnimationFrame === "function") cancelAnimationFrame(rafs[key]);
      delete rafs[key];
    }
    const cur = expanded[key];
    if (cur === "open" || cur === "opening") {
      if (prefersReducedMotion()) {
        setExpanded((prev) => {
          const next = { ...prev };
          delete next[key];
          return next;
        });
        return;
      }
      setExpanded((prev) => ({ ...prev, [key]: "closing" }));
      const delay = Math.min(260, 150 + Math.min(extraCount, 8) * 14 + 20);
      timers[key] = setTimeout(() => {
        delete timers[key];
        setExpanded((prev) => {
          if (prev[key] !== "closing") return prev;
          const next = { ...prev };
          delete next[key];
          return next;
        });
      }, delay);
    } else {
      if (prefersReducedMotion() || typeof requestAnimationFrame !== "function") {
        setExpanded((prev) => ({ ...prev, [key]: "open" }));
        return;
      }
      setExpanded((prev) => ({ ...prev, [key]: "opening" }));
      rafs[key] = requestAnimationFrame(() => {
        rafs[key] = requestAnimationFrame(() => {
          delete rafs[key];
          setExpanded((prev) => prev[key] === "opening" ? { ...prev, [key]: "open" } : prev);
        });
      });
    }
  };
  const renderWordChip = (w, key, animCls, animStyle) => {
    const canSpeak = Boolean(ttsEnabled && w.en);
    const speakKey = "hist-w-" + key + "-" + String(w.en || "").toLowerCase();
    const isPlaying = canSpeak && ttsState.activeKey === speakKey && ttsState.status === "playing";
    return /* @__PURE__ */ import_react39.default.createElement(
      "span",
      {
        className: "eg-wchip " + (w.ok ? "ok" : "bad") + (canSpeak ? " is-speakable" : "") + animCls,
        style: animStyle,
        key,
        role: canSpeak ? "button" : void 0,
        tabIndex: canSpeak ? 0 : void 0,
        title: (w.ok ? "拼对了" : "没拼对") + (canSpeak ? " · 点击朗读" : ""),
        onClick: canSpeak ? () => playTts({ key: speakKey, text: w.en }) : void 0,
        onKeyDown: canSpeak ? (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            playTts({ key: speakKey, text: w.en });
          }
        } : void 0
      },
      canSpeak ? /* @__PURE__ */ import_react39.default.createElement(SpeakIcon, { status: isPlaying ? "playing" : "idle", size: 11 }) : null,
      /* @__PURE__ */ import_react39.default.createElement("span", { className: "w" }, w.en),
      w.zh ? /* @__PURE__ */ import_react39.default.createElement("span", { className: "m" }, w.zh) : null
    );
  };
  const renderPhraseRow = (p, key, animCls, animStyle) => /* @__PURE__ */ import_react39.default.createElement("div", { className: "eg-sent " + (p.ok ? "ok" : "bad") + animCls, style: animStyle, key }, /* @__PURE__ */ import_react39.default.createElement("span", { className: "mark" }, p.ok ? "✓" : "✗"), /* @__PURE__ */ import_react39.default.createElement("div", { className: "body" }, /* @__PURE__ */ import_react39.default.createElement("div", { className: "zh" }, p.zh), p.en ? /* @__PURE__ */ import_react39.default.createElement("div", { className: "eg-sent-en-row" }, /* @__PURE__ */ import_react39.default.createElement("div", { className: "en" }, p.en), /* @__PURE__ */ import_react39.default.createElement(
    SpeakButton,
    {
      speakKey: "hist-p-" + key + "-" + p.en.slice(0, 24),
      text: p.en,
      variant: "mini",
      title: "朗读历史句子"
    }
  )) : null));
  const renderMoreBtn = (key, total, limit, state2) => total > limit ? /* @__PURE__ */ import_react39.default.createElement(
    "button",
    {
      className: "eg-more",
      key: "more",
      "aria-expanded": state2 === "open" || state2 === "opening" ? "true" : "false",
      onClick: () => toggleGroup(key, total - limit)
    },
    state2 === "open" || state2 === "opening" ? "收起" : "展开全部 · 共 " + total + " 条"
  ) : null;
  return /* @__PURE__ */ import_react39.default.createElement("div", null, /* @__PURE__ */ import_react39.default.createElement("div", { className: "eg-hist-bar", ref: histHeadRef }, /* @__PURE__ */ import_react39.default.createElement("div", { className: "eg-hist-title" }, "每日学习记录"), /* @__PURE__ */ import_react39.default.createElement("div", { className: "eg-hist-meta" }, "共 " + totalFilteredCount + " 天" + (totalPages > 1 ? " · 第 " + safePage + " / " + totalPages + " 页" : ""))), /* @__PURE__ */ import_react39.default.createElement("div", { className: "eg-hist" }, pageRecords.map((rec) => {
    const dt = /* @__PURE__ */ new Date(rec.day + "T00:00:00");
    const wd = WEEKDAYS[dt.getDay()];
    const t = rec.totals || {};
    const allWords = rec.words || [];
    const allPhrases = rec.phrases || [];
    const wKey = rec.day + ":w";
    const pKey = rec.day + ":p";
    const wState = expanded[wKey];
    const pState = expanded[pKey];
    const headWords = allWords.slice(0, WORD_LIMIT);
    const extraWords = allWords.slice(WORD_LIMIT);
    const headPhrases = allPhrases.slice(0, PHRASE_LIMIT);
    const extraPhrases = allPhrases.slice(PHRASE_LIMIT);
    return /* @__PURE__ */ import_react39.default.createElement("div", { className: "eg-hist-day" + (flashDay === rec.day ? " is-flash" : ""), id: "eg-hist-" + rec.day, key: rec.day }, /* @__PURE__ */ import_react39.default.createElement("div", { className: "eg-hist-head" }, /* @__PURE__ */ import_react39.default.createElement("div", { className: "eg-hist-date" }, dt.getMonth() + 1 + "月" + dt.getDate() + "日", /* @__PURE__ */ import_react39.default.createElement("span", { className: "wd" }, "周" + wd)), /* @__PURE__ */ import_react39.default.createElement("div", { className: "eg-hist-count" }, "单词 " + (t.words || 0) + " · 句子 " + (t.phrases || 0))), allWords.length ? /* @__PURE__ */ import_react39.default.createElement("div", null, /* @__PURE__ */ import_react39.default.createElement("div", { className: "eg-hist-sub" }, "单词"), /* @__PURE__ */ import_react39.default.createElement("div", { className: "eg-wchips" }, headWords.map((w, i) => renderWordChip(w, "w" + i, "", void 0))), extraWords.length && (wState === "opening" || wState === "open" || wState === "closing") ? /* @__PURE__ */ import_react39.default.createElement(
      "div",
      {
        className: "eg-extra-collapse" + (wState === "open" ? " open" : ""),
        "aria-hidden": wState === "open" ? "false" : "true"
      },
      /* @__PURE__ */ import_react39.default.createElement("div", { className: "eg-extra-inner" }, /* @__PURE__ */ import_react39.default.createElement("div", { className: "eg-wchips eg-extra-wchips" }, extraWords.map((w, idx) => {
        const animCls = wState === "closing" ? " is-leave" : " is-enter";
        const animStyle = wState === "closing" ? { "--ri": Math.min(extraWords.length - 1 - idx, 8) } : { "--i": Math.min(idx, 18) };
        return renderWordChip(w, "we" + idx, animCls, animStyle);
      })))
    ) : null, renderMoreBtn(wKey, allWords.length, WORD_LIMIT, wState)) : null, allPhrases.length ? /* @__PURE__ */ import_react39.default.createElement("div", null, /* @__PURE__ */ import_react39.default.createElement("div", { className: "eg-hist-sub" }, "句子"), /* @__PURE__ */ import_react39.default.createElement("div", { className: "eg-sents" }, headPhrases.map((p, i) => renderPhraseRow(p, "p" + i, "", void 0))), extraPhrases.length && (pState === "opening" || pState === "open" || pState === "closing") ? /* @__PURE__ */ import_react39.default.createElement(
      "div",
      {
        className: "eg-extra-collapse" + (pState === "open" ? " open" : ""),
        "aria-hidden": pState === "open" ? "false" : "true"
      },
      /* @__PURE__ */ import_react39.default.createElement("div", { className: "eg-extra-inner" }, /* @__PURE__ */ import_react39.default.createElement("div", { className: "eg-sents eg-extra-sents" }, extraPhrases.map((p, idx) => {
        const animCls = pState === "closing" ? " is-leave" : " is-enter";
        const animStyle = pState === "closing" ? { "--ri": Math.min(extraPhrases.length - 1 - idx, 8) } : { "--i": Math.min(idx, 12) };
        return renderPhraseRow(p, "pe" + idx, animCls, animStyle);
      })))
    ) : null, renderMoreBtn(pKey, allPhrases.length, PHRASE_LIMIT, pState)) : null);
  })), totalPages > 1 ? /* @__PURE__ */ import_react39.default.createElement("div", { className: "eg-pager", role: "navigation", "aria-label": "学习记录分页" }, /* @__PURE__ */ import_react39.default.createElement("button", { type: "button", className: "eg-pagebtn", disabled: safePage <= 1, onClick: () => onGoPage(safePage - 1) }, "‹ 上一页"), pageItems.map(
    (it, i) => it === "..." ? /* @__PURE__ */ import_react39.default.createElement("span", { className: "eg-page-dots", key: "dots-" + i }, "…") : /* @__PURE__ */ import_react39.default.createElement(
      "button",
      {
        type: "button",
        key: it,
        className: "eg-pagebtn" + (it === safePage ? " active" : ""),
        "aria-current": it === safePage ? "page" : void 0,
        onClick: () => onGoPage(it)
      },
      String(it)
    )
  ), /* @__PURE__ */ import_react39.default.createElement(
    "button",
    {
      type: "button",
      className: "eg-pagebtn",
      disabled: safePage >= totalPages,
      onClick: () => onGoPage(safePage + 1)
    },
    "下一页 ›"
  )) : null);
}

// src/client/features/weekly/WeeklyView.jsx
var import_react43 = __toESM(require("react"), 1);

// src/client/features/weekly/WeeklyCharts.jsx
var import_react40 = __toESM(require("react"), 1);
function shortDate(day) {
  if (!day || typeof day !== "string") return "";
  return day.slice(5).replace("-", "/");
}
function DeltaPill({ value, unit = "" }) {
  if (value === null || value === void 0) return null;
  if (value === 0) return /* @__PURE__ */ import_react40.default.createElement("span", { className: "eg-wk-delta is-flat" }, "持平");
  const cls = value > 0 ? "is-up" : "is-down";
  const sign = value > 0 ? "+" : "";
  return /* @__PURE__ */ import_react40.default.createElement("span", { className: "eg-wk-delta " + cls }, sign, value, unit);
}
function DailyMiniChart({ breakdown }) {
  const days = Array.isArray(breakdown) ? breakdown : [];
  if (!days.length) return null;
  const maxTotal = Math.max(1, ...days.map((d) => Number(d.total) || 0));
  return /* @__PURE__ */ import_react40.default.createElement("div", { className: "eg-wk-chart-card" }, /* @__PURE__ */ import_react40.default.createElement("div", { className: "eg-wk-chart-head" }, /* @__PURE__ */ import_react40.default.createElement("span", null, "7 天活跃分布"), /* @__PURE__ */ import_react40.default.createElement("div", { className: "eg-wk-legend" }, /* @__PURE__ */ import_react40.default.createElement("span", null, /* @__PURE__ */ import_react40.default.createElement("i", { className: "is-word" }), "单词"), /* @__PURE__ */ import_react40.default.createElement("span", null, /* @__PURE__ */ import_react40.default.createElement("i", { className: "is-phrase" }), "短语"), /* @__PURE__ */ import_react40.default.createElement("span", null, /* @__PURE__ */ import_react40.default.createElement("i", { className: "is-coach" }), "口语"))), /* @__PURE__ */ import_react40.default.createElement("div", { className: "eg-wk-bars" }, days.map((d) => {
    const total = Number(d.total) || 0;
    const wPct = total ? (Number(d.words) || 0) / maxTotal * 100 : 0;
    const pPct = total ? (Number(d.phrases) || 0) / maxTotal * 100 : 0;
    const cPct = total ? (Number(d.coach) || 0) / maxTotal * 100 : 0;
    const tip = `${d.day} · 共 ${total} 项（单词 ${d.words} · 短语 ${d.phrases} · 口语 ${d.coach}）`;
    return /* @__PURE__ */ import_react40.default.createElement("div", { className: "eg-wk-bar-col", key: d.day, title: tip }, /* @__PURE__ */ import_react40.default.createElement("div", { className: "eg-wk-bar-track" }, total > 0 ? /* @__PURE__ */ import_react40.default.createElement("div", { className: "eg-wk-bar-stack" }, d.coach > 0 ? /* @__PURE__ */ import_react40.default.createElement("div", { className: "eg-wk-seg is-coach", style: { height: cPct + "%" } }) : null, d.phrases > 0 ? /* @__PURE__ */ import_react40.default.createElement("div", { className: "eg-wk-seg is-phrase", style: { height: pPct + "%" } }) : null, d.words > 0 ? /* @__PURE__ */ import_react40.default.createElement("div", { className: "eg-wk-seg is-word", style: { height: wPct + "%" } }) : null) : /* @__PURE__ */ import_react40.default.createElement("div", { className: "eg-wk-bar-empty" })), /* @__PURE__ */ import_react40.default.createElement("div", { className: "eg-wk-bar-val" }, total || "·"), /* @__PURE__ */ import_react40.default.createElement("div", { className: "eg-wk-bar-day" }, shortDate(d.day)));
  })));
}
function SourceTag({ source }) {
  const label = source === "word" ? "单词训练" : source === "phrase" ? "短语训练" : source === "coach" ? "口语伴随" : "综合";
  return /* @__PURE__ */ import_react40.default.createElement("span", { className: "eg-wk-src is-" + (source || "cross") }, label);
}

// src/client/features/weekly/WeeklyHeader.jsx
var import_react41 = __toESM(require("react"), 1);
function WeeklyHeader({
  weekly,
  reports,
  selected,
  selectedId,
  busy,
  subBusy,
  notice,
  error,
  onSelectId,
  onGenerateManual,
  onDeleteReport,
  onToggleSubscription
}) {
  const enabled = Boolean(weekly && weekly.enabled);
  const generating = Boolean(weekly && weekly.generating);
  const [confirmDelId, setConfirmDelId] = (0, import_react41.useState)("");
  (0, import_react41.useEffect)(() => {
    setConfirmDelId("");
  }, [selectedId]);
  (0, import_react41.useEffect)(() => {
    if (!confirmDelId) return void 0;
    const timer = setTimeout(() => setConfirmDelId(""), 3500);
    return () => clearTimeout(timer);
  }, [confirmDelId]);
  const isConfirming = Boolean(selected && confirmDelId === selected.id);
  const handleDeleteClick = () => {
    if (!selected || busy) return;
    if (!isConfirming) {
      setConfirmDelId(selected.id);
      return;
    }
    setConfirmDelId("");
    onDeleteReport(selected.id);
  };
  return /* @__PURE__ */ import_react41.default.createElement(import_react41.default.Fragment, null, /* @__PURE__ */ import_react41.default.createElement("div", { className: "eg-wk-subbar" }, /* @__PURE__ */ import_react41.default.createElement("div", { className: "eg-wk-subinfo" }, /* @__PURE__ */ import_react41.default.createElement("div", { className: "eg-wk-subrow" }, /* @__PURE__ */ import_react41.default.createElement("span", { className: "eg-wk-status-dot" + (enabled ? " is-on" : ""), "aria-hidden": "true" }), /* @__PURE__ */ import_react41.default.createElement("span", { className: "eg-wk-sublabel" }, enabled ? formatDshStatusLabel(weekly.dshStatus) + " · " + formatScheduleLabel(weekly) : "周报订阅未开启（开启后创建 DSH 每 7 天定时任务）"))), /* @__PURE__ */ import_react41.default.createElement("div", { className: "eg-wk-subactions" }, /* @__PURE__ */ import_react41.default.createElement(
    "button",
    {
      type: "button",
      className: "eg-btn eg-wk-genbtn",
      disabled: busy || generating,
      onClick: onGenerateManual
    },
    busy || generating ? "生成中…" : "立即生成近 7 天"
  ), /* @__PURE__ */ import_react41.default.createElement(
    "button",
    {
      type: "button",
      className: "eg-switch",
      role: "switch",
      "aria-checked": enabled ? "true" : "false",
      "aria-label": "学习周报订阅",
      disabled: subBusy,
      onClick: onToggleSubscription
    }
  ))), notice ? /* @__PURE__ */ import_react41.default.createElement("div", { className: "eg-wk-notice" }, notice) : null, error ? /* @__PURE__ */ import_react41.default.createElement("div", { className: "eg-dash-error" }, error) : null, reports.length > 0 ? /* @__PURE__ */ import_react41.default.createElement("div", { className: "eg-wk-archive" }, /* @__PURE__ */ import_react41.default.createElement("div", { className: "eg-wk-pills", role: "tablist", "aria-label": "历史周报期数" }, reports.map((r) => {
    const isSel = r.id === selectedId;
    const label = `${shortDate(r.startDay)}–${shortDate(r.endDay)}`;
    const tag = r.trigger === "scheduled" ? "定时" : "预览";
    return /* @__PURE__ */ import_react41.default.createElement(
      "button",
      {
        type: "button",
        key: r.id,
        role: "tab",
        "aria-selected": isSel ? "true" : "false",
        className: "eg-wk-pill" + (isSel ? " active" : ""),
        onClick: () => onSelectId(r.id)
      },
      /* @__PURE__ */ import_react41.default.createElement("span", null, label),
      /* @__PURE__ */ import_react41.default.createElement("em", { className: "eg-wk-pill-tag" }, tag)
    );
  })), selected ? /* @__PURE__ */ import_react41.default.createElement(
    "button",
    {
      type: "button",
      className: "eg-wk-del" + (isConfirming ? " is-confirm" : ""),
      disabled: busy,
      onClick: handleDeleteClick,
      title: isConfirming ? "再次点击确认删除本期周报" : "删除本期周报"
    },
    isConfirming ? "确认删除？" : "删除"
  ) : null) : null);
}

// src/client/features/weekly/WeeklyCards.jsx
var import_react42 = __toESM(require("react"), 1);
function WeeklyWordCard({ word, ai }) {
  const bankProg = word.bankProgress || {};
  const bankTotal = Number(bankProg.total) || 0;
  const masteredCount = Number(bankProg.mastered) || 0;
  const learningCount = Number(bankProg.learning) || 0;
  const masteredPct = bankTotal ? masteredCount / bankTotal * 100 : 0;
  const learningPct = bankTotal ? learningCount / bankTotal * 100 : 0;
  const forecast = word.reviewForecast || {};
  const forecastDaily = Array.isArray(forecast.daily) ? forecast.daily : [];
  const maxForecast = Math.max(1, ...forecastDaily.map((d) => Number(d.count) || 0));
  return /* @__PURE__ */ import_react42.default.createElement("div", { className: "eg-wk-card" }, /* @__PURE__ */ import_react42.default.createElement("div", { className: "eg-wk-card-head" }, /* @__PURE__ */ import_react42.default.createElement("div", { className: "eg-wk-card-title" }, "单词训练"), /* @__PURE__ */ import_react42.default.createElement("div", { className: "eg-wk-card-meta" }, word.count > 0 ? `正确率 ${word.accuracy ?? 0}%${word.newlyMasteredCount ? ` · 新掌握 ${word.newlyMasteredCount} 词` : ""}` : "本周暂无拼写记录")), bankTotal > 0 ? /* @__PURE__ */ import_react42.default.createElement("div", { className: "eg-wk-bankprog" }, /* @__PURE__ */ import_react42.default.createElement("div", { className: "eg-wk-bankprog-text" }, /* @__PURE__ */ import_react42.default.createElement("span", null, bankProg.bankName || "当前词库"), /* @__PURE__ */ import_react42.default.createElement("span", null, "已掌握 ", bankProg.mastered || 0, " · 学习中 ", bankProg.learning || 0, " / ", bankTotal)), /* @__PURE__ */ import_react42.default.createElement("div", { className: "eg-wk-progbar" }, masteredCount > 0 ? /* @__PURE__ */ import_react42.default.createElement("div", { className: "eg-wk-prog-mastered", style: { width: masteredPct.toFixed(2) + "%" } }) : null, learningCount > 0 ? /* @__PURE__ */ import_react42.default.createElement("div", { className: "eg-wk-prog-learning", style: { width: learningPct.toFixed(2) + "%" } }) : null)) : null, word.weakWords && word.weakWords.length > 0 ? /* @__PURE__ */ import_react42.default.createElement("div", { className: "eg-wk-subsec" }, /* @__PURE__ */ import_react42.default.createElement("div", { className: "eg-wk-subhead" }, /* @__PURE__ */ import_react42.default.createElement("span", null, "顽固 / 易错词（Top ", word.weakWords.length, "）"), /* @__PURE__ */ import_react42.default.createElement(
    "button",
    {
      type: "button",
      className: "eg-wk-linkbtn",
      onClick: () => store.openWordReview()
    },
    "去复习 →"
  )), /* @__PURE__ */ import_react42.default.createElement("div", { className: "eg-wk-chips" }, word.weakWords.map((w) => /* @__PURE__ */ import_react42.default.createElement("span", { className: "eg-wk-chip" + (!w.ok ? " is-bad" : ""), key: w.en }, /* @__PURE__ */ import_react42.default.createElement("b", null, w.en), w.zh ? /* @__PURE__ */ import_react42.default.createElement("span", null, w.zh) : null, w.lapses > 0 ? /* @__PURE__ */ import_react42.default.createElement("em", null, "错", w.lapses) : null)))) : null, /* @__PURE__ */ import_react42.default.createElement("div", { className: "eg-wk-subsec" }, /* @__PURE__ */ import_react42.default.createElement("div", { className: "eg-wk-subhead" }, /* @__PURE__ */ import_react42.default.createElement("span", null, "FSRS 复习预告"), /* @__PURE__ */ import_react42.default.createElement("span", { className: "eg-wk-muted" }, "已到期 ", forecast.overdueNow || 0, " 词 · 未来 7 天 ", forecast.dueNext7Days || 0, " 词")), forecastDaily.length > 0 ? /* @__PURE__ */ import_react42.default.createElement("div", { className: "eg-wk-forecast" }, forecastDaily.map((d) => /* @__PURE__ */ import_react42.default.createElement("div", { className: "eg-wk-fc-col", key: d.day, title: `${d.day}：${d.count} 词到期` }, /* @__PURE__ */ import_react42.default.createElement("div", { className: "eg-wk-fc-track" }, /* @__PURE__ */ import_react42.default.createElement(
    "div",
    {
      className: "eg-wk-fc-fill",
      style: { height: d.count ? Math.max(12, Math.round(d.count / maxForecast * 100)) + "%" : "0%" }
    }
  )), /* @__PURE__ */ import_react42.default.createElement("span", null, d.count || "·")))) : null), ai && ai.wordInsight ? /* @__PURE__ */ import_react42.default.createElement("div", { className: "eg-wk-insight" }, ai.wordInsight) : null);
}
function WeeklyPhraseCard({ phrase, ai }) {
  const [samplesOpen, setSamplesOpen] = (0, import_react42.useState)(false);
  const buckets = phrase.scoreBuckets || { high: 0, mid: 0, low: 0 };
  const bucketTotal = buckets.high + buckets.mid + buckets.low;
  return /* @__PURE__ */ import_react42.default.createElement("div", { className: "eg-wk-card" }, /* @__PURE__ */ import_react42.default.createElement("div", { className: "eg-wk-card-head" }, /* @__PURE__ */ import_react42.default.createElement("div", { className: "eg-wk-card-title" }, "短语训练"), /* @__PURE__ */ import_react42.default.createElement("div", { className: "eg-wk-card-meta" }, phrase.count > 0 ? `均分 ${phrase.avgScore ?? 0} · 通过率 ${phrase.accuracy ?? 0}%` : "本周暂无造句记录")), phrase.count > 0 ? /* @__PURE__ */ import_react42.default.createElement(import_react42.default.Fragment, null, bucketTotal > 0 ? /* @__PURE__ */ import_react42.default.createElement("div", { className: "eg-wk-buckets" }, /* @__PURE__ */ import_react42.default.createElement("div", { className: "eg-wk-bucket-bar" }, buckets.high > 0 ? /* @__PURE__ */ import_react42.default.createElement("div", { className: "is-high", style: { width: buckets.high / bucketTotal * 100 + "%" } }) : null, buckets.mid > 0 ? /* @__PURE__ */ import_react42.default.createElement("div", { className: "is-mid", style: { width: buckets.mid / bucketTotal * 100 + "%" } }) : null, buckets.low > 0 ? /* @__PURE__ */ import_react42.default.createElement("div", { className: "is-low", style: { width: buckets.low / bucketTotal * 100 + "%" } }) : null), /* @__PURE__ */ import_react42.default.createElement("div", { className: "eg-wk-bucket-labels" }, /* @__PURE__ */ import_react42.default.createElement("span", null, "优秀(≥85)：", buckets.high), /* @__PURE__ */ import_react42.default.createElement("span", null, "良好(65-84)：", buckets.mid), /* @__PURE__ */ import_react42.default.createElement("span", null, "待巩固(<65)：", buckets.low))) : null, phrase.weakSamples && phrase.weakSamples.length > 0 ? /* @__PURE__ */ import_react42.default.createElement("div", { className: "eg-wk-subsec" }, /* @__PURE__ */ import_react42.default.createElement(
    "button",
    {
      type: "button",
      className: "eg-wk-toggle-samples",
      "aria-expanded": samplesOpen ? "true" : "false",
      onClick: () => setSamplesOpen((v) => !v)
    },
    /* @__PURE__ */ import_react42.default.createElement("span", null, "待巩固译句对照（", phrase.weakSamples.length, " 条）"),
    /* @__PURE__ */ import_react42.default.createElement("span", { className: "eg-wk-caret" + (samplesOpen ? " open" : ""), "aria-hidden": "true" }, "▸")
  ), /* @__PURE__ */ import_react42.default.createElement("div", { className: "eg-collapse" + (samplesOpen ? " open" : ""), "aria-hidden": samplesOpen ? "false" : "true" }, /* @__PURE__ */ import_react42.default.createElement("div", { className: "eg-collapse-inner" }, /* @__PURE__ */ import_react42.default.createElement("div", { className: "eg-wk-samples" }, phrase.weakSamples.map((s, idx) => /* @__PURE__ */ import_react42.default.createElement("div", { className: "eg-wk-sample", key: idx }, /* @__PURE__ */ import_react42.default.createElement("div", { className: "eg-wk-sample-head" }, /* @__PURE__ */ import_react42.default.createElement("span", { className: "eg-wk-sample-zh" }, s.zh), /* @__PURE__ */ import_react42.default.createElement("span", { className: "eg-wk-score" + (s.score < 65 ? " is-low" : "") }, s.score, "分")), s.answer ? /* @__PURE__ */ import_react42.default.createElement("div", { className: "eg-wk-sample-ans" }, "你的作答：", s.answer) : null, /* @__PURE__ */ import_react42.default.createElement("div", { className: "eg-wk-sample-ref" }, "参考译文：", s.en))))))) : null, ai && ai.phraseInsight ? /* @__PURE__ */ import_react42.default.createElement("div", { className: "eg-wk-insight" }, ai.phraseInsight) : null) : /* @__PURE__ */ import_react42.default.createElement("div", { className: "eg-wk-empty-inline" }, "在「短语训练」完成几句翻译后，这里会统计均分趋势与低分句复盘。"));
}
function WeeklyCoachCard({ coach, ai, copiedKey, onCopy }) {
  return /* @__PURE__ */ import_react42.default.createElement("div", { className: "eg-wk-card" }, /* @__PURE__ */ import_react42.default.createElement("div", { className: "eg-wk-card-head" }, /* @__PURE__ */ import_react42.default.createElement("div", { className: "eg-wk-card-title" }, "口语伴随"), /* @__PURE__ */ import_react42.default.createElement("div", { className: "eg-wk-card-meta" }, coach.total > 0 ? `中→英 ${coach.zh2enCount || 0} · 英→中 ${coach.en2zhCount || 0}${coach.en2zhAvgScore !== null && coach.en2zhAvgScore !== void 0 ? ` · 实战均分 ${coach.en2zhAvgScore}` : ""}` : "本周暂无伴随记录")), coach.total > 0 ? /* @__PURE__ */ import_react42.default.createElement(import_react42.default.Fragment, null, coach.verdictDistribution && coach.verdictDistribution.length > 0 ? /* @__PURE__ */ import_react42.default.createElement("div", { className: "eg-wk-chips" }, coach.verdictDistribution.map((v) => /* @__PURE__ */ import_react42.default.createElement("span", { className: "eg-wk-chip", key: v.verdict }, /* @__PURE__ */ import_react42.default.createElement("b", null, v.verdict), /* @__PURE__ */ import_react42.default.createElement("em", null, "×", v.count))), coach.mixedCount > 0 ? /* @__PURE__ */ import_react42.default.createElement("span", { className: "eg-wk-chip" }, /* @__PURE__ */ import_react42.default.createElement("b", null, "中英夹杂"), /* @__PURE__ */ import_react42.default.createElement("em", null, "×", coach.mixedCount)) : null) : null, coach.topHighlights && coach.topHighlights.length > 0 ? /* @__PURE__ */ import_react42.default.createElement("div", { className: "eg-wk-subsec" }, /* @__PURE__ */ import_react42.default.createElement("div", { className: "eg-wk-subhead" }, /* @__PURE__ */ import_react42.default.createElement("span", null, "高频地道表达")), /* @__PURE__ */ import_react42.default.createElement("div", { className: "eg-wk-chips" }, coach.topHighlights.map((h) => /* @__PURE__ */ import_react42.default.createElement(
    "button",
    {
      type: "button",
      className: "eg-wk-chip is-copy",
      key: h.en,
      title: "点击复制表达",
      onClick: () => onCopy(h.en)
    },
    /* @__PURE__ */ import_react42.default.createElement("b", null, h.en),
    /* @__PURE__ */ import_react42.default.createElement("span", null, copiedKey === h.en ? "已复制" : h.zh),
    h.count > 1 ? /* @__PURE__ */ import_react42.default.createElement("em", null, "×", h.count) : null
  )))) : null, coach.asrHints && coach.asrHints.length > 0 ? /* @__PURE__ */ import_react42.default.createElement("div", { className: "eg-wk-subsec" }, /* @__PURE__ */ import_react42.default.createElement("div", { className: "eg-wk-subhead" }, /* @__PURE__ */ import_react42.default.createElement("span", null, "语音识别同音提醒")), /* @__PURE__ */ import_react42.default.createElement("div", { className: "eg-wk-asr-list" }, coach.asrHints.map((a, idx) => /* @__PURE__ */ import_react42.default.createElement("div", { className: "eg-wk-asr-item", key: idx }, /* @__PURE__ */ import_react42.default.createElement("span", null, a.asrHint))))) : null, ai && ai.coachInsight ? /* @__PURE__ */ import_react42.default.createElement("div", { className: "eg-wk-insight" }, ai.coachInsight) : null) : /* @__PURE__ */ import_react42.default.createElement("div", { className: "eg-wk-empty-inline" }, "开启「口语实战伴随」后，你在日常工作流中发出的中英文指令会自动沉淀为口语表达与评分复盘。"));
}
function WeeklyAiReviewCard({ ai, copiedKey, onCopy }) {
  if (!ai) return null;
  return /* @__PURE__ */ import_react42.default.createElement("div", { className: "eg-wk-card is-ai" }, /* @__PURE__ */ import_react42.default.createElement("div", { className: "eg-wk-card-head" }, /* @__PURE__ */ import_react42.default.createElement("div", { className: "eg-wk-card-title" }, "AI 深度复盘 & 下周行动处方")), ai.weakPatterns && ai.weakPatterns.length > 0 ? /* @__PURE__ */ import_react42.default.createElement("div", { className: "eg-wk-subsec" }, /* @__PURE__ */ import_react42.default.createElement("div", { className: "eg-wk-subhead" }, /* @__PURE__ */ import_react42.default.createElement("span", null, "共性薄弱模式")), /* @__PURE__ */ import_react42.default.createElement("div", { className: "eg-wk-patterns" }, ai.weakPatterns.map((p, idx) => /* @__PURE__ */ import_react42.default.createElement("div", { className: "eg-wk-pattern", key: idx }, /* @__PURE__ */ import_react42.default.createElement("div", { className: "eg-wk-pattern-top" }, /* @__PURE__ */ import_react42.default.createElement("span", { className: "eg-wk-pattern-tag" }, p.tag), /* @__PURE__ */ import_react42.default.createElement(SourceTag, { source: p.source })), /* @__PURE__ */ import_react42.default.createElement("div", { className: "eg-wk-pattern-detail" }, p.detail), p.example ? /* @__PURE__ */ import_react42.default.createElement("div", { className: "eg-wk-pattern-ex" }, p.example) : null)))) : null, ai.topExpressions && ai.topExpressions.length > 0 ? /* @__PURE__ */ import_react42.default.createElement("div", { className: "eg-wk-subsec" }, /* @__PURE__ */ import_react42.default.createElement("div", { className: "eg-wk-subhead" }, /* @__PURE__ */ import_react42.default.createElement("span", null, "本周精选地道表达（点击复制）")), /* @__PURE__ */ import_react42.default.createElement("div", { className: "eg-wk-exprs" }, ai.topExpressions.map((ex, idx) => /* @__PURE__ */ import_react42.default.createElement(
    "button",
    {
      type: "button",
      className: "eg-wk-expr",
      key: idx,
      onClick: () => onCopy(ex.en)
    },
    /* @__PURE__ */ import_react42.default.createElement("div", { className: "eg-wk-expr-top" }, /* @__PURE__ */ import_react42.default.createElement("span", { className: "eg-wk-expr-en" }, ex.en), /* @__PURE__ */ import_react42.default.createElement("span", { className: "eg-wk-expr-copy" }, copiedKey === ex.en ? "已复制" : "复制")),
    /* @__PURE__ */ import_react42.default.createElement("div", { className: "eg-wk-expr-zh" }, ex.zh),
    ex.note ? /* @__PURE__ */ import_react42.default.createElement("div", { className: "eg-wk-expr-note" }, ex.note) : null
  )))) : null, ai.nextWeekPlan && ai.nextWeekPlan.length > 0 ? /* @__PURE__ */ import_react42.default.createElement("div", { className: "eg-wk-subsec" }, /* @__PURE__ */ import_react42.default.createElement("div", { className: "eg-wk-subhead" }, /* @__PURE__ */ import_react42.default.createElement("span", null, "下周练习处方")), /* @__PURE__ */ import_react42.default.createElement("div", { className: "eg-wk-plan" }, ai.nextWeekPlan.map((step, idx) => /* @__PURE__ */ import_react42.default.createElement("div", { className: "eg-wk-plan-item", key: idx }, /* @__PURE__ */ import_react42.default.createElement("span", { className: "eg-wk-plan-num" }, idx + 1), /* @__PURE__ */ import_react42.default.createElement("div", { className: "eg-wk-plan-body" }, /* @__PURE__ */ import_react42.default.createElement("div", { className: "eg-wk-plan-title" }, step.title), /* @__PURE__ */ import_react42.default.createElement("div", { className: "eg-wk-plan-detail" }, step.detail)))))) : null);
}

// src/client/features/weekly/WeeklyView.jsx
function WeeklyView({ open, active }) {
  const {
    weekly,
    reports,
    selected,
    selectedId,
    setSelectedId,
    loading,
    busy,
    enriching,
    subBusy,
    error,
    notice,
    generateManual,
    enrichCurrent,
    deleteReport,
    toggleSubscription
  } = useWeeklyView({ open, active });
  const { copiedKey, copy } = useCopyFeedback(1400);
  const copyText = (text) => {
    if (text) copy(text, text);
  };
  const stats = selected && selected.stats || {};
  const period = selected && selected.period || {};
  const ov = stats.overview || {};
  const word = stats.word || {};
  const phrase = stats.phrase || {};
  const coach = stats.coach || {};
  const ai = selected && selected.ai || null;
  const periodDays = Number(period.days) || 7;
  const activeDays = Number(ov.activeDays) || 0;
  const denomDays = Math.max(periodDays, activeDays);
  return /* @__PURE__ */ import_react43.default.createElement("div", { className: "eg-wk" }, /* @__PURE__ */ import_react43.default.createElement(
    WeeklyHeader,
    {
      weekly,
      reports,
      selected,
      selectedId,
      busy,
      subBusy,
      notice,
      error,
      onSelectId: setSelectedId,
      onGenerateManual: generateManual,
      onDeleteReport: deleteReport,
      onToggleSubscription: toggleSubscription
    }
  ), loading && !reports.length ? /* @__PURE__ */ import_react43.default.createElement("div", { className: "eg-loading" }, /* @__PURE__ */ import_react43.default.createElement("span", { className: "eg-spin" }), "正在加载学习周报…") : !selected ? /* @__PURE__ */ import_react43.default.createElement("div", { className: "eg-wk-empty" }, /* @__PURE__ */ import_react43.default.createElement("div", { className: "eg-wk-empty-title" }, "还没有学习周报"), /* @__PURE__ */ import_react43.default.createElement("div", { className: "eg-wk-empty-desc" }, "开启右上角订阅后，插件会在 DSH 内置定时任务中创建每 7 天一次的推送任务；你也可以随时点击「立即生成近 7 天」先行预览复盘。")) : /* @__PURE__ */ import_react43.default.createElement("div", { className: "eg-wk-content" }, /* @__PURE__ */ import_react43.default.createElement("div", { className: "eg-wk-hero" }, /* @__PURE__ */ import_react43.default.createElement("div", { className: "eg-wk-hero-top" }, /* @__PURE__ */ import_react43.default.createElement("span", { className: "eg-wk-period" }, period.startDay || selected.startDay, " ～ ", period.endDay || selected.endDay), /* @__PURE__ */ import_react43.default.createElement("span", { className: "eg-wk-badge " + (selected.trigger === "scheduled" ? "is-sched" : "is-manual") }, selected.trigger === "scheduled" ? "定时推送" : "手动预览")), /* @__PURE__ */ import_react43.default.createElement("div", { className: "eg-wk-headline" }, selected.headline || "本周学习复盘"), ai && ai.overallSummary ? /* @__PURE__ */ import_react43.default.createElement("div", { className: "eg-wk-summary" }, ai.overallSummary) : null, selected.aiStatus === "fallback" ? /* @__PURE__ */ import_react43.default.createElement("div", { className: "eg-wk-fallback-bar" }, /* @__PURE__ */ import_react43.default.createElement("span", null, "当前为纯统计基础周报（未生成 AI 深度点评）。"), /* @__PURE__ */ import_react43.default.createElement(
    "button",
    {
      type: "button",
      className: "eg-wk-enrichbtn",
      disabled: enriching,
      onClick: enrichCurrent
    },
    enriching ? "分析中…" : "补全 AI 复盘"
  )) : null), /* @__PURE__ */ import_react43.default.createElement("div", { className: "eg-wk-kpis" }, /* @__PURE__ */ import_react43.default.createElement("div", { className: "eg-wk-kpi" }, /* @__PURE__ */ import_react43.default.createElement("div", { className: "eg-wk-kpi-label" }, "活跃天数"), /* @__PURE__ */ import_react43.default.createElement("div", { className: "eg-wk-kpi-val" }, activeDays, /* @__PURE__ */ import_react43.default.createElement("small", null, "/", denomDays, "天")), /* @__PURE__ */ import_react43.default.createElement(DeltaPill, { value: ov.activeDaysDelta, unit: "天" })), /* @__PURE__ */ import_react43.default.createElement("div", { className: "eg-wk-kpi" }, /* @__PURE__ */ import_react43.default.createElement("div", { className: "eg-wk-kpi-label" }, "单词训练"), /* @__PURE__ */ import_react43.default.createElement("div", { className: "eg-wk-kpi-val" }, word.count || 0, /* @__PURE__ */ import_react43.default.createElement("small", null, "词")), /* @__PURE__ */ import_react43.default.createElement(DeltaPill, { value: word.countDelta, unit: "词" })), /* @__PURE__ */ import_react43.default.createElement("div", { className: "eg-wk-kpi" }, /* @__PURE__ */ import_react43.default.createElement("div", { className: "eg-wk-kpi-label" }, "短语训练"), /* @__PURE__ */ import_react43.default.createElement("div", { className: "eg-wk-kpi-val" }, phrase.count || 0, /* @__PURE__ */ import_react43.default.createElement("small", null, "句")), /* @__PURE__ */ import_react43.default.createElement(DeltaPill, { value: phrase.countDelta, unit: "句" })), /* @__PURE__ */ import_react43.default.createElement("div", { className: "eg-wk-kpi" }, /* @__PURE__ */ import_react43.default.createElement("div", { className: "eg-wk-kpi-label" }, "口语伴随"), /* @__PURE__ */ import_react43.default.createElement("div", { className: "eg-wk-kpi-val" }, coach.total || 0, /* @__PURE__ */ import_react43.default.createElement("small", null, "条")), /* @__PURE__ */ import_react43.default.createElement(DeltaPill, { value: coach.totalDelta, unit: "条" }))), /* @__PURE__ */ import_react43.default.createElement(DailyMiniChart, { breakdown: ov.dailyBreakdown }), /* @__PURE__ */ import_react43.default.createElement(WeeklyWordCard, { word, ai }), /* @__PURE__ */ import_react43.default.createElement(WeeklyPhraseCard, { phrase, ai }), /* @__PURE__ */ import_react43.default.createElement(WeeklyCoachCard, { coach, ai, copiedKey, onCopy: copyText }), /* @__PURE__ */ import_react43.default.createElement(WeeklyAiReviewCard, { ai, copiedKey, onCopy: copyText })));
}

// src/client/features/dashboard/DashboardView.jsx
var PAGE_SIZE = 5;
var cachedDashboard = null;
var cachedDashboardRev = 0;
function invalidateDashboardCache() {
  cachedDashboard = null;
}
function DashboardView({ open = true, active = true }) {
  const { openWeeklyRequest, dataRev, weeklyUnread } = useSharedSelector(
    (s) => ({
      openWeeklyRequest: s.openWeeklyRequest,
      dataRev: s.dataRev || 0,
      weeklyUnread: Number(s.weekly && s.weekly.unread) || 0
    }),
    shallowEqual
  );
  const [view, setView] = (0, import_react44.useState)(() => openWeeklyRequest ? "weekly" : "heatmap");
  const lastWeeklyTickRef = (0, import_react44.useRef)(openWeeklyRequest ? openWeeklyRequest.tick : 0);
  const [data, setData] = (0, import_react44.useState)(() => cachedDashboard);
  const [loading, setLoading] = (0, import_react44.useState)(() => !cachedDashboard);
  const [error, setError] = (0, import_react44.useState)("");
  const [range, setRange] = (0, import_react44.useState)("last-year");
  const [page, setPage] = (0, import_react44.useState)(1);
  const [flashDay, setFlashDay] = (0, import_react44.useState)("");
  const flashTimerRef = (0, import_react44.useRef)(null);
  const pendingJumpRef = (0, import_react44.useRef)("");
  const histHeadRef = (0, import_react44.useRef)(null);
  (0, import_react44.useEffect)(() => {
    const req = openWeeklyRequest;
    if (!req || !req.tick || req.tick === lastWeeklyTickRef.current) return;
    lastWeeklyTickRef.current = req.tick;
    setView("weekly");
  }, [openWeeklyRequest]);
  (0, import_react44.useEffect)(() => {
    return () => clearTimeout(flashTimerRef.current);
  }, []);
  const load = (0, import_react44.useCallback)(async () => {
    if (!cachedDashboard) setLoading(true);
    setError("");
    try {
      const next = await api("/dashboard");
      cachedDashboard = next;
      cachedDashboardRev = store.dataRev || 0;
      setData(next);
    } catch (e) {
      setError(e.message || "看板加载失败");
    } finally {
      setLoading(false);
    }
  }, []);
  (0, import_react44.useEffect)(() => {
    if (dataRev !== cachedDashboardRev) invalidateDashboardCache();
    load();
  }, [dataRev, load]);
  const activity = (0, import_react44.useMemo)(() => {
    const map = {};
    if (data && Array.isArray(data.activity)) {
      for (const a of data.activity) map[a.day] = a;
    }
    return map;
  }, [data]);
  const today = data ? data.today : null;
  const streak = data ? data.streak || 0 : 0;
  const totals = data && data.totals ? data.totals : { days: 0, words: 0, phrases: 0 };
  const years = (0, import_react44.useMemo)(() => {
    const set = /* @__PURE__ */ new Set();
    const currentYear = (today || (/* @__PURE__ */ new Date()).toISOString().slice(0, 10)).slice(0, 4);
    if (/^\d{4}$/.test(currentYear)) set.add(currentYear);
    for (const key of Object.keys(activity)) {
      const y = key.slice(0, 4);
      if (/^\d{4}$/.test(y)) set.add(y);
    }
    return Array.from(set).sort((a, b) => b.localeCompare(a)).slice(0, 4);
  }, [activity, today]);
  const grid = (0, import_react44.useMemo)(
    () => buildContributionGrid({ todayStr: today, range, activityMap: activity }),
    [today, range, activity]
  );
  const records = (0, import_react44.useMemo)(() => data && Array.isArray(data.days) ? data.days : [], [data]);
  const filteredRecords = (0, import_react44.useMemo)(
    () => records.filter((r) => {
      const day = String(r && r.day || "");
      return day >= grid.startKey && day <= grid.endKey;
    }),
    [records, grid.startKey, grid.endKey]
  );
  const totalPages = Math.max(1, Math.ceil(filteredRecords.length / PAGE_SIZE));
  const safePage = Math.max(1, Math.min(page, totalPages));
  const pageRecords = (0, import_react44.useMemo)(
    () => filteredRecords.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE),
    [filteredRecords, safePage]
  );
  const pageItems = (0, import_react44.useMemo)(() => getPageItems(totalPages, safePage), [totalPages, safePage]);
  useIsoLayoutEffect(() => {
    setPage(1);
  }, [range, data]);
  const scrollAndFlash = (0, import_react44.useCallback)((day) => {
    try {
      const el = document.getElementById("eg-hist-" + day);
      if (el && el.scrollIntoView) el.scrollIntoView({ block: "start", behavior: "smooth" });
    } catch {
    }
    setFlashDay("");
    clearTimeout(flashTimerRef.current);
    setTimeout(() => {
      setFlashDay(day);
      flashTimerRef.current = setTimeout(() => setFlashDay(""), 1200);
    }, 20);
  }, []);
  (0, import_react44.useEffect)(() => {
    const pendingDay = pendingJumpRef.current;
    if (!pendingDay) return;
    if (!pageRecords.some((r) => r.day === pendingDay)) return;
    pendingJumpRef.current = "";
    scrollAndFlash(pendingDay);
  }, [safePage, pageRecords, scrollAndFlash]);
  const jumpTo = (day) => {
    const idx = filteredRecords.findIndex((r) => r.day === day);
    if (idx < 0) return;
    const targetPage = Math.floor(idx / PAGE_SIZE) + 1;
    if (targetPage !== safePage) {
      pendingJumpRef.current = day;
      setPage(targetPage);
    } else {
      pendingJumpRef.current = "";
      scrollAndFlash(day);
    }
  };
  const goPage = (nextPage) => {
    const target = Math.max(1, Math.min(totalPages, nextPage));
    if (target === safePage) return;
    pendingJumpRef.current = "";
    setPage(target);
    try {
      if (histHeadRef.current && histHeadRef.current.scrollIntoView) {
        histHeadRef.current.scrollIntoView({ block: "nearest", behavior: "smooth" });
      }
    } catch {
    }
  };
  if (loading && !data) {
    return /* @__PURE__ */ import_react44.default.createElement("div", { className: "eg-dash" }, /* @__PURE__ */ import_react44.default.createElement("div", { className: "eg-loading" }, /* @__PURE__ */ import_react44.default.createElement("span", { className: "eg-spin" }), "正在加载看板…"));
  }
  const rangeLabel = range === "last-year" ? "近一年" : range + " 年";
  const subtabItems = [
    { id: "heatmap", label: "学习看板" },
    { id: "weekly", label: "学习周报", dot: weeklyUnread > 0, dotLabel: "有未读周报" }
  ];
  const rangeItems = [
    { id: "last-year", label: "近一年" },
    ...years.map((y) => ({ id: y, label: y }))
  ];
  return /* @__PURE__ */ import_react44.default.createElement("div", { className: "eg-dash" }, /* @__PURE__ */ import_react44.default.createElement("div", { className: "eg-dash-top" }, /* @__PURE__ */ import_react44.default.createElement(
    SlidingTabs,
    {
      items: subtabItems,
      value: view,
      onChange: setView,
      ariaLabel: "看板视图",
      className: "eg-dash-subtabs",
      itemClassName: "eg-dash-subtab",
      measureDeps: [weeklyUnread]
    }
  ), view === "heatmap" ? /* @__PURE__ */ import_react44.default.createElement(
    SlidingTabs,
    {
      items: rangeItems,
      value: range,
      onChange: setRange,
      ariaLabel: "统计范围",
      className: "eg-dash-ranges",
      itemClassName: "eg-rangebtn",
      measureDeps: [years.length]
    }
  ) : null), view === "weekly" ? /* @__PURE__ */ import_react44.default.createElement("div", { className: "eg-dash-panel", key: "weekly" }, /* @__PURE__ */ import_react44.default.createElement(WeeklyView, { open, active: active && view === "weekly" })) : /* @__PURE__ */ import_react44.default.createElement("div", { className: "eg-dash-panel", key: "heatmap" }, /* @__PURE__ */ import_react44.default.createElement("div", { className: "eg-dash-sum" }, /* @__PURE__ */ import_react44.default.createElement("div", { className: "eg-stat" }, /* @__PURE__ */ import_react44.default.createElement("b", null, streak), /* @__PURE__ */ import_react44.default.createElement("span", { title: "连续学习天数" }, "连续")), /* @__PURE__ */ import_react44.default.createElement("div", { className: "eg-stat" }, /* @__PURE__ */ import_react44.default.createElement("b", null, totals.words || 0), /* @__PURE__ */ import_react44.default.createElement("span", { title: "累计单词" }, "单词")), /* @__PURE__ */ import_react44.default.createElement("div", { className: "eg-stat" }, /* @__PURE__ */ import_react44.default.createElement("b", null, totals.phrases || 0), /* @__PURE__ */ import_react44.default.createElement("span", { title: "累计句子" }, "句子")), /* @__PURE__ */ import_react44.default.createElement("div", { className: "eg-stat" }, /* @__PURE__ */ import_react44.default.createElement("b", null, totals.days || 0), /* @__PURE__ */ import_react44.default.createElement("span", { title: "累计学习天数" }, "累计"))), /* @__PURE__ */ import_react44.default.createElement(DashboardHeatmapCard, { range, rangeLabel, grid, onSelectDay: jumpTo }), error ? /* @__PURE__ */ import_react44.default.createElement("div", { className: "eg-dash-error" }, error) : null, filteredRecords.length ? /* @__PURE__ */ import_react44.default.createElement(
    DashboardHistoryList,
    {
      pageRecords,
      totalFilteredCount: filteredRecords.length,
      safePage,
      totalPages,
      pageItems,
      flashDay,
      histHeadRef,
      onGoPage: goPage
    }
  ) : /* @__PURE__ */ import_react44.default.createElement("div", { className: "eg-dash-empty" }, loading ? "正在加载…" : records.length ? rangeLabel + "还没有详细学习记录。" : "还没有学习记录，去练几题吧。")));
}

// src/client/features/settings/SettingsView.jsx
var import_react56 = __toESM(require("react"), 1);

// src/client/features/settings/SettingsWordBankImport.jsx
var import_react45 = __toESM(require("react"), 1);
var MAX_IMPORT_BYTES = 45e5;
function SettingsWordBankImport({ onClose, onImported }) {
  const [name, setName] = (0, import_react45.useState)("");
  const [filename, setFilename] = (0, import_react45.useState)("");
  const [content, setContent] = (0, import_react45.useState)("");
  const [preview, setPreview] = (0, import_react45.useState)(null);
  const [busy, setBusy] = (0, import_react45.useState)(false);
  const [error, setError] = (0, import_react45.useState)("");
  const [over, setOver] = (0, import_react45.useState)(false);
  const fileRef = (0, import_react45.useRef)(null);
  const readFile = (0, import_react45.useCallback)(async (file) => {
    if (!file) return;
    setError("");
    if (file.size > MAX_IMPORT_BYTES) {
      setError("文件过大（超过 4.5MB），请拆分后再导入");
      return;
    }
    try {
      const buf = await file.arrayBuffer();
      let text = "";
      try {
        text = new TextDecoder("utf-8", { fatal: true }).decode(buf);
      } catch {
        text = new TextDecoder("gbk").decode(buf);
      }
      setContent(text);
      setFilename(file.name || "");
      setName((prev) => prev || String(file.name || "").replace(/\.[^.]+$/, "").slice(0, 60));
      setPreview(null);
    } catch (e) {
      setError("读取文件失败：" + (e.message || e));
    }
  }, []);
  const doPreview = (0, import_react45.useCallback)(async () => {
    if (!content.trim() || busy) return;
    if (new Blob([content]).size > MAX_IMPORT_BYTES) {
      setError("词库内容过大（超过 4.5MB），请拆分后再导入");
      return;
    }
    setBusy(true);
    setError("");
    try {
      setPreview(await api("/wordbanks/preview", { method: "POST", body: JSON.stringify({ content, filename }) }));
    } catch (e) {
      setError(e.message || "解析失败");
    } finally {
      setBusy(false);
    }
  }, [content, filename, busy]);
  const doImport = (0, import_react45.useCallback)(async () => {
    if (!preview || !preview.valid || busy) return;
    if (new Blob([content]).size > MAX_IMPORT_BYTES) {
      setError("词库内容过大（超过 4.5MB），请拆分后再导入");
      return;
    }
    setBusy(true);
    setError("");
    try {
      const res = await api("/wordbanks/import", { method: "POST", body: JSON.stringify({ name, filename, content }) });
      if (res.summary) store.setStats(res.summary);
      onImported(res);
    } catch (e) {
      setError(e.message || "导入失败");
    } finally {
      setBusy(false);
    }
  }, [preview, busy, name, filename, content, onImported]);
  const onDrop = (e) => {
    e.preventDefault();
    setOver(false);
    const file = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
    if (file) readFile(file);
  };
  return /* @__PURE__ */ import_react45.default.createElement("div", { className: "eg-import", "data-nodrag": "true" }, /* @__PURE__ */ import_react45.default.createElement("div", { className: "eg-import-head" }, /* @__PURE__ */ import_react45.default.createElement("div", null, /* @__PURE__ */ import_react45.default.createElement("div", { className: "eg-import-title" }, "导入词库"), /* @__PURE__ */ import_react45.default.createElement("div", { className: "eg-import-sub" }, "CSV/TSV/TXT/JSON")), /* @__PURE__ */ import_react45.default.createElement("div", { className: "eg-import-actions" }, /* @__PURE__ */ import_react45.default.createElement(
    "button",
    {
      className: "eg-filebtn",
      onClick: () => {
        try {
          if (fileRef.current) fileRef.current.click();
        } catch {
        }
      }
    },
    filename ? "换文件" : "选择文件"
  ), /* @__PURE__ */ import_react45.default.createElement("button", { className: "eg-import-back", onClick: onClose }, "← 返回"))), /* @__PURE__ */ import_react45.default.createElement("div", { className: "eg-field" }, /* @__PURE__ */ import_react45.default.createElement("label", { htmlFor: "eg-bank-name" }, "词库名称"), /* @__PURE__ */ import_react45.default.createElement(
    "input",
    {
      id: "eg-bank-name",
      className: "eg-text",
      value: name,
      maxLength: 60,
      placeholder: "例如：CET-6 核心词",
      onChange: (e) => setName(e.target.value)
    }
  )), /* @__PURE__ */ import_react45.default.createElement(
    "div",
    {
      className: "eg-textarea-wrap" + (over ? " over" : ""),
      onDragEnter: (e) => {
        e.preventDefault();
        setOver(true);
      },
      onDragOver: (e) => {
        e.preventDefault();
        setOver(true);
      },
      onDragLeave: () => setOver(false),
      onDrop
    },
    /* @__PURE__ */ import_react45.default.createElement(
      "textarea",
      {
        className: "eg-textarea",
        value: content,
        placeholder: "把 CSV / TSV / TXT / JSON 内容粘贴到这里，或把文件拖进来…",
        onChange: (e) => {
          setContent(e.target.value);
          setFilename("");
          setPreview(null);
        }
      }
    ),
    /* @__PURE__ */ import_react45.default.createElement(
      "input",
      {
        ref: fileRef,
        type: "file",
        accept: ".csv,.tsv,.txt,.json,text/csv,text/tab-separated-values,application/json",
        style: { display: "none" },
        onChange: (e) => {
          const file = e.target.files && e.target.files[0];
          if (file) readFile(file);
          e.target.value = "";
        }
      }
    )
  ), /* @__PURE__ */ import_react45.default.createElement("div", { className: "eg-import-foot" }, /* @__PURE__ */ import_react45.default.createElement("button", { className: "eg-btn primary", onClick: doPreview, disabled: busy || !content.trim() }, busy ? "解析中…" : "解析预览"), /* @__PURE__ */ import_react45.default.createElement("button", { className: "eg-btn ghost", onClick: doImport, disabled: busy || !preview || !preview.valid }, preview && preview.valid ? "导入 " + preview.valid + " 条" : "导入")), error ? /* @__PURE__ */ import_react45.default.createElement("div", { className: "eg-err" }, error) : null, preview ? /* @__PURE__ */ import_react45.default.createElement("div", null, /* @__PURE__ */ import_react45.default.createElement("div", { className: "eg-preview" }, /* @__PURE__ */ import_react45.default.createElement("div", { className: "eg-preview-top" }, /* @__PURE__ */ import_react45.default.createElement("strong", null, "识别到 " + preview.valid + " 条"), /* @__PURE__ */ import_react45.default.createElement("span", null, String(preview.format || "").toUpperCase() + (preview.hasHeader ? " · 含表头" : "") + (preview.skippedCount ? " · 跳过 " + preview.skippedCount + " 行" : ""))), (preview.sample || []).map((item, i) => {
    const ph = item.uk || item.us ? [item.uk ? "英 /" + item.uk + "/" : "", item.us ? "美 /" + item.us + "/" : ""].filter(Boolean).join(" · ") : item.phonetic ? "/" + item.phonetic + "/" : "";
    return /* @__PURE__ */ import_react45.default.createElement("div", { className: "eg-preview-row", key: i }, /* @__PURE__ */ import_react45.default.createElement("span", { className: "w" }, item.word, ph ? /* @__PURE__ */ import_react45.default.createElement("span", { className: "ph" }, ph) : null), /* @__PURE__ */ import_react45.default.createElement("span", { className: "m" }, item.meaning), item.example ? /* @__PURE__ */ import_react45.default.createElement("span", { className: "ex" }, item.example) : null);
  })), preview.errors && preview.errors.length ? /* @__PURE__ */ import_react45.default.createElement("div", { className: "eg-preview-errors" }, preview.errors.map((e, i) => /* @__PURE__ */ import_react45.default.createElement("div", { className: "er", key: i }, "第 " + e.line + " 行：" + e.reason))) : null) : null);
}

// src/client/features/settings/useSettings.js
var import_react47 = require("react");

// src/client/features/settings/useSettingsWordBanks.js
var import_react46 = require("react");
var cachedBanks = null;
function useSettingsWordBanks({ setError, onWordBankChange }) {
  const [bankData, setBankData] = (0, import_react46.useState)(() => cachedBanks);
  const [bankNotice, setBankNotice] = (0, import_react46.useState)("");
  const bankQueueRef = (0, import_react46.useRef)(Promise.resolve());
  const bankSeqRef = (0, import_react46.useRef)(0);
  const lastConfirmedBanksRef = (0, import_react46.useRef)(cachedBanks);
  const getBankSeq = (0, import_react46.useCallback)(() => bankSeqRef.current, []);
  const syncBanks = (0, import_react46.useCallback)((banksRes, expectedSeq) => {
    if (expectedSeq !== void 0 && expectedSeq !== bankSeqRef.current) return;
    if (banksRes && Array.isArray(banksRes.banks)) {
      cachedBanks = banksRes;
      lastConfirmedBanksRef.current = banksRes;
      setBankData(banksRes);
    }
  }, []);
  const banks = bankData && Array.isArray(bankData.banks) ? bankData.banks : [];
  const activeBankId = bankData && bankData.active || "builtin";
  const builtinBanks = banks.filter((b) => b.builtin !== false);
  const customBanks = banks.filter((b) => b.builtin === false);
  const activeBankObj = banks.find((b) => b.id === activeBankId);
  const chooseBank = (0, import_react46.useCallback)(
    (id) => {
      if (!id || id === activeBankId) return void 0;
      const seq = ++bankSeqRef.current;
      setError("");
      setBankNotice("");
      setBankData((cur) => {
        if (!cur) return cur;
        const next = { ...cur, active: id };
        cachedBanks = next;
        return next;
      });
      const task = bankQueueRef.current.then(async () => {
        try {
          const res = await api("/wordbanks/active", { method: "POST", body: JSON.stringify({ id }) });
          const base = lastConfirmedBanksRef.current || cachedBanks;
          if (base) {
            lastConfirmedBanksRef.current = { ...base, active: res && res.active || id };
          }
          if (seq === bankSeqRef.current) {
            if (lastConfirmedBanksRef.current) {
              cachedBanks = lastConfirmedBanksRef.current;
              setBankData(lastConfirmedBanksRef.current);
            }
            if (res.summary) store.setStats(res.summary);
            if (typeof onWordBankChange === "function") onWordBankChange();
          }
        } catch (e) {
          if (seq === bankSeqRef.current) {
            const rollback = lastConfirmedBanksRef.current;
            if (rollback) {
              cachedBanks = rollback;
              setBankData(rollback);
            }
            setError(e.message || "切换词库失败");
          }
        }
      });
      bankQueueRef.current = task.catch(() => {
      });
      return task;
    },
    [activeBankId, setError, onWordBankChange]
  );
  const removeBank = (0, import_react46.useCallback)(
    (id) => {
      if (!id) return Promise.resolve();
      const seq = ++bankSeqRef.current;
      const wasActive = id === activeBankId;
      setError("");
      setBankNotice("");
      const task = bankQueueRef.current.then(async () => {
        try {
          const res = await api("/wordbanks/delete", { method: "POST", body: JSON.stringify({ id }) });
          const base = lastConfirmedBanksRef.current || cachedBanks;
          const prevBanks = base && Array.isArray(base.banks) ? base.banks : banks;
          const next = {
            active: res.active,
            banks: Array.isArray(res.banks) ? res.banks : prevBanks.filter((b) => b.id !== id)
          };
          lastConfirmedBanksRef.current = next;
          if (seq === bankSeqRef.current) {
            cachedBanks = next;
            setBankData(next);
            if (res.summary) store.setStats(res.summary);
            if (wasActive && typeof onWordBankChange === "function") onWordBankChange();
          }
        } catch (e) {
          if (seq === bankSeqRef.current) {
            setError(e.message || "删除词库失败");
          }
        }
      });
      bankQueueRef.current = task.catch(() => {
      });
      return task;
    },
    [activeBankId, banks, setError, onWordBankChange]
  );
  const handleBankImported = (0, import_react46.useCallback)(
    async (res) => {
      setBankNotice("已导入「" + res.bank.name + "」" + res.bank.count + " 条");
      try {
        const banksRes = await api("/wordbanks");
        syncBanks(banksRes);
      } catch {
      }
      if (typeof onWordBankChange === "function") onWordBankChange();
    },
    [syncBanks, onWordBankChange]
  );
  return {
    getBankSeq,
    syncBanks,
    banks,
    activeBankId,
    builtinBanks,
    customBanks,
    activeBankObj,
    bankNotice,
    setBankNotice,
    chooseBank,
    removeBank,
    handleBankImported
  };
}

// src/client/features/settings/useSettings.js
var cachedSettings = null;
function mergeOptionMeta(serverList, metaList) {
  const source = Array.isArray(serverList) && serverList.length ? serverList : metaList;
  return source.map((item) => {
    const fb = metaList.find((m) => m.id === item.id);
    return item.detail || !fb ? item : { ...item, detail: fb.detail };
  });
}
function useSettings({ onTopicChange, onPhraseConfigChange, onReportConfigChange, onWordBankChange }) {
  const { sharedSettings, weekly } = useSharedSelector(
    (s) => ({
      sharedSettings: s.settings,
      weekly: s.weekly
    }),
    shallowEqual
  );
  const [data, setData] = (0, import_react47.useState)(() => cachedSettings);
  const [weeklyBusy, setWeeklyBusy] = (0, import_react47.useState)(false);
  const [error, setError] = (0, import_react47.useState)("");
  const [loading, setLoading] = (0, import_react47.useState)(() => !cachedSettings);
  const queueRef = (0, import_react47.useRef)(Promise.resolve());
  const seqRef = (0, import_react47.useRef)(0);
  const mountedRef = (0, import_react47.useRef)(true);
  const lastConfirmedRef = (0, import_react47.useRef)(cachedSettings);
  const customTopicsRef = (0, import_react47.useRef)(
    cachedSettings && cachedSettings.settings && cachedSettings.settings.customTopics || []
  );
  (0, import_react47.useEffect)(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);
  const {
    getBankSeq,
    syncBanks,
    banks,
    activeBankId,
    builtinBanks,
    customBanks,
    activeBankObj,
    bankNotice,
    setBankNotice,
    chooseBank,
    removeBank,
    handleBankImported
  } = useSettingsWordBanks({ setError, onWordBankChange });
  const load = (0, import_react47.useCallback)(async () => {
    if (!cachedSettings) setLoading(true);
    const loadSeq = seqRef.current;
    const loadBankSeq = getBankSeq();
    try {
      const [settingsRes, banksRes, weeklyRes] = await Promise.all([
        api("/settings"),
        api("/wordbanks").catch(() => null),
        api("/weekly/status").catch(() => null)
      ]);
      if (!mountedRef.current) return;
      if (seqRef.current === loadSeq) {
        cachedSettings = settingsRes;
        lastConfirmedRef.current = settingsRes;
        customTopicsRef.current = settingsRes && settingsRes.settings && settingsRes.settings.customTopics || [];
        setData(settingsRes);
        store.setSettings(settingsRes.settings);
      }
      syncBanks(banksRes, loadBankSeq);
      if (weeklyRes && typeof weeklyRes === "object") {
        store.setWeekly(weeklyRes);
      }
      if (seqRef.current === loadSeq) setError("");
    } catch (e) {
      if (mountedRef.current && seqRef.current === loadSeq) {
        setError(e.message || "设置加载失败");
      }
    } finally {
      if (mountedRef.current) setLoading(false);
    }
  }, [getBankSeq, syncBanks]);
  (0, import_react47.useEffect)(() => {
    load();
  }, [load]);
  const save = (0, import_react47.useCallback)(
    (patchOrBuilder, changeScope, optimisticOverride) => {
      const seq = ++seqRef.current;
      setError("");
      const optimisticPatch = optimisticOverride !== void 0 ? optimisticOverride : typeof patchOrBuilder === "function" ? null : patchOrBuilder;
      const scalarPatch = {};
      for (const key of [
        "confetti",
        "sessionLink",
        "bankLink",
        "bankRetries",
        "reportLevel",
        "topicId",
        "fsrsRetention",
        "reasoningEffort",
        "phoneticMode",
        "liveCoach",
        "liveCoachMode",
        "wordFirstLetterHint",
        "wordAutoExpandMorpheme",
        "wordLearningMode",
        "ttsEnabled",
        "ttsAccent",
        "ttsRate",
        "ttsAutoWord",
        "ttsWordContent",
        "ttsOnCorrect"
      ]) {
        if (optimisticPatch && optimisticPatch[key] !== void 0) scalarPatch[key] = optimisticPatch[key];
      }
      const hasOptimisticTopics = Boolean(optimisticPatch && Array.isArray(optimisticPatch.customTopics));
      if (Object.keys(scalarPatch).length || hasOptimisticTopics) {
        const storePatch = { ...scalarPatch };
        if (hasOptimisticTopics) {
          storePatch.customTopics = optimisticPatch.customTopics;
          const keepIds = new Set(optimisticPatch.customTopics.map((item) => item.id).filter(Boolean));
          const curDirections = lastConfirmedRef.current && lastConfirmedRef.current.directions || [];
          const remaining = curDirections.filter((item) => item.builtin !== false || keepIds.has(item.id));
          const curTopicId = scalarPatch.topicId || lastConfirmedRef.current && lastConfirmedRef.current.settings && lastConfirmedRef.current.settings.topicId || "ai";
          if (remaining.length && !remaining.some((item) => item.id === curTopicId)) {
            storePatch.topicId = "ai";
          }
        }
        if (Object.keys(storePatch).length) store.setSettings(storePatch);
        setData((prev) => {
          if (!prev || !prev.settings) return prev;
          const nextSettings = { ...prev.settings, ...scalarPatch };
          let nextDirections = prev.directions;
          if (hasOptimisticTopics) {
            nextSettings.customTopics = optimisticPatch.customTopics;
            const keepIds = new Set(optimisticPatch.customTopics.map((item) => item.id).filter(Boolean));
            if (Array.isArray(prev.directions)) {
              nextDirections = prev.directions.filter((item) => item.builtin !== false || keepIds.has(item.id));
            }
            if (nextDirections && !nextDirections.some((item) => item.id === nextSettings.topicId)) {
              nextSettings.topicId = "ai";
            }
          }
          const next = { ...prev, settings: nextSettings, directions: nextDirections };
          cachedSettings = next;
          return next;
        });
      }
      const task = queueRef.current.then(async () => {
        try {
          const baseSettings = lastConfirmedRef.current && lastConfirmedRef.current.settings || null;
          const patch = typeof patchOrBuilder === "function" ? patchOrBuilder(baseSettings) : patchOrBuilder;
          const result = await api("/settings", {
            method: "POST",
            body: JSON.stringify(patch)
          });
          lastConfirmedRef.current = result;
          customTopicsRef.current = result && result.settings && result.settings.customTopics || [];
          if (seq === seqRef.current) {
            cachedSettings = result;
            setData(result);
            store.setSettings(result.settings);
          }
          if (patch?.wordLearningMode && baseSettings?.wordLearningMode !== patch.wordLearningMode) store.notifyWordBankChanged();
          if (changeScope === true || changeScope === "topic") {
            if (typeof onTopicChange === "function") onTopicChange();
          } else if (changeScope === "phrase") {
            if (typeof onPhraseConfigChange === "function") onPhraseConfigChange();
          } else if (changeScope === "report") {
            if (typeof onReportConfigChange === "function") onReportConfigChange();
          }
          return true;
        } catch (e) {
          if (lastConfirmedRef.current && lastConfirmedRef.current.settings) {
            customTopicsRef.current = lastConfirmedRef.current.settings.customTopics || [];
          }
          if (seq === seqRef.current && lastConfirmedRef.current) {
            cachedSettings = lastConfirmedRef.current;
            setData(lastConfirmedRef.current);
            store.setSettings(lastConfirmedRef.current.settings);
          }
          setError(e.message || "设置保存失败");
          return false;
        }
      });
      queueRef.current = task.catch(() => false);
      return task;
    },
    [onTopicChange, onPhraseConfigChange, onReportConfigChange]
  );
  const settings = data ? { ...data.settings, ttsEnabled: sharedSettings.ttsEnabled } : sharedSettings;
  const directions = data ? data.directions : [];
  const levels = mergeOptionMeta(data && data.levels, REPORT_LEVELS);
  const retentions = mergeOptionMeta(data && data.retentions, FSRS_RETENTIONS);
  const reasoningEfforts = mergeOptionMeta(data && data.reasoningEfforts, REASONING_EFFORTS);
  const phoneticModes = mergeOptionMeta(data && data.phoneticModes, PHONETIC_MODES);
  const liveCoachModes = mergeOptionMeta(data && data.liveCoachModes, LIVE_COACH_MODES);
  const ttsAccents = mergeOptionMeta(data && data.ttsAccents, TTS_ACCENTS);
  const ttsRates = mergeOptionMeta(data && data.ttsRates, TTS_RATES);
  const ttsAutoModes = mergeOptionMeta(data && data.ttsAutoModes, TTS_AUTO_MODES);
  const customTopics = settings.customTopics || [];
  const activeId = settings.topicId;
  const activeLevel = settings.reportLevel || "B1";
  const activeRetention = Number.isFinite(Number(settings.fsrsRetention)) ? Number(settings.fsrsRetention) : 0.9;
  const activeReasoningEffort = settings.reasoningEffort || "off";
  const activePhoneticMode = sharedSettings && sharedSettings.phoneticMode || settings.phoneticMode || "ipa";
  const activeLiveCoachMode = sharedSettings && sharedSettings.liveCoachMode || settings.liveCoachMode || "both";
  const activeTtsAccent = sharedSettings && sharedSettings.ttsAccent || settings.ttsAccent || "us";
  const activeTtsRate = sharedSettings && sharedSettings.ttsRate || settings.ttsRate || "normal";
  const activeTtsAutoWord = sharedSettings && sharedSettings.ttsAutoWord || settings.ttsAutoWord || "after";
  const chooseDirection = (id) => {
    if (id === activeId) return;
    save({ topicId: id }, true);
  };
  const chooseReportLevel = (id) => {
    if (id === activeLevel) return;
    save({ reportLevel: id }, "report");
  };
  const chooseRetention = (value) => {
    if (value === activeRetention) return;
    save({ fsrsRetention: value }, false);
  };
  const chooseReasoningEffort = (value) => {
    if (!value || value === activeReasoningEffort) return;
    save({ reasoningEffort: value }, false);
  };
  const choosePhoneticMode = (value) => {
    if (!value || value === activePhoneticMode) return;
    save({ phoneticMode: value }, false);
  };
  const chooseLiveCoachMode = (value) => {
    if (!value || value === activeLiveCoachMode) return;
    save({ liveCoachMode: value }, false);
  };
  const chooseTtsAccent = (value) => {
    if (!value || value === activeTtsAccent) return;
    save({ ttsAccent: value }, false);
  };
  const chooseTtsRate = (value) => {
    if (!value || value === activeTtsRate) return;
    save({ ttsRate: value }, false);
  };
  const chooseTtsAutoWord = (value) => {
    if (!value || value === activeTtsAutoWord) return;
    save({ ttsAutoWord: value }, false);
  };
  const toggleWeeklyReport = async () => {
    if (weeklyBusy) return;
    const nextEnabled = !Boolean(weekly && weekly.enabled);
    setWeeklyBusy(true);
    setError("");
    try {
      const status = await api(nextEnabled ? "/weekly/subscribe" : "/weekly/unsubscribe", {
        method: "POST",
        body: JSON.stringify({})
      });
      store.setWeekly(status);
      setData((prev) => {
        if (!prev || !prev.settings) return prev;
        const next = { ...prev, settings: { ...prev.settings, weeklyReport: Boolean(status.enabled) } };
        cachedSettings = next;
        lastConfirmedRef.current = next;
        return next;
      });
    } catch (e) {
      setError(e && e.message || "更新周报订阅失败");
    } finally {
      setWeeklyBusy(false);
    }
  };
  const addCustom = (rawLabel) => {
    const label = String(rawLabel || "").trim();
    if (!label) return Promise.resolve(false);
    return save(
      (latest) => {
        const base = latest && Array.isArray(latest.customTopics) ? latest.customTopics : customTopicsRef.current;
        return { customTopics: base.concat({ label }) };
      },
      false,
      null
    );
  };
  const removeCustom = (id) => {
    const nextTopics = customTopicsRef.current.filter((item) => item.id !== id);
    customTopicsRef.current = nextTopics;
    save(
      (latest) => {
        const base = latest && Array.isArray(latest.customTopics) ? latest.customTopics : customTopicsRef.current;
        return { customTopics: base.filter((item) => item.id !== id) };
      },
      id === activeId,
      { customTopics: nextTopics }
    );
  };
  const setRetries = (value) => {
    const next = Math.max(0, Math.min(5, Number(value) || 0));
    if (next === settings.bankRetries) return;
    save({ bankRetries: next }, false);
  };
  return {
    data,
    loading,
    error,
    setError,
    settings,
    directions,
    levels,
    retentions,
    reasoningEfforts,
    phoneticModes,
    liveCoachModes,
    ttsAccents,
    ttsRates,
    ttsAutoModes,
    customTopics,
    activeId,
    activeLevel,
    activeRetention,
    activeReasoningEffort,
    activePhoneticMode,
    activeLiveCoachMode,
    activeTtsAccent,
    activeTtsRate,
    activeTtsAutoWord,
    banks,
    activeBankId,
    builtinBanks,
    customBanks,
    activeBankObj,
    bankNotice,
    setBankNotice,
    weekly,
    weeklyBusy,
    toggleWeeklyReport,
    save,
    chooseDirection,
    chooseReportLevel,
    chooseRetention,
    chooseReasoningEffort,
    choosePhoneticMode,
    chooseLiveCoachMode,
    chooseTtsAccent,
    chooseTtsRate,
    chooseTtsAutoWord,
    addCustom,
    removeCustom,
    setRetries,
    chooseBank,
    removeBank,
    handleBankImported
  };
}

// src/client/features/settings/SettingsPracticeSection.jsx
var import_react51 = __toESM(require("react"), 1);

// src/client/components/SegmentedChoice.jsx
var import_react48 = __toESM(require("react"), 1);
function SegmentedChoice({
  className = "eg-effort-list",
  items,
  value,
  disabled = false,
  tabIndex,
  onSelect,
  onHoverChange,
  detailClassName = "eg-effort-detail",
  showDetail = true,
  children
}) {
  const [hovered, setHovered] = (0, import_react48.useState)(null);
  const list = Array.isArray(items) ? items : [];
  const activeObj = list.find((item) => item.id === value) || list[0] || null;
  const shownObj = (hovered ? list.find((item) => item.id === hovered) : null) || activeObj;
  const setHover = (id) => {
    setHovered(id);
    if (onHoverChange) onHoverChange(id);
  };
  return /* @__PURE__ */ import_react48.default.createElement(import_react48.default.Fragment, null, /* @__PURE__ */ import_react48.default.createElement("div", { className, onMouseLeave: () => setHover(null) }, list.map((item) => {
    const isActive = item.id === value;
    return /* @__PURE__ */ import_react48.default.createElement(
      "button",
      {
        type: "button",
        key: item.id,
        className: "eg-effort-btn" + (isActive ? " active" : ""),
        "aria-pressed": isActive ? "true" : "false",
        tabIndex,
        disabled,
        title: item.label + (item.desc ? " · " + item.desc : ""),
        onMouseEnter: () => setHover(item.id),
        onFocus: () => setHover(item.id),
        onBlur: () => {
          setHovered((prev) => prev === item.id ? null : prev);
          if (onHoverChange) onHoverChange(null);
        },
        onClick: () => onSelect && onSelect(item.id)
      },
      /* @__PURE__ */ import_react48.default.createElement("span", { className: "eg-effort-label" }, item.label),
      item.desc ? /* @__PURE__ */ import_react48.default.createElement("span", { className: "eg-effort-desc" }, item.desc) : null
    );
  })), typeof children === "function" ? children(shownObj, activeObj) : children, showDetail && shownObj && shownObj.detail ? /* @__PURE__ */ import_react48.default.createElement("div", { className: detailClassName }, shownObj.detail) : null);
}

// src/client/components/SwitchRow.jsx
var import_react49 = __toESM(require("react"), 1);
function SwitchRow({
  title,
  desc,
  note,
  checked,
  ariaLabel,
  disabled = false,
  onToggle,
  children
}) {
  return /* @__PURE__ */ import_react49.default.createElement("div", { className: "eg-setting-row" }, /* @__PURE__ */ import_react49.default.createElement("div", { className: "eg-setting-head" }, /* @__PURE__ */ import_react49.default.createElement("div", { className: "eg-setting-info" }, /* @__PURE__ */ import_react49.default.createElement("div", { className: "eg-setting-title" }, title), desc ? /* @__PURE__ */ import_react49.default.createElement("div", { className: "eg-setting-desc" }, desc) : null, note ? /* @__PURE__ */ import_react49.default.createElement("div", { className: "eg-setting-note" }, note) : null), /* @__PURE__ */ import_react49.default.createElement(
    "button",
    {
      type: "button",
      className: "eg-switch",
      role: "switch",
      "aria-checked": checked ? "true" : "false",
      "aria-label": ariaLabel || title,
      disabled,
      onClick: onToggle
    }
  )), children);
}

// src/client/features/settings/SettingsLearningModel.jsx
var import_react50 = __toESM(require("react"), 1);
var MODES2 = [
  { id: "system", label: "跟随系统" },
  { id: "custom", label: "独立模型" }
];
function useCatalog(path, key, revision) {
  const [result, setResult] = (0, import_react50.useState)(null);
  (0, import_react50.useEffect)(() => {
    if (!path) return;
    const controller = new AbortController();
    const { signal } = controller;
    api(path, { signal }).then(
      (data) => {
        if (!signal.aborted) setResult({ path, revision, items: data[key] || [] });
      },
      (error) => {
        if (!signal.aborted) setResult({ path, revision, items: [], error: error.message });
      }
    );
    return () => controller.abort();
  }, [path, key, revision]);
  if (path && result?.path === path && result.revision === revision) return result;
  return { items: [], loading: Boolean(path) };
}
function ModelSelect({ label, value, list, disabled, placeholder, onChange }) {
  const selected = list.items.find((item) => item.id === value);
  return /* @__PURE__ */ import_react50.default.createElement("label", { className: "eg-model-field" }, /* @__PURE__ */ import_react50.default.createElement("span", { className: "eg-sub-title" }, label), /* @__PURE__ */ import_react50.default.createElement(
    "select",
    {
      "aria-label": label,
      value,
      title: selected?.name || value || placeholder,
      disabled: disabled || !list.items.length,
      onChange: (event) => onChange(event.target.value)
    },
    /* @__PURE__ */ import_react50.default.createElement("option", { value: "", disabled: true }, list.loading ? "加载中…" : placeholder),
    value && !selected ? /* @__PURE__ */ import_react50.default.createElement("option", { value, disabled: true }, value) : null,
    list.items.map(({ id, name }) => /* @__PURE__ */ import_react50.default.createElement("option", { key: id, value: id }, name))
  ));
}
function SettingsLearningModel({ value, onSave }) {
  const [draft, setDraft] = (0, import_react50.useState)(null);
  const [saving, setSaving] = (0, import_react50.useState)(false);
  const [failed, setFailed] = (0, import_react50.useState)(false);
  const [revision, setRevision] = (0, import_react50.useState)(0);
  const custom = Boolean(value || draft);
  const provider = draft?.provider ?? value?.provider ?? "";
  const model = draft?.model ?? (provider === value?.provider ? value.model : "");
  const providers = useCatalog(custom ? "/models" : "", "providers", revision);
  const known = providers.items.some((item) => item.id === provider);
  const models = useCatalog(known ? "/models?provider=" + encodeURIComponent(provider) : "", "models", revision);
  async function apply2(next) {
    setFailed(false);
    setSaving(true);
    setDraft(next);
    const ok = await onSave({ learningModel: next }, false);
    setFailed(!ok);
    setDraft(null);
    setSaving(false);
  }
  function changeMode(mode) {
    setFailed(false);
    if (mode === "system") {
      if (value) return apply2(null);
      setDraft(null);
    } else if (!custom) {
      setRevision((n) => n + 1);
      setDraft({ provider: "" });
    }
  }
  let issue = providers.error || models.error;
  if (custom && !issue && !providers.loading && !models.loading) {
    if (!providers.items.length) issue = "暂无可用供应商";
    else if (provider && !known) issue = "原供应商不可用，请重新选择";
    else if (provider && !models.items.length) issue = "该供应商暂无文本模型";
    else if (model && !models.items.some((item) => item.id === model)) issue = "原模型不可用，请重新选择";
  }
  return /* @__PURE__ */ import_react50.default.createElement("div", { className: "eg-setting-row eg-learning-model", role: "group", "aria-label": "学习模型" }, /* @__PURE__ */ import_react50.default.createElement("div", { className: "eg-setting-title" }, "学习模型"), /* @__PURE__ */ import_react50.default.createElement(
    SegmentedChoice,
    {
      className: "eg-model-modes",
      items: MODES2,
      value: custom ? "custom" : "system",
      disabled: saving,
      showDetail: false,
      onSelect: changeMode
    }
  ), custom ? /* @__PURE__ */ import_react50.default.createElement("div", { className: "eg-model-fields" }, /* @__PURE__ */ import_react50.default.createElement(
    ModelSelect,
    {
      label: "供应商",
      value: provider,
      list: providers,
      disabled: saving,
      placeholder: "选择供应商",
      onChange: (id) => {
        setFailed(false);
        setDraft({ provider: id });
      }
    }
  ), /* @__PURE__ */ import_react50.default.createElement(
    ModelSelect,
    {
      label: "模型",
      value: model,
      list: models,
      disabled: saving,
      placeholder: "选择模型",
      onChange: (id) => apply2({ provider, model: id })
    }
  )) : null, /* @__PURE__ */ import_react50.default.createElement("div", { role: "status", className: "eg-model-status" }, saving ? "保存中…" : failed ? "保存失败，已恢复原设置" : issue ? /* @__PURE__ */ import_react50.default.createElement(import_react50.default.Fragment, null, issue, /* @__PURE__ */ import_react50.default.createElement("button", { type: "button", onClick: () => setRevision((n) => n + 1) }, "刷新")) : custom && !model ? value ? "当前仍用 " + value.model : "选定模型前仍跟随系统" : null));
}

// src/client/features/settings/SettingsPracticeSection.jsx
function SettingsPracticeSection({
  settings,
  reasoningEfforts,
  activeReasoningEffort,
  phoneticModes,
  activePhoneticMode,
  liveCoachModes,
  activeLiveCoachMode,
  ttsAccents,
  activeTtsAccent,
  ttsRates,
  activeTtsRate,
  ttsAutoModes,
  activeTtsAutoWord,
  weekly,
  weeklyBusy,
  onToggleWeekly,
  onOpenWeekly,
  onSave,
  onSetRetries,
  onChooseReasoningEffort,
  onChoosePhoneticMode,
  onChooseLiveCoachMode,
  onChooseTtsAccent,
  onChooseTtsRate,
  onChooseTtsAutoWord
}) {
  const effortOptions = Array.isArray(reasoningEfforts) ? reasoningEfforts : [];
  const selectableEfforts = effortOptions.filter((item) => item.id !== "off");
  const currentEffort = activeReasoningEffort || "off";
  const thinkingOn = currentEffort !== "off";
  const lastEnabledRef = (0, import_react51.useRef)("low");
  const phoneticOptions = Array.isArray(phoneticModes) ? phoneticModes : [];
  const currentPhoneticMode = activePhoneticMode || "ipa";
  const coachOptions = Array.isArray(liveCoachModes) ? liveCoachModes : [];
  const liveCoachOn = Boolean(settings && settings.liveCoach);
  const currentCoachMode = activeLiveCoachMode || "both";
  const activeCoachObj = coachOptions.find((item) => item.id === currentCoachMode) || coachOptions[0] || null;
  const ttsOn = !(settings && settings.ttsEnabled === false);
  const accentOptions = Array.isArray(ttsAccents) ? ttsAccents : [];
  const rateOptions = Array.isArray(ttsRates) ? ttsRates : [];
  const autoOptions = Array.isArray(ttsAutoModes) ? ttsAutoModes : [];
  const currentTtsAccent = activeTtsAccent || "us";
  const currentTtsRate = activeTtsRate || "normal";
  const currentTtsAutoWord = activeTtsAutoWord || "after";
  const wordContent = settings.ttsWordContent || "word";
  const onCorrect = settings.ttsOnCorrect !== false;
  const weeklyOn = Boolean(weekly ? weekly.enabled : settings && settings.weeklyReport);
  const weeklySchedLabel = formatScheduleLabel(weekly);
  const weeklyDshStatus = formatDshStatusLabel(weekly && weekly.dshStatus);
  (0, import_react51.useEffect)(() => {
    if (currentEffort && currentEffort !== "off") {
      lastEnabledRef.current = currentEffort;
    }
  }, [currentEffort]);
  const activeEffortObj = selectableEfforts.find((item) => item.id === currentEffort) || selectableEfforts[0] || null;
  return /* @__PURE__ */ import_react51.default.createElement("div", { className: "eg-setting-section" }, /* @__PURE__ */ import_react51.default.createElement("div", { className: "eg-section-head" }, /* @__PURE__ */ import_react51.default.createElement("div", { className: "eg-section-label" }, "练习偏好")), /* @__PURE__ */ import_react51.default.createElement("div", { className: "eg-setting-card" }, /* @__PURE__ */ import_react51.default.createElement(
    SwitchRow,
    {
      title: "庆祝效果",
      desc: "答对时从四周喷射彩带。",
      ariaLabel: "彩带庆祝",
      checked: Boolean(settings.confetti),
      onToggle: () => onSave({ confetti: !settings.confetti }, false)
    }
  ), /* @__PURE__ */ import_react51.default.createElement("div", { className: "eg-setting-row" }, /* @__PURE__ */ import_react51.default.createElement("div", { className: "eg-setting-title" }, "单词学习方式"), /* @__PURE__ */ import_react51.default.createElement(
    SegmentedChoice,
    {
      className: "eg-phonetic-mode-list",
      items: WORD_LEARNING_MODES,
      value: settings.wordLearningMode || "progressive",
      onSelect: (value) => value !== settings.wordLearningMode && onSave({ wordLearningMode: value }, false)
    }
  )), /* @__PURE__ */ import_react51.default.createElement(
    SwitchRow,
    {
      title: "单词首字母提醒",
      desc: "默认关闭。开启后，单词训练的第一个字母格会以浅色提示该词的首字母（仍需完整拼写）。",
      checked: Boolean(settings.wordFirstLetterHint),
      onToggle: () => onSave({ wordFirstLetterHint: !settings.wordFirstLetterHint }, false)
    }
  ), /* @__PURE__ */ import_react51.default.createElement(
    SwitchRow,
    {
      title: "自动展开构词拆解",
      desc: "提前准备下一词，缺少拆解时调用学习模型。",
      checked: settings.wordAutoExpandMorpheme === true,
      onToggle: () => onSave({ wordAutoExpandMorpheme: !settings.wordAutoExpandMorpheme }, false)
    }
  ), /* @__PURE__ */ import_react51.default.createElement("div", { className: "eg-setting-row" }, /* @__PURE__ */ import_react51.default.createElement("div", { className: "eg-setting-info" }, /* @__PURE__ */ import_react51.default.createElement("div", { className: "eg-setting-title" }, "发音标注"), /* @__PURE__ */ import_react51.default.createElement("div", { className: "eg-setting-desc" }, "控制单词拼写反馈中的读音展示方式（静音工作场景推荐开启通俗拼读）。")), /* @__PURE__ */ import_react51.default.createElement(
    SegmentedChoice,
    {
      className: "eg-phonetic-mode-list",
      items: phoneticOptions,
      value: currentPhoneticMode,
      onSelect: onChoosePhoneticMode,
      detailClassName: "eg-effort-detail eg-phonetic-detail"
    },
    (shown) => {
      const previewMode = shown && shown.id || currentPhoneticMode;
      return /* @__PURE__ */ import_react51.default.createElement("div", { className: "eg-phonetic-preview", "aria-label": "发音标注示例" }, /* @__PURE__ */ import_react51.default.createElement("span", { className: "eg-phonetic-preview-word" }, "accommodate"), previewMode === "ipa" || previewMode === "both" ? /* @__PURE__ */ import_react51.default.createElement("span", { className: "eg-phonetic-preview-ipa" }, "/əˈkɑməˌdeɪt/") : null, previewMode === "respelling" || previewMode === "both" ? /* @__PURE__ */ import_react51.default.createElement("span", { className: "eg-phonetic-preview-respell" }, "e-", /* @__PURE__ */ import_react51.default.createElement("strong", null, "KA"), "-me-deit") : null, /* @__PURE__ */ import_react51.default.createElement(
        SpeakButton,
        {
          speakKey: "preview-accommodate-" + currentTtsAccent + "-" + currentTtsRate,
          text: "accommodate",
          accent: currentTtsAccent,
          rate: currentTtsRate,
          variant: "mini",
          title: "试听当前口音与语速"
        }
      ));
    }
  )), /* @__PURE__ */ import_react51.default.createElement(
    SwitchRow,
    {
      title: "语音朗读",
      desc: "自动朗读会提前准备下一词的音频。未缓存的词句由微软在线合成，失败时尝试系统声音。",
      ariaLabel: "语音朗读",
      checked: ttsOn,
      onToggle: () => {
        if (ttsOn) stopTts();
        onSave({ ttsEnabled: !ttsOn }, false);
      }
    },
    /* @__PURE__ */ import_react51.default.createElement("div", { className: "eg-collapse" + (ttsOn ? " open" : ""), "aria-hidden": ttsOn ? "false" : "true" }, /* @__PURE__ */ import_react51.default.createElement("div", { className: "eg-collapse-inner" }, /* @__PURE__ */ import_react51.default.createElement("div", { className: "eg-setting-sub is-stack" }, /* @__PURE__ */ import_react51.default.createElement("div", { className: "eg-tts-sub-block" }, /* @__PURE__ */ import_react51.default.createElement("div", { className: "eg-effort-head" }, /* @__PURE__ */ import_react51.default.createElement("div", { className: "eg-sub-title" }, "默认口音"), /* @__PURE__ */ import_react51.default.createElement("div", { className: "eg-fb-head-actions" }, /* @__PURE__ */ import_react51.default.createElement(
      SpeakButton,
      {
        speakKey: "sample-" + currentTtsAccent + "-" + currentTtsRate,
        text: "Let's walk through this together.",
        accent: currentTtsAccent,
        rate: currentTtsRate,
        variant: "pill",
        label: "试听",
        playingLabel: "停止",
        tabIndex: ttsOn ? void 0 : -1,
        title: "按当前口音与语速试听示范句"
      }
    ))), /* @__PURE__ */ import_react51.default.createElement(
      SegmentedChoice,
      {
        className: "eg-phonetic-mode-list",
        items: accentOptions,
        value: currentTtsAccent,
        tabIndex: ttsOn ? void 0 : -1,
        showDetail: false,
        onSelect: onChooseTtsAccent
      }
    )), /* @__PURE__ */ import_react51.default.createElement("div", { className: "eg-tts-sub-block" }, /* @__PURE__ */ import_react51.default.createElement("div", { className: "eg-effort-head" }, /* @__PURE__ */ import_react51.default.createElement("div", { className: "eg-sub-title" }, "朗读语速")), /* @__PURE__ */ import_react51.default.createElement(
      SegmentedChoice,
      {
        className: "eg-phonetic-mode-list",
        items: rateOptions,
        value: currentTtsRate,
        tabIndex: ttsOn ? void 0 : -1,
        showDetail: false,
        onSelect: onChooseTtsRate
      }
    )), /* @__PURE__ */ import_react51.default.createElement("div", { className: "eg-tts-sub-block" }, /* @__PURE__ */ import_react51.default.createElement("div", { className: "eg-sub-title" }, "单词跟读"), /* @__PURE__ */ import_react51.default.createElement(
      SegmentedChoice,
      {
        className: "eg-phonetic-mode-list",
        items: autoOptions,
        value: currentTtsAutoWord,
        tabIndex: ttsOn ? void 0 : -1,
        showDetail: false,
        onSelect: onChooseTtsAutoWord
      }
    ), /* @__PURE__ */ import_react51.default.createElement(
      SegmentedChoice,
      {
        className: "eg-phonetic-mode-list eg-word-content",
        items: TTS_WORD_CONTENT,
        value: wordContent,
        tabIndex: ttsOn ? void 0 : -1,
        onSelect: (value) => value !== wordContent && onSave({ ttsWordContent: value }, false)
      }
    )), /* @__PURE__ */ import_react51.default.createElement("div", { className: "eg-tts-sub-block" }, /* @__PURE__ */ import_react51.default.createElement("div", { className: "eg-setting-head" }, /* @__PURE__ */ import_react51.default.createElement("div", { className: "eg-sub-title" }, "答对时朗读例句"), /* @__PURE__ */ import_react51.default.createElement(
      "button",
      {
        type: "button",
        className: "eg-switch",
        role: "switch",
        "aria-label": "答对时朗读例句",
        "aria-checked": onCorrect,
        tabIndex: ttsOn ? void 0 : -1,
        onClick: () => onSave({ ttsOnCorrect: !onCorrect }, false)
      }
    )), currentTtsAutoWord === "after" && (onCorrect || wordContent === "sentence") ? /* @__PURE__ */ import_react51.default.createElement("div", { className: "eg-setting-desc" }, wordContent === "word" ? "先读例句，再读单词。" : onCorrect ? "与答后跟读合并，例句只读一次。" : "答后跟读仍会读整句。") : null))))
  ), /* @__PURE__ */ import_react51.default.createElement(SettingsLearningModel, { value: settings.learningModel, onSave }), /* @__PURE__ */ import_react51.default.createElement(
    SwitchRow,
    {
      title: "深度思考",
      desc: "关闭可加快出题与讲解。不支持关闭的模型会尝试最低思考强度。",
      checked: thinkingOn,
      onToggle: () => onChooseReasoningEffort(thinkingOn ? "off" : lastEnabledRef.current || "low")
    },
    /* @__PURE__ */ import_react51.default.createElement("div", { className: "eg-collapse" + (thinkingOn ? " open" : ""), "aria-hidden": thinkingOn ? "false" : "true" }, /* @__PURE__ */ import_react51.default.createElement("div", { className: "eg-collapse-inner" }, /* @__PURE__ */ import_react51.default.createElement("div", { className: "eg-setting-sub is-stack" }, /* @__PURE__ */ import_react51.default.createElement("div", { className: "eg-effort-head" }, /* @__PURE__ */ import_react51.default.createElement("div", { className: "eg-sub-title" }, "思考强度"), activeEffortObj ? /* @__PURE__ */ import_react51.default.createElement("span", { className: "eg-effort-badge" }, activeEffortObj.label + (activeEffortObj.desc ? " · " + activeEffortObj.desc : "")) : null), /* @__PURE__ */ import_react51.default.createElement(
      SegmentedChoice,
      {
        className: "eg-effort-list",
        items: selectableEfforts,
        value: currentEffort,
        tabIndex: thinkingOn ? void 0 : -1,
        onSelect: onChooseReasoningEffort
      }
    ))))
  ), /* @__PURE__ */ import_react51.default.createElement(
    SwitchRow,
    {
      title: "口语实战伴随",
      desc: "默认关闭。开启后在后台静默监听你新发出的工作指令（不追溯历史、不纳入复习队列）：发中文示范地道口语英文，发英文实时评分与中文回译。",
      checked: liveCoachOn,
      onToggle: () => onSave({ liveCoach: !liveCoachOn }, false)
    },
    /* @__PURE__ */ import_react51.default.createElement("div", { className: "eg-collapse" + (liveCoachOn ? " open" : ""), "aria-hidden": liveCoachOn ? "false" : "true" }, /* @__PURE__ */ import_react51.default.createElement("div", { className: "eg-collapse-inner" }, /* @__PURE__ */ import_react51.default.createElement("div", { className: "eg-setting-sub is-stack" }, /* @__PURE__ */ import_react51.default.createElement("div", { className: "eg-effort-head" }, /* @__PURE__ */ import_react51.default.createElement("div", { className: "eg-sub-title" }, "监听方向"), activeCoachObj ? /* @__PURE__ */ import_react51.default.createElement("span", { className: "eg-effort-badge" }, activeCoachObj.label + (activeCoachObj.desc ? " · " + activeCoachObj.desc : "")) : null), /* @__PURE__ */ import_react51.default.createElement(
      SegmentedChoice,
      {
        className: "eg-phonetic-mode-list",
        items: coachOptions,
        value: currentCoachMode,
        tabIndex: liveCoachOn ? void 0 : -1,
        onSelect: onChooseLiveCoachMode
      }
    ))))
  ), /* @__PURE__ */ import_react51.default.createElement(
    SwitchRow,
    {
      title: "学习周报订阅",
      desc: "默认关闭。开启后将在 DSH 内置定时任务中创建每 7 天一次的周期任务，以开启时刻为基准汇总单词训练、短语训练与口语伴随并推送周报。",
      checked: weeklyOn,
      disabled: weeklyBusy,
      onToggle: () => onToggleWeekly && onToggleWeekly()
    },
    /* @__PURE__ */ import_react51.default.createElement("div", { className: "eg-collapse" + (weeklyOn ? " open" : ""), "aria-hidden": weeklyOn ? "false" : "true" }, /* @__PURE__ */ import_react51.default.createElement("div", { className: "eg-collapse-inner" }, /* @__PURE__ */ import_react51.default.createElement("div", { className: "eg-setting-sub" }, /* @__PURE__ */ import_react51.default.createElement("div", { className: "eg-setting-info" }, /* @__PURE__ */ import_react51.default.createElement("div", { className: "eg-sub-title" }, weeklyDshStatus + " · " + weeklySchedLabel), /* @__PURE__ */ import_react51.default.createElement("div", { className: "eg-setting-desc" }, "可在 DSH「定时任务」页面统一查看、暂停或修改推送时间；周报正文与历史归档同步保存在「看板 → 学习周报」。")), typeof onOpenWeekly === "function" ? /* @__PURE__ */ import_react51.default.createElement(
      "button",
      {
        type: "button",
        className: "eg-btn",
        tabIndex: weeklyOn ? void 0 : -1,
        onClick: onOpenWeekly
      },
      "查看周报"
    ) : null)))
  ), /* @__PURE__ */ import_react51.default.createElement(
    SwitchRow,
    {
      title: "会话关联",
      desc: "开启后，短语训练会读取当前会话并截取部分对话内容作为翻译素材（自动过滤代码与过长文本），不再关注词库关联和内容方向；当前会话暂无可用内容时自动回退。",
      checked: Boolean(settings.sessionLink),
      onToggle: () => onSave({ sessionLink: !settings.sessionLink }, "phrase")
    }
  ), /* @__PURE__ */ import_react51.default.createElement(
    SwitchRow,
    {
      title: "词库关联",
      desc: "开启后，短语出题和今日文章会从当前词库挑词（优先关联待复习单词），自然融入句子和文章（不硬塞）。",
      note: settings.sessionLink ? "已开启会话关联：短语训练优先按当前会话出题，词库关联仅用于今日文章或无可用会话时兜底。" : null,
      checked: Boolean(settings.bankLink),
      onToggle: () => onSave({ bankLink: !settings.bankLink }, true)
    },
    /* @__PURE__ */ import_react51.default.createElement(
      "div",
      {
        className: "eg-collapse" + (settings.bankLink ? " open" : ""),
        "aria-hidden": settings.bankLink ? "false" : "true"
      },
      /* @__PURE__ */ import_react51.default.createElement("div", { className: "eg-collapse-inner" }, /* @__PURE__ */ import_react51.default.createElement("div", { className: "eg-setting-sub" }, /* @__PURE__ */ import_react51.default.createElement("div", { className: "eg-setting-info" }, /* @__PURE__ */ import_react51.default.createElement("div", { className: "eg-sub-title" }, "重试次数"), /* @__PURE__ */ import_react51.default.createElement("div", { className: "eg-setting-desc" }, "生成的句子或文章没用到词库词时，再试几次（0–5）。")), /* @__PURE__ */ import_react51.default.createElement("div", { className: "eg-stepper" }, /* @__PURE__ */ import_react51.default.createElement(
        "button",
        {
          type: "button",
          className: "eg-stepbtn",
          "aria-label": "减少重试次数",
          tabIndex: settings.bankLink ? void 0 : -1,
          disabled: !settings.bankLink || settings.bankRetries <= 0,
          onClick: () => onSetRetries(settings.bankRetries - 1)
        },
        "−"
      ), /* @__PURE__ */ import_react51.default.createElement("span", { className: "eg-stepper-value" }, String(settings.bankRetries)), /* @__PURE__ */ import_react51.default.createElement(
        "button",
        {
          type: "button",
          className: "eg-stepbtn",
          "aria-label": "增加重试次数",
          tabIndex: settings.bankLink ? void 0 : -1,
          disabled: !settings.bankLink || settings.bankRetries >= 5,
          onClick: () => onSetRetries(settings.bankRetries + 1)
        },
        "+"
      ))))
    )
  )));
}

// src/client/features/settings/SettingsWordBankSection.jsx
var import_react52 = __toESM(require("react"), 1);
function SettingsWordBankSection({
  activeBankId,
  activeBankObj,
  builtinBanks,
  customBanks,
  bankNotice,
  onChooseBank,
  onRemoveBank,
  onStartImport
}) {
  return /* @__PURE__ */ import_react52.default.createElement("div", { className: "eg-setting-section" }, /* @__PURE__ */ import_react52.default.createElement("div", { className: "eg-section-head" }, /* @__PURE__ */ import_react52.default.createElement("div", { className: "eg-section-label" }, "单词词库"), activeBankObj ? /* @__PURE__ */ import_react52.default.createElement("div", { className: "eg-active-badge", title: "当前词库：" + activeBankObj.name }, /* @__PURE__ */ import_react52.default.createElement("span", null, shortBankName(activeBankObj.name) + " · " + activeBankObj.count + " 词")) : null), /* @__PURE__ */ import_react52.default.createElement("div", { className: "eg-setting-card" }, /* @__PURE__ */ import_react52.default.createElement("div", { className: "eg-setting-row" }, /* @__PURE__ */ import_react52.default.createElement("div", { className: "eg-setting-desc eg-lead" }, "选择单词训练与词库关联使用的词库；记忆进度跨词库通用。"), builtinBanks.length ? /* @__PURE__ */ import_react52.default.createElement("div", { className: "eg-bank-list" }, builtinBanks.map((b) => /* @__PURE__ */ import_react52.default.createElement(
    "button",
    {
      type: "button",
      key: b.id,
      className: "eg-bank-item" + (b.id === activeBankId ? " active" : ""),
      "aria-pressed": b.id === activeBankId ? "true" : "false",
      title: b.name + "（" + b.count + " 词）",
      onClick: () => onChooseBank(b.id)
    },
    /* @__PURE__ */ import_react52.default.createElement("span", { className: "eg-bank-name" }, shortBankName(b.name)),
    /* @__PURE__ */ import_react52.default.createElement("span", { className: "eg-bank-cnt" }, b.count + " 词")
  ))) : null), /* @__PURE__ */ import_react52.default.createElement("div", { className: "eg-setting-row" }, /* @__PURE__ */ import_react52.default.createElement("div", { className: "eg-custom-head" }, /* @__PURE__ */ import_react52.default.createElement("div", { className: "eg-sub-title" }, "自定义词库"), /* @__PURE__ */ import_react52.default.createElement("button", { type: "button", className: "eg-bankbtn", onClick: onStartImport }, "+ 导入词库")), /* @__PURE__ */ import_react52.default.createElement("div", { className: "eg-setting-desc" }, "支持导入 CSV / TSV / TXT / JSON 词表，导入后自动切换，不影响内置词库。"), bankNotice ? /* @__PURE__ */ import_react52.default.createElement("div", { className: "eg-notice eg-bank-notice" }, bankNotice) : null, customBanks.length ? /* @__PURE__ */ import_react52.default.createElement("div", { className: "eg-custom-chips" }, customBanks.map((b) => /* @__PURE__ */ import_react52.default.createElement("div", { className: "eg-custom-chip" + (b.id === activeBankId ? " active" : ""), key: b.id }, /* @__PURE__ */ import_react52.default.createElement(
    "button",
    {
      type: "button",
      className: "eg-custom-select",
      "aria-pressed": b.id === activeBankId ? "true" : "false",
      title: b.name + "（" + b.count + " 词）",
      onClick: () => onChooseBank(b.id)
    },
    b.name + "（" + b.count + "）"
  ), /* @__PURE__ */ import_react52.default.createElement(
    "button",
    {
      type: "button",
      className: "eg-custom-remove",
      title: "删除词库",
      "aria-label": "删除 " + b.name,
      onClick: () => onRemoveBank(b.id)
    },
    "×"
  )))) : null)));
}

// src/client/features/settings/SettingsChoiceSection.jsx
var import_react53 = __toESM(require("react"), 1);
function SettingsChoiceSection({
  title,
  badgePrefix,
  lead,
  listClassName,
  items,
  activeId,
  fallbackActiveItem,
  onSelect
}) {
  const [hoverId, setHoverId] = (0, import_react53.useState)(null);
  const activeItem = items.find((item) => item.id === activeId) || fallbackActiveItem;
  const shownItem = (hoverId !== null ? items.find((item) => item.id === hoverId) : null) || activeItem;
  return /* @__PURE__ */ import_react53.default.createElement("div", { className: "eg-setting-section" }, /* @__PURE__ */ import_react53.default.createElement("div", { className: "eg-section-head" }, /* @__PURE__ */ import_react53.default.createElement("div", { className: "eg-section-label" }, title), activeItem ? /* @__PURE__ */ import_react53.default.createElement(
    "div",
    {
      className: "eg-active-badge",
      title: badgePrefix + "：" + activeItem.label + (activeItem.desc ? " · " + activeItem.desc : "")
    },
    /* @__PURE__ */ import_react53.default.createElement("span", null, activeItem.label + (activeItem.desc ? " · " + activeItem.desc : ""))
  ) : null), /* @__PURE__ */ import_react53.default.createElement("div", { className: "eg-setting-card" }, /* @__PURE__ */ import_react53.default.createElement("div", { className: "eg-setting-row" }, /* @__PURE__ */ import_react53.default.createElement("div", { className: "eg-setting-desc eg-lead" }, lead), /* @__PURE__ */ import_react53.default.createElement("div", { className: listClassName, onMouseLeave: () => setHoverId(null) }, items.map((item) => /* @__PURE__ */ import_react53.default.createElement(
    "button",
    {
      type: "button",
      key: String(item.id),
      className: "eg-level" + (item.id === activeId ? " active" : ""),
      "aria-pressed": item.id === activeId ? "true" : "false",
      title: item.label + (item.desc ? " · " + item.desc : ""),
      onMouseEnter: () => setHoverId(item.id),
      onFocus: () => setHoverId(item.id),
      onBlur: () => setHoverId((prev) => prev === item.id ? null : prev),
      onClick: () => onSelect(item.id)
    },
    /* @__PURE__ */ import_react53.default.createElement("span", { className: "eg-level-code" }, item.label),
    item.desc ? /* @__PURE__ */ import_react53.default.createElement("span", { className: "eg-level-desc" }, item.desc) : null
  ))), shownItem && shownItem.detail ? /* @__PURE__ */ import_react53.default.createElement("div", { className: "eg-level-detail" }, /* @__PURE__ */ import_react53.default.createElement("strong", null, shownItem.label + (shownItem.desc ? " " + shownItem.desc : "")), /* @__PURE__ */ import_react53.default.createElement("span", null, shownItem.detail)) : null)));
}

// src/client/features/settings/SettingsDirectionSection.jsx
var import_react54 = __toESM(require("react"), 1);
function SettingsDirectionSection({
  sessionLink,
  activeId,
  activeDirection,
  builtinDirections,
  customDirections,
  customTopicsCount,
  onChooseDirection,
  onAddCustom,
  onRemoveCustom
}) {
  const [draft, setDraft] = (0, import_react54.useState)("");
  const [adding, setAdding] = (0, import_react54.useState)(false);
  const handleAdd = async () => {
    const label = draft.trim();
    if (!label || adding) return;
    setAdding(true);
    try {
      const ok = await onAddCustom(label);
      if (ok) setDraft("");
    } finally {
      setAdding(false);
    }
  };
  return /* @__PURE__ */ import_react54.default.createElement("div", { className: "eg-setting-section" }, /* @__PURE__ */ import_react54.default.createElement("div", { className: "eg-section-head" }, /* @__PURE__ */ import_react54.default.createElement("div", { className: "eg-section-label" }, "内容方向"), activeDirection ? /* @__PURE__ */ import_react54.default.createElement("div", { className: "eg-active-badge", title: "当前方向：" + activeDirection.label }, /* @__PURE__ */ import_react54.default.createElement("span", null, activeDirection.label)) : null), /* @__PURE__ */ import_react54.default.createElement("div", { className: "eg-setting-card" }, /* @__PURE__ */ import_react54.default.createElement("div", { className: "eg-setting-row" }, /* @__PURE__ */ import_react54.default.createElement("div", { className: "eg-setting-desc eg-lead" }, sessionLink ? "已开启会话关联，短语训练优先按当前会话出题；内容方向用于今日文章及无可用会话时兜底。" : "用于生成短语和今日文章；切换后下一题、下一篇生效。"), /* @__PURE__ */ import_react54.default.createElement("div", { className: "eg-direction-list" }, builtinDirections.map((item) => /* @__PURE__ */ import_react54.default.createElement(
    "button",
    {
      type: "button",
      key: item.id,
      className: "eg-direction" + (item.id === activeId ? " active" : ""),
      "aria-pressed": item.id === activeId ? "true" : "false",
      title: item.label,
      onClick: () => onChooseDirection(item.id)
    },
    item.label
  )))), /* @__PURE__ */ import_react54.default.createElement("div", { className: "eg-setting-row" }, /* @__PURE__ */ import_react54.default.createElement("div", { className: "eg-custom-head" }, /* @__PURE__ */ import_react54.default.createElement("div", { className: "eg-sub-title" }, "自定义方向"), /* @__PURE__ */ import_react54.default.createElement("span", { className: "eg-custom-count" }, customTopicsCount ? customTopicsCount + " / 40" : "最多 40 个")), /* @__PURE__ */ import_react54.default.createElement("div", { className: "eg-setting-desc" }, "添加你自己的主题，点击即可切换，与内置方向一样用于生成内容。"), customDirections.length ? /* @__PURE__ */ import_react54.default.createElement("div", { className: "eg-custom-chips" }, customDirections.map((item) => /* @__PURE__ */ import_react54.default.createElement("div", { className: "eg-custom-chip" + (item.id === activeId ? " active" : ""), key: item.id }, /* @__PURE__ */ import_react54.default.createElement(
    "button",
    {
      type: "button",
      className: "eg-custom-select",
      "aria-pressed": item.id === activeId ? "true" : "false",
      title: item.label,
      onClick: () => onChooseDirection(item.id)
    },
    item.label
  ), /* @__PURE__ */ import_react54.default.createElement(
    "button",
    {
      type: "button",
      className: "eg-custom-remove",
      title: "删除方向",
      "aria-label": "删除 " + item.label,
      onClick: () => onRemoveCustom(item.id)
    },
    "×"
  )))) : null, /* @__PURE__ */ import_react54.default.createElement("div", { className: "eg-addrow" }, /* @__PURE__ */ import_react54.default.createElement(
    "input",
    {
      className: "eg-text",
      value: draft,
      maxLength: 40,
      placeholder: "例如：摄影与视觉",
      "aria-label": "自定义方向名称",
      onChange: (e) => setDraft(e.target.value),
      onKeyDown: (e) => {
        if (e.key === "Enter") handleAdd();
      }
    }
  ), /* @__PURE__ */ import_react54.default.createElement("button", { type: "button", className: "eg-btn primary", disabled: adding || !draft.trim(), onClick: handleAdd }, "添加")))));
}

// src/client/features/settings/SettingsCleanupSection.jsx
var import_react55 = __toESM(require("react"), 1);
function formatBytes(bytes) {
  const n = Number(bytes) || 0;
  if (n < 1024) return n + " B";
  if (n < 1024 * 1024) return (n / 1024).toFixed(1) + " KB";
  return (n / (1024 * 1024)).toFixed(1) + " MB";
}
function SettingsCleanupSection({ onDataCleared, onError }) {
  const [cleanRange, setCleanRange] = (0, import_react55.useState)("30d");
  const [clearMemory, setClearMemory] = (0, import_react55.useState)(false);
  const [cleanPreview, setCleanPreview] = (0, import_react55.useState)(null);
  const [displayPreview, setDisplayPreview] = (0, import_react55.useState)(null);
  const [cleanBusy, setCleanBusy] = (0, import_react55.useState)(false);
  const [cleanNotice, setCleanNotice] = (0, import_react55.useState)("");
  const [ttsCache, setTtsCache] = (0, import_react55.useState)(null);
  const [ttsCacheBusy, setTtsCacheBusy] = (0, import_react55.useState)(false);
  const previewClearTimerRef = (0, import_react55.useRef)(null);
  (0, import_react55.useEffect)(() => {
    let alive = true;
    api("/tts/cache").then((res) => {
      if (alive && res && typeof res === "object") setTtsCache(res);
    }).catch(() => {
    });
    return () => {
      alive = false;
    };
  }, []);
  const clearTtsCache = async () => {
    if (ttsCacheBusy) return;
    setTtsCacheBusy(true);
    onError("");
    try {
      stopTts();
      clearTtsMemoryCache();
      const res = await api("/tts/cache/clear", { method: "POST", body: JSON.stringify({}) });
      setTtsCache({ files: 0, bytes: 0 });
      setCleanNotice(
        res && res.removedFiles ? `已清理 ${res.removedFiles} 条语音缓存（${formatBytes(res.removedBytes)}）` : "本地暂无可清理的语音缓存"
      );
    } catch (e) {
      onError(e && e.message || "清理语音缓存失败");
    } finally {
      setTtsCacheBusy(false);
    }
  };
  (0, import_react55.useEffect)(() => {
    clearTimeout(previewClearTimerRef.current);
    if (cleanPreview) {
      setDisplayPreview(cleanPreview);
      return void 0;
    }
    if (prefersReducedMotion()) {
      setDisplayPreview(null);
      return void 0;
    }
    previewClearTimerRef.current = setTimeout(() => setDisplayPreview(null), 240);
    return () => clearTimeout(previewClearTimerRef.current);
  }, [cleanPreview]);
  (0, import_react55.useEffect)(() => () => clearTimeout(previewClearTimerRef.current), []);
  const startCleanupPreview = async () => {
    if (cleanBusy) return;
    setCleanBusy(true);
    onError("");
    setCleanNotice("");
    try {
      const preview = await api("/data/preview", {
        method: "POST",
        body: JSON.stringify({ range: cleanRange, clearMemory })
      });
      setCleanPreview(preview);
    } catch (e) {
      onError(e.message || "统计可清理数据失败");
    } finally {
      setCleanBusy(false);
    }
  };
  const confirmCleanup = async () => {
    if (cleanBusy) return;
    setCleanBusy(true);
    onError("");
    try {
      const res = await api("/data/clear", {
        method: "POST",
        body: JSON.stringify({ range: cleanRange, clearMemory })
      });
      if (res.summary) store.setStats(res.summary);
      setCleanPreview(null);
      const rm = res && res.removed || {};
      const parts = [];
      if (rm.recordDays) parts.push(rm.recordDays + " 天学习记录");
      if (rm.reports) parts.push(rm.reports + " 篇缓存文章");
      if (rm.coachEntries) parts.push(rm.coachEntries + " 条口语实战记录");
      if (rm.weeklyReports) parts.push(rm.weeklyReports + " 份学习周报");
      if (rm.memoryWords) parts.push(rm.memoryWords + " 个单词记忆进度");
      if (rm.memoryChunks) parts.push(rm.memoryChunks + " 条语块记忆进度");
      setCleanNotice(parts.length ? "已清理：" + parts.join("、") : "已清理完成");
      if (typeof onDataCleared === "function") onDataCleared({ range: cleanRange, clearMemory });
    } catch (e) {
      onError(e.message || "清理数据失败");
    } finally {
      setCleanBusy(false);
    }
  };
  const activePreview = cleanPreview || displayPreview;
  const totalItems = activePreview ? (activePreview.recordDays || 0) + (activePreview.reports || 0) + (activePreview.coachEntries || 0) + (activePreview.weeklyReports || 0) + (activePreview.memoryWords || 0) + (activePreview.memoryChunks || 0) : 0;
  const rangeObj = activePreview ? CLEANUP_RANGES.find((r) => r.id === activePreview.range) : null;
  const summaryParts = [];
  if (activePreview) {
    if (activePreview.recordDays) summaryParts.push(activePreview.recordDays + " 天学习记录");
    if (activePreview.reports) summaryParts.push(activePreview.reports + " 篇缓存文章");
    if (activePreview.coachEntries) summaryParts.push(activePreview.coachEntries + " 条口语实战记录");
    if (activePreview.weeklyReports) summaryParts.push(activePreview.weeklyReports + " 份学习周报");
    if (activePreview.memoryWords) summaryParts.push(activePreview.memoryWords + " 个单词记忆进度");
    if (activePreview.memoryChunks) summaryParts.push(activePreview.memoryChunks + " 条语块记忆进度");
  }
  return /* @__PURE__ */ import_react55.default.createElement("div", { className: "eg-setting-section" }, /* @__PURE__ */ import_react55.default.createElement("div", { className: "eg-section-head" }, /* @__PURE__ */ import_react55.default.createElement("div", { className: "eg-section-label" }, "数据管理")), /* @__PURE__ */ import_react55.default.createElement("div", { className: "eg-setting-card" }, /* @__PURE__ */ import_react55.default.createElement("div", { className: "eg-setting-row" }, /* @__PURE__ */ import_react55.default.createElement("div", { className: "eg-setting-desc eg-lead" }, "按时间清理历史学习记录与文章缓存；不会删除你的偏好设置和自定义词库。"), /* @__PURE__ */ import_react55.default.createElement("div", { className: "eg-clean-ranges" }, CLEANUP_RANGES.map((item) => /* @__PURE__ */ import_react55.default.createElement(
    "button",
    {
      type: "button",
      key: item.id,
      className: "eg-clean-range" + (item.id === cleanRange ? " active" : "") + (item.id === "all" ? " is-danger" : ""),
      "aria-pressed": item.id === cleanRange ? "true" : "false",
      disabled: cleanBusy,
      onClick: () => {
        setCleanRange(item.id);
        setCleanPreview(null);
        setCleanNotice("");
      }
    },
    item.label
  ))), /* @__PURE__ */ import_react55.default.createElement("div", { className: "eg-clean-foot" }, /* @__PURE__ */ import_react55.default.createElement("label", { className: "eg-clean-check" }, /* @__PURE__ */ import_react55.default.createElement(
    "input",
    {
      type: "checkbox",
      checked: clearMemory,
      disabled: cleanBusy,
      onChange: (e) => {
        setClearMemory(e.target.checked);
        setCleanPreview(null);
        setCleanNotice("");
      }
    }
  ), /* @__PURE__ */ import_react55.default.createElement("span", null, "同时清除对应时间段内学习中的记忆进度（已掌握单词仅在「全部记录」时清除）")), !cleanPreview ? /* @__PURE__ */ import_react55.default.createElement("button", { type: "button", className: "eg-btn danger", disabled: cleanBusy, onClick: startCleanupPreview }, cleanBusy ? "统计中…" : "清理数据") : null), /* @__PURE__ */ import_react55.default.createElement(
    "div",
    {
      className: "eg-collapse eg-clean-confirm-collapse" + (cleanPreview ? " open" : ""),
      "aria-hidden": cleanPreview ? "false" : "true"
    },
    /* @__PURE__ */ import_react55.default.createElement("div", { className: "eg-collapse-inner" }, activePreview ? /* @__PURE__ */ import_react55.default.createElement("div", { className: "eg-clean-confirm" }, /* @__PURE__ */ import_react55.default.createElement("div", { className: "eg-clean-confirm-text" }, totalItems > 0 ? "将清除「" + (rangeObj ? rangeObj.label : activePreview.range) + "」范围内：" + summaryParts.join("、") + "，操作不可恢复。" : "所选范围内暂无可清理的学习记录或缓存文章。"), /* @__PURE__ */ import_react55.default.createElement("div", { className: "eg-clean-confirm-actions" }, /* @__PURE__ */ import_react55.default.createElement(
      "button",
      {
        type: "button",
        className: "eg-btn",
        tabIndex: cleanPreview ? void 0 : -1,
        disabled: cleanBusy,
        onClick: () => setCleanPreview(null)
      },
      "取消"
    ), totalItems > 0 ? /* @__PURE__ */ import_react55.default.createElement(
      "button",
      {
        type: "button",
        className: "eg-btn danger",
        tabIndex: cleanPreview ? void 0 : -1,
        disabled: cleanBusy,
        onClick: confirmCleanup
      },
      cleanBusy ? "清理中…" : "确认清理"
    ) : null)) : null)
  ), cleanNotice ? /* @__PURE__ */ import_react55.default.createElement("div", { className: "eg-notice eg-clean-notice" }, cleanNotice) : null, /* @__PURE__ */ import_react55.default.createElement("div", { className: "eg-tts-cache-row" }, /* @__PURE__ */ import_react55.default.createElement("div", { className: "eg-setting-info" }, /* @__PURE__ */ import_react55.default.createElement("div", { className: "eg-sub-title" }, "语音缓存"), /* @__PURE__ */ import_react55.default.createElement("div", { className: "eg-setting-desc" }, ttsCache && ttsCache.files > 0 ? `已缓存 ${ttsCache.files} 条朗读音频（${formatBytes(ttsCache.bytes)}），清理后下次点击重新生成。` : "本地暂无已缓存的朗读音频。")), /* @__PURE__ */ import_react55.default.createElement(
    "button",
    {
      type: "button",
      className: "eg-btn",
      disabled: ttsCacheBusy || !ttsCache || !ttsCache.files,
      onClick: clearTtsCache
    },
    ttsCacheBusy ? "清理中…" : "清空缓存"
  )))));
}

// src/client/features/settings/SettingsView.jsx
function SettingsView({ onTopicChange, onPhraseConfigChange, onReportConfigChange, onWordBankChange, onDataCleared, onOpenWeekly }) {
  const [importing, setImporting] = (0, import_react56.useState)(false);
  const {
    data,
    loading,
    error,
    setError,
    settings,
    directions,
    levels,
    retentions,
    reasoningEfforts,
    phoneticModes,
    liveCoachModes,
    ttsAccents,
    ttsRates,
    ttsAutoModes,
    customTopics,
    activeId,
    activeLevel,
    activeRetention,
    activeReasoningEffort,
    activePhoneticMode,
    activeLiveCoachMode,
    activeTtsAccent,
    activeTtsRate,
    activeTtsAutoWord,
    activeBankId,
    builtinBanks,
    customBanks,
    activeBankObj,
    bankNotice,
    setBankNotice,
    weekly,
    weeklyBusy,
    toggleWeeklyReport,
    save,
    chooseDirection,
    chooseReportLevel,
    chooseRetention,
    chooseReasoningEffort,
    choosePhoneticMode,
    chooseLiveCoachMode,
    chooseTtsAccent,
    chooseTtsRate,
    chooseTtsAutoWord,
    addCustom,
    removeCustom,
    setRetries,
    chooseBank,
    removeBank,
    handleBankImported
  } = useSettings({ onTopicChange, onPhraseConfigChange, onReportConfigChange, onWordBankChange });
  if (loading && !data) {
    return /* @__PURE__ */ import_react56.default.createElement("div", { className: "eg-settings" }, /* @__PURE__ */ import_react56.default.createElement("div", { className: "eg-settings-loading" }, /* @__PURE__ */ import_react56.default.createElement("span", { className: "eg-spin" }), "正在加载设置…"), error ? /* @__PURE__ */ import_react56.default.createElement("div", { className: "eg-settings-error" }, error) : null);
  }
  if (importing) {
    return /* @__PURE__ */ import_react56.default.createElement(
      SettingsWordBankImport,
      {
        onClose: () => setImporting(false),
        onImported: (res) => {
          setImporting(false);
          return handleBankImported(res);
        }
      }
    );
  }
  const builtinDirections = directions.filter((item) => item.builtin !== false);
  const customDirections = directions.filter((item) => item.builtin === false);
  const activeDirection = directions.find((item) => item.id === activeId);
  const fallbackLevel = levels[2] || { id: activeLevel, label: activeLevel, desc: "", detail: "" };
  const fallbackRetention = retentions.find((item) => item.id === 0.9) || { id: activeRetention, label: Math.round(activeRetention * 100) + "%", desc: "自定义", detail: "目标记忆保留率越高，复习安排越紧密。" };
  return /* @__PURE__ */ import_react56.default.createElement("div", { className: "eg-settings" }, /* @__PURE__ */ import_react56.default.createElement(
    SettingsPracticeSection,
    {
      settings,
      reasoningEfforts,
      activeReasoningEffort,
      phoneticModes,
      activePhoneticMode,
      liveCoachModes,
      activeLiveCoachMode,
      ttsAccents,
      activeTtsAccent,
      ttsRates,
      activeTtsRate,
      ttsAutoModes,
      activeTtsAutoWord,
      weekly,
      weeklyBusy,
      onToggleWeekly: toggleWeeklyReport,
      onOpenWeekly,
      onSave: save,
      onSetRetries: setRetries,
      onChooseReasoningEffort: chooseReasoningEffort,
      onChoosePhoneticMode: choosePhoneticMode,
      onChooseLiveCoachMode: chooseLiveCoachMode,
      onChooseTtsAccent: chooseTtsAccent,
      onChooseTtsRate: chooseTtsRate,
      onChooseTtsAutoWord: chooseTtsAutoWord
    }
  ), /* @__PURE__ */ import_react56.default.createElement(
    SettingsWordBankSection,
    {
      activeBankId,
      activeBankObj,
      builtinBanks,
      customBanks,
      bankNotice,
      onChooseBank: chooseBank,
      onRemoveBank: removeBank,
      onStartImport: () => {
        setBankNotice("");
        setImporting(true);
      }
    }
  ), /* @__PURE__ */ import_react56.default.createElement(
    SettingsChoiceSection,
    {
      title: "记忆调度（FSRS）",
      badgePrefix: "目标记住率",
      lead: "设置单词训练的目标记忆保留率；数值越高，系统会在遗忘前更早安排复习（修改后对后续复习生效）。",
      listClassName: "eg-retention-list",
      items: retentions,
      activeId: activeRetention,
      fallbackActiveItem: fallbackRetention,
      onSelect: chooseRetention
    }
  ), /* @__PURE__ */ import_react56.default.createElement(
    SettingsChoiceSection,
    {
      title: "文章难度",
      badgePrefix: "当前难度",
      lead: "控制今日文章的词汇与句式难度（CEFR）；切换后下次进入或换一篇生效。",
      listClassName: "eg-level-list",
      items: levels,
      activeId: activeLevel,
      fallbackActiveItem: fallbackLevel,
      onSelect: chooseReportLevel
    }
  ), /* @__PURE__ */ import_react56.default.createElement(
    SettingsDirectionSection,
    {
      sessionLink: settings.sessionLink,
      activeId,
      activeDirection,
      builtinDirections,
      customDirections,
      customTopicsCount: customTopics.length,
      onChooseDirection: chooseDirection,
      onAddCustom: addCustom,
      onRemoveCustom: removeCustom
    }
  ), /* @__PURE__ */ import_react56.default.createElement(SettingsCleanupSection, { onDataCleared, onError: setError }), error ? /* @__PURE__ */ import_react56.default.createElement("div", { className: "eg-settings-error" }, error) : null);
}

// src/client/features/lookup/useLookup.js
var import_react57 = require("react");

// src/client/features/lookup/lookupText.js
var HAS_LATIN_RE = /[A-Za-z]/;
var WORD_CHAR_RE = /[A-Za-z0-9'’-]/;
var WORD_TOKEN_RE = /[A-Za-z]+(?:['’-][A-Za-z]+)*/g;
var SENTENCE_SELECTORS = "p, li, h2, h3, .eg-rp, .eg-eg-en, .eg-fb-ref, .eg-phrase-en, .eg-coach-en, .eg-rslot-zh, .eg-rtitle, .eg-rsum";
var NON_CONTENT_SELECTORS = "button, .eg-rslot, .eg-rexplain, .eg-lpop, .eg-rgist-btn, .eg-spk";
var ABBREV_RE = /(?:^|[\s([{"'])(?:mr|mrs|ms|dr|prof|sr|jr|st|vs|etc|e\.g|i\.e|u\.s|u\.k|inc|ltd|co|no|fig|jan|feb|mar|apr|jun|jul|aug|sep|sept|oct|nov|dec)\.$/i;
function clampNum(n, min, max) {
  if (max < min) return min;
  return Math.min(max, Math.max(min, n));
}
function isEditableElement2(el) {
  if (!el || typeof el !== "object") return false;
  const tag = String(el.tagName || "").toUpperCase();
  if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return true;
  if (el.isContentEditable) return true;
  if (typeof el.closest === "function" && el.closest('[contenteditable="true"], [contenteditable=""]')) return true;
  return false;
}
function normalizePickedText(raw) {
  let text = String(raw || "").replace(/[\u2018\u2019\u02bc]/g, "'").replace(/[\u201c\u201d]/g, '"').replace(/[\u2010-\u2015]/g, "-").replace(/\s+/g, " ").trim();
  if (!text) return "";
  text = text.replace(/^["'`()[\]{}<>,.;:!?/\\|~+=_*#@$%^&\u3000-\u303f\uff00-\uffef-]+/, "");
  text = text.replace(/["'`()[\]{}<>,.;:!?/\\|~+=_*#@$%^&\u3000-\u303f\uff00-\uffef-]+$/, "");
  return text.trim();
}
function validatePickedLookup(raw) {
  const text = normalizePickedText(raw);
  if (!text || text.length > 160 || !HAS_LATIN_RE.test(text)) return null;
  const words = text.match(WORD_TOKEN_RE) || [];
  if (!words.length || words.length > 10) return null;
  return {
    text,
    kind: words.length > 1 || /\s/.test(text) ? "phrase" : "word"
  };
}
function resolveElement(node) {
  if (!node) return null;
  return node.nodeType === 3 ? node.parentElement : node.nodeType === 1 ? node : null;
}
function isAltClickBlocked(target, rootEl) {
  const el = resolveElement(target);
  if (!el || !rootEl || !rootEl.contains(el)) return true;
  if (isEditableElement2(el)) return true;
  if (typeof el.closest !== "function") return false;
  if (el.closest(".eg-lpop")) return true;
  if (el.closest(".eg-rword, .eg-rsent")) return false;
  if (el.closest('button, a, summary, [role="tab"], .eg-spk, .eg-btn, .eg-close')) return true;
  return false;
}
function isSelectionBlocked(sel, rootEl) {
  if (!sel || !rootEl) return true;
  const anchorEl = resolveElement(sel.anchorNode);
  const focusEl = resolveElement(sel.focusNode);
  if (!anchorEl || !focusEl) return true;
  if (!rootEl.contains(anchorEl) || !rootEl.contains(focusEl)) return true;
  if (isEditableElement2(anchorEl) || isEditableElement2(focusEl)) return true;
  if (typeof anchorEl.closest === "function" && anchorEl.closest(".eg-lpop")) return true;
  if (typeof focusEl.closest === "function" && focusEl.closest(".eg-lpop")) return true;
  return false;
}
function getCaretAtPoint(doc, clientX, clientY) {
  if (!doc) return null;
  if (typeof doc.caretRangeFromPoint === "function") {
    const range = doc.caretRangeFromPoint(clientX, clientY);
    if (range) return { node: range.startContainer, offset: range.startOffset };
  }
  if (typeof doc.caretPositionFromPoint === "function") {
    const pos = doc.caretPositionFromPoint(clientX, clientY);
    if (pos) return { node: pos.offsetNode, offset: pos.offset };
  }
  return null;
}
function findWordSpanAtOffset(text, offset) {
  const str = String(text || "");
  if (!str) return null;
  let pivot = clampNum(offset, 0, str.length);
  if (pivot > 0 && (pivot >= str.length || !/[A-Za-z]/.test(str[pivot])) && /[A-Za-z0-9'’-]/.test(str[pivot - 1])) {
    pivot -= 1;
  }
  if (pivot < 0 || pivot >= str.length || !/[A-Za-z0-9'’-]/.test(str[pivot])) return null;
  let start = pivot;
  let end = pivot;
  while (start > 0 && WORD_CHAR_RE.test(str[start - 1])) start -= 1;
  while (end < str.length && WORD_CHAR_RE.test(str[end])) end += 1;
  const raw = str.slice(start, end);
  if (!HAS_LATIN_RE.test(raw)) return null;
  const cleaned = normalizePickedText(raw);
  if (!cleaned || cleaned.length > 48 || /\s/.test(cleaned)) return null;
  return { text: cleaned, start, end };
}
function extractSentenceFromBlock(blockText, offset) {
  const text = String(blockText || "").replace(/\s+/g, " ").trim();
  if (!text) return "";
  const pos = clampNum(offset, 0, text.length);
  const isBoundary = (idx, dir) => {
    const ch = text[idx];
    if (ch === "\n" || ch === "!" || ch === "?" || ch === "。" || ch === "！" || ch === "？") return true;
    if (ch !== ".") return false;
    if (idx > 0 && idx + 1 < text.length && /\d/.test(text[idx - 1]) && /\d/.test(text[idx + 1])) return false;
    if (dir < 0) {
      const prefix = text.slice(Math.max(0, idx - 14), idx + 1);
      if (ABBREV_RE.test(prefix)) return false;
      const next = text[idx + 1];
      if (next && next !== " " && next !== '"' && next !== "'" && next !== ")") return false;
    }
    return true;
  };
  let start = 0;
  for (let i = Math.min(pos - 1, text.length - 1); i >= 0; i -= 1) {
    if (isBoundary(i, -1)) {
      start = i + 1;
      break;
    }
  }
  let end = text.length;
  for (let i = Math.max(pos, 0); i < text.length; i += 1) {
    if (isBoundary(i, 1)) {
      end = i + 1;
      break;
    }
  }
  return text.slice(start, end).replace(/^[\s"')\]]+/, "").trim().slice(0, 360);
}
function collectCleanBlockText(blockEl) {
  let out = "";
  const walk = (node) => {
    if (!node) return;
    if (node.nodeType === 3) {
      out += node.nodeValue || "";
      return;
    }
    if (node.nodeType !== 1) return;
    const tag = String(node.tagName || "").toUpperCase();
    if (tag === "BR") {
      out += "\n";
      return;
    }
    if (typeof node.matches === "function" && node.matches(NON_CONTENT_SELECTORS)) return;
    const children = node.childNodes || [];
    for (let i = 0; i < children.length; i += 1) walk(children[i]);
  };
  walk(blockEl);
  return out.replace(/\s+/g, " ").trim();
}
function findSentenceContainer(node, rootEl) {
  const el = resolveElement(node);
  if (!el || !rootEl) return null;
  if (typeof el.closest === "function") {
    const matched = el.closest(SENTENCE_SELECTORS);
    if (matched && rootEl.contains(matched)) return matched;
  }
  let cur = el;
  while (cur && cur.parentElement && cur.parentElement !== rootEl) {
    cur = cur.parentElement;
  }
  return cur || rootEl;
}
function extractSentenceAround(node, offset, rootEl) {
  if (!node || !rootEl) return "";
  const block = findSentenceContainer(node, rootEl);
  if (!block) return "";
  const cleanText = collectCleanBlockText(block);
  if (!cleanText) return "";
  let approxOffset = 0;
  if (node.nodeType === 3) {
    let prefix = "";
    let mapped = false;
    const walkMap = (cur) => {
      if (mapped || !cur) return;
      if (cur === node) {
        prefix += String(cur.nodeValue || "").slice(0, clampNum(offset, 0, String(cur.nodeValue || "").length));
        mapped = true;
        return;
      }
      if (cur.nodeType === 3) {
        prefix += cur.nodeValue || "";
        return;
      }
      if (cur.nodeType !== 1) return;
      if (typeof cur.matches === "function" && cur.matches(NON_CONTENT_SELECTORS)) return;
      const children = cur.childNodes || [];
      for (let i = 0; i < children.length; i += 1) walkMap(children[i]);
    };
    walkMap(block);
    if (mapped) {
      approxOffset = prefix.replace(/\s+/g, " ").trim().length;
      return extractSentenceFromBlock(cleanText, approxOffset);
    }
  }
  return extractSentenceFromBlock(cleanText, Math.floor(cleanText.length / 2));
}
function extractWordAtPoint(doc, clientX, clientY, rootEl) {
  if (!doc || !rootEl) return null;
  const caret = getCaretAtPoint(doc, clientX, clientY);
  if (!caret || !caret.node || caret.node.nodeType !== 3) return null;
  const el = caret.node.parentElement;
  if (!el || !rootEl.contains(el) || isEditableElement2(el)) return null;
  if (typeof el.closest === "function" && el.closest(".eg-lpop")) return null;
  const span = findWordSpanAtOffset(caret.node.nodeValue || "", caret.offset);
  if (!span) return null;
  let rect = null;
  try {
    const range = doc.createRange();
    range.setStart(caret.node, span.start);
    range.setEnd(caret.node, span.end);
    const r = range.getBoundingClientRect();
    if (r && (r.width > 0 || r.height > 0)) rect = r;
  } catch {
    rect = null;
  }
  if (!rect) return null;
  return {
    text: span.text,
    kind: "word",
    rect,
    sentence: extractSentenceAround(caret.node, span.start, rootEl)
  };
}
function extractSelectionLookup(sel, rootEl) {
  if (!sel || sel.isCollapsed || !sel.rangeCount || !rootEl) return null;
  if (isSelectionBlocked(sel, rootEl)) return null;
  const raw = String(sel.toString() || "");
  const parsed = validatePickedLookup(raw);
  if (!parsed) return null;
  let rect = null;
  try {
    const range = sel.getRangeAt(0);
    const r = range.getBoundingClientRect();
    if (r && (r.width > 0 || r.height > 0)) rect = r;
  } catch {
    rect = null;
  }
  if (!rect) return null;
  return {
    text: parsed.text,
    kind: parsed.kind,
    rect,
    sentence: extractSentenceAround(sel.anchorNode, sel.anchorOffset, rootEl)
  };
}
function computeLookupPosition({ anchorRect, panelRect, bodyRect, popWidth = 260, popHeight = 110 }) {
  const PAD = 8;
  const GAP = 8;
  const bodyLeft = bodyRect.left - panelRect.left;
  const bodyTop = bodyRect.top - panelRect.top;
  const bodyRight = bodyLeft + bodyRect.width;
  const bodyBottom = bodyTop + bodyRect.height;
  const minLeft = bodyLeft + PAD;
  const maxLeft = Math.max(minLeft, bodyRight - PAD - popWidth);
  const minTop = bodyTop + PAD;
  const maxTop = Math.max(minTop, bodyBottom - PAD - popHeight);
  const anchorCenterX = anchorRect.left - panelRect.left + anchorRect.width / 2;
  const anchorTop = anchorRect.top - panelRect.top;
  const anchorBottom = anchorRect.bottom - panelRect.top;
  const left = clampNum(Math.round(anchorCenterX - popWidth / 2), minLeft, maxLeft);
  const spaceBelow = bodyBottom - PAD - (anchorBottom + GAP);
  const spaceAbove = anchorTop - GAP - (bodyTop + PAD);
  let placement = "below";
  let rawTop = anchorBottom + GAP;
  if (popHeight > spaceBelow && spaceAbove > spaceBelow) {
    placement = "above";
    rawTop = anchorTop - GAP - popHeight;
  }
  const top = clampNum(Math.round(rawTop), minTop, maxTop);
  const arrowX = clampNum(Math.round(anchorCenterX - left), 14, Math.max(14, popWidth - 14));
  return { left, top, width: popWidth, placement, arrowX };
}

// src/client/features/lookup/useLookup.js
var MAX_LOCAL_CACHE = 150;
var MAX_CONTEXT_CACHE = 120;
function setLru(map, key, value, max) {
  if (map.has(key)) map.delete(key);
  map.set(key, value);
  while (map.size > max) {
    const oldest = map.keys().next().value;
    map.delete(oldest);
  }
}
function normalizeCacheText(text) {
  return String(text || "").trim().toLowerCase();
}
function rectSnapshot(rect) {
  if (!rect) return null;
  return {
    left: rect.left,
    top: rect.top,
    right: rect.right,
    bottom: rect.bottom,
    width: rect.width,
    height: rect.height
  };
}
function useLookup({ open, mounted, tab, bankRev, panelRef, bodyRef, bankId = "" }) {
  const [lookup, setLookup] = (0, import_react57.useState)(null);
  const lookupRef = (0, import_react57.useRef)(null);
  const seqRef = (0, import_react57.useRef)(0);
  const localAbortRef = (0, import_react57.useRef)(null);
  const ctxAbortRef = (0, import_react57.useRef)(null);
  const localCacheRef = (0, import_react57.useRef)(/* @__PURE__ */ new Map());
  const ctxCacheRef = (0, import_react57.useRef)(/* @__PURE__ */ new Map());
  (0, import_react57.useEffect)(() => {
    lookupRef.current = lookup;
  }, [lookup]);
  const abortPending = (0, import_react57.useCallback)(() => {
    if (localAbortRef.current) {
      localAbortRef.current.abort();
      localAbortRef.current = null;
    }
    if (ctxAbortRef.current) {
      ctxAbortRef.current.abort();
      ctxAbortRef.current = null;
    }
  }, []);
  const closeLookup = (0, import_react57.useCallback)(
    ({ stopAudio = false } = {}) => {
      seqRef.current += 1;
      abortPending();
      setLookup(null);
      if (stopAudio) {
        const snap = getTtsState();
        if (snap && snap.activeKey && String(snap.activeKey).startsWith("lookup-")) {
          stopTts();
        }
      }
    },
    [abortPending]
  );
  (0, import_react57.useEffect)(() => {
    if (!open || !mounted) {
      closeLookup({ stopAudio: false });
    }
  }, [open, mounted, closeLookup]);
  (0, import_react57.useEffect)(() => {
    closeLookup({ stopAudio: false });
  }, [tab, bankRev, closeLookup]);
  (0, import_react57.useEffect)(() => {
    return () => {
      abortPending();
    };
  }, [abortPending]);
  const requestContext = (0, import_react57.useCallback)(
    async ({ id, text, context, kind, bankId: activeBank, force = false }) => {
      if (!text) return;
      if (ctxAbortRef.current) {
        ctxAbortRef.current.abort();
        ctxAbortRef.current = null;
      }
      const cacheKey = `${normalizeCacheText(text)}\0${normalizeCacheText(context)}\0${activeBank || ""}`;
      if (!force && ctxCacheRef.current.has(cacheKey)) {
        const cached = ctxCacheRef.current.get(cacheKey);
        setLookup((prev) => {
          if (!prev || prev.id !== id) return prev;
          return {
            ...prev,
            aiLoading: false,
            aiError: "",
            aiData: cached,
            showContextDetail: true
          };
        });
        return;
      }
      const controller = typeof AbortController === "function" ? new AbortController() : null;
      ctxAbortRef.current = controller;
      setLookup((prev) => {
        if (!prev || prev.id !== id) return prev;
        return {
          ...prev,
          aiLoading: true,
          aiError: "",
          showContextDetail: true
        };
      });
      try {
        const data = await api("/lookup/context", {
          method: "POST",
          body: JSON.stringify({ text, context, bankId: activeBank || "" }),
          signal: controller ? controller.signal : void 0
        });
        if (seqRef.current !== id) return;
        setLru(ctxCacheRef.current, cacheKey, data, MAX_CONTEXT_CACHE);
        setLookup((prev) => {
          if (!prev || prev.id !== id) return prev;
          return {
            ...prev,
            kind: data.kind || prev.kind || kind,
            aiLoading: false,
            aiError: "",
            aiData: data,
            showContextDetail: true
          };
        });
      } catch (err) {
        if (controller && controller.signal.aborted) return;
        if (err && err.name === "AbortError") return;
        if (seqRef.current !== id) return;
        setLookup((prev) => {
          if (!prev || prev.id !== id) return prev;
          return {
            ...prev,
            aiLoading: false,
            aiError: err && err.message || "语境解析失败",
            showContextDetail: true
          };
        });
      } finally {
        if (ctxAbortRef.current === controller) ctxAbortRef.current = null;
      }
    },
    []
  );
  const runLocalLookup = (0, import_react57.useCallback)(
    async ({ id, text, context, kind, bankId: activeBank }) => {
      const localKey = `${normalizeCacheText(text)}\0${activeBank || ""}`;
      const applyLocal = (data) => {
        setLookup((prev) => {
          if (!prev || prev.id !== id) return prev;
          return {
            ...prev,
            kind: data.kind || prev.kind || kind,
            local: data,
            loadingLocal: false,
            localError: ""
          };
        });
        if (data && !data.found && data.needsContext) {
          requestContext({ id, text, context, kind: data.kind || kind, bankId: activeBank });
        }
      };
      if (localCacheRef.current.has(localKey)) {
        applyLocal(localCacheRef.current.get(localKey));
        return;
      }
      if (localAbortRef.current) localAbortRef.current.abort();
      const controller = typeof AbortController === "function" ? new AbortController() : null;
      localAbortRef.current = controller;
      try {
        const data = await api("/lookup", {
          method: "POST",
          body: JSON.stringify({ text, bankId: activeBank || "" }),
          signal: controller ? controller.signal : void 0
        });
        if (seqRef.current !== id) return;
        setLru(localCacheRef.current, localKey, data, MAX_LOCAL_CACHE);
        applyLocal(data);
      } catch (err) {
        if (controller && controller.signal.aborted) return;
        if (err && err.name === "AbortError") return;
        if (seqRef.current !== id) return;
        setLookup((prev) => {
          if (!prev || prev.id !== id) return prev;
          return {
            ...prev,
            loadingLocal: false,
            localError: err && err.message || "查词请求失败"
          };
        });
      } finally {
        if (localAbortRef.current === controller) localAbortRef.current = null;
      }
    },
    [requestContext]
  );
  const openLookup = (0, import_react57.useCallback)(
    ({ text, context = "", anchorRect = null, trigger = "selection", highlightItem = null, bankId: overrideBank = "" }) => {
      const cleaned = String(text || "").trim();
      if (!cleaned) return;
      const rect = rectSnapshot(anchorRect);
      if (!rect) return;
      const snap = getTtsState();
      if (snap && snap.activeKey && String(snap.activeKey).startsWith("lookup-")) {
        stopTts();
      }
      const id = seqRef.current + 1;
      seqRef.current = id;
      abortPending();
      const activeBank = overrideBank || bankId || "";
      const initialKind = /\s/.test(cleaned) ? "phrase" : "word";
      setLookup({
        id,
        text: cleaned,
        kind: initialKind,
        context: String(context || "").trim(),
        anchorRect: rect,
        trigger,
        highlightItem: highlightItem || null,
        local: null,
        loadingLocal: true,
        localError: "",
        aiLoading: false,
        aiData: null,
        aiError: "",
        showContextDetail: false
      });
      runLocalLookup({ id, text: cleaned, context: String(context || "").trim(), kind: initialKind, bankId: activeBank });
    },
    [abortPending, bankId, runLocalLookup]
  );
  const explainInContext = (0, import_react57.useCallback)(
    ({ force = false } = {}) => {
      const cur = lookupRef.current;
      if (!cur) return;
      requestContext({
        id: cur.id,
        text: cur.text,
        context: cur.context,
        kind: cur.kind,
        bankId: bankId || "",
        force
      });
    },
    [bankId, requestContext]
  );
  const retryLookup = (0, import_react57.useCallback)(() => {
    const cur = lookupRef.current;
    if (!cur) return;
    if (cur.localError || !cur.local && !cur.loadingLocal) {
      const id = seqRef.current + 1;
      seqRef.current = id;
      setLookup((prev) => prev ? { ...prev, id, loadingLocal: true, localError: "", aiError: "", aiData: null } : prev);
      runLocalLookup({
        id,
        text: cur.text,
        context: cur.context,
        kind: cur.kind,
        bankId: bankId || ""
      });
      return;
    }
    explainInContext({ force: true });
  }, [bankId, explainInContext, runLocalLookup]);
  (0, import_react57.useEffect)(() => {
    if (!open || !mounted || typeof window === "undefined" || typeof document === "undefined") return void 0;
    const panelEl = panelRef && panelRef.current;
    const bodyEl = bodyRef && bodyRef.current;
    if (!panelEl || !bodyEl) return void 0;
    const onMouseUp = (e) => {
      if (e.button !== 0) return;
      const targetEl = e.target && e.target.nodeType === 1 ? e.target : e.target && e.target.parentElement;
      if (targetEl && isEditableElement2(targetEl)) return;
      if (targetEl && typeof targetEl.closest === "function" && targetEl.closest(".eg-lpop")) return;
      const sel = window.getSelection ? window.getSelection() : null;
      const picked = extractSelectionLookup(sel, bodyEl);
      if (picked) {
        const cur = lookupRef.current;
        if (cur && cur.trigger === "selection" && cur.text.toLowerCase() === picked.text.toLowerCase() && Math.abs(cur.anchorRect.left - picked.rect.left) < 2 && Math.abs(cur.anchorRect.top - picked.rect.top) < 2) {
          return;
        }
        openLookup({
          text: picked.text,
          context: picked.sentence,
          anchorRect: picked.rect,
          trigger: "selection"
        });
        return;
      }
      if (lookupRef.current && !(targetEl && typeof targetEl.closest === "function" && targetEl.closest(".eg-rword"))) {
        closeLookup({ stopAudio: true });
      }
    };
    const onClickCapture = (e) => {
      if (e.button !== 0) return;
      if (!e.altKey || e.metaKey || e.ctrlKey || e.shiftKey) return;
      if (isAltClickBlocked(e.target, bodyEl)) return;
      const sel = window.getSelection ? window.getSelection() : null;
      const fromSel = extractSelectionLookup(sel, bodyEl);
      const picked = fromSel || extractWordAtPoint(document, e.clientX, e.clientY, bodyEl);
      if (!picked) return;
      e.preventDefault();
      e.stopPropagation();
      try {
        if (sel && !sel.isCollapsed && typeof sel.removeAllRanges === "function") sel.removeAllRanges();
      } catch {
      }
      openLookup({
        text: picked.text,
        context: picked.sentence,
        anchorRect: picked.rect,
        trigger: "alt-click"
      });
    };
    const onKeyDownCapture = (e) => {
      if (!lookupRef.current) return;
      if (e.key !== "Escape" || e.isComposing || e.keyCode === 229) return;
      e.preventDefault();
      e.stopPropagation();
      closeLookup({ stopAudio: true });
    };
    const onBodyScroll = () => {
      const cur = lookupRef.current;
      if (!cur) return;
      const br = bodyEl.getBoundingClientRect();
      const ar = cur.anchorRect;
      if (ar.bottom < br.top + 4 || ar.top > br.bottom - 4) {
        closeLookup({ stopAudio: false });
        return;
      }
      setLookup((prev) => prev ? { ...prev, layoutTick: (prev.layoutTick || 0) + 1 } : prev);
    };
    bodyEl.addEventListener("mouseup", onMouseUp);
    bodyEl.addEventListener("click", onClickCapture, true);
    window.addEventListener("keydown", onKeyDownCapture, true);
    bodyEl.addEventListener("scroll", onBodyScroll, { passive: true });
    let ro = null;
    if (typeof ResizeObserver === "function") {
      ro = new ResizeObserver(() => {
        if (lookupRef.current) closeLookup({ stopAudio: false });
      });
      ro.observe(panelEl);
    }
    return () => {
      bodyEl.removeEventListener("mouseup", onMouseUp);
      bodyEl.removeEventListener("click", onClickCapture, true);
      window.removeEventListener("keydown", onKeyDownCapture, true);
      bodyEl.removeEventListener("scroll", onBodyScroll);
      if (ro) ro.disconnect();
    };
  }, [open, mounted, panelRef, bodyRef, openLookup, closeLookup]);
  return {
    lookup,
    openLookup,
    closeLookup,
    explainInContext,
    retryLookup
  };
}

// src/client/features/lookup/LookupPopover.jsx
var import_react58 = __toESM(require("react"), 1);
function LookupPopover({ lookup, panelRef, bodyRef, onClose, onExplainContext, onRetry }) {
  const popRef = (0, import_react58.useRef)(null);
  const [pos, setPos] = (0, import_react58.useState)(null);
  const ttsEnabled = useSharedSelector((s) => !(s.settings && s.settings.ttsEnabled === false));
  const ttsState = useTtsState();
  const measure = () => {
    const popEl = popRef.current;
    const panelEl = panelRef && panelRef.current;
    const bodyEl = bodyRef && bodyRef.current;
    if (!popEl || !panelEl || !bodyEl || !lookup || !lookup.anchorRect) return;
    const popRect = popEl.getBoundingClientRect();
    const panelRect = panelEl.getBoundingClientRect();
    const bodyRect = bodyEl.getBoundingClientRect();
    const next = computeLookupPosition({
      anchorRect: lookup.anchorRect,
      panelRect,
      bodyRect,
      popWidth: Math.min(312, Math.max(210, Math.round(popRect.width || 260))),
      popHeight: Math.max(56, Math.round(popRect.height || 96))
    });
    setPos((prev) => {
      if (prev && prev.left === next.left && prev.top === next.top && prev.width === next.width && prev.placement === next.placement && prev.arrowX === next.arrowX) {
        return prev;
      }
      return next;
    });
  };
  useIsoLayoutEffect(() => {
    measure();
  }, [
    lookup && lookup.id,
    lookup && lookup.text,
    lookup && lookup.loadingLocal,
    lookup && lookup.aiLoading,
    lookup && lookup.local,
    lookup && lookup.aiData,
    lookup && lookup.localError,
    lookup && lookup.aiError,
    lookup && lookup.showContextDetail,
    lookup && lookup.layoutTick
  ]);
  (0, import_react58.useEffect)(() => {
    if (!lookup || typeof window === "undefined") return void 0;
    const onResize = () => measure();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [lookup && lookup.id]);
  if (!lookup) return null;
  const local = lookup.local;
  const ai = lookup.aiData;
  const lemmaFrom = local && local.lemmaFrom ? local.lemmaFrom : "";
  const speechText = local && local.matchedWord || lookup.text;
  const speechKeyBase = speechText.toLowerCase();
  const uk = local && local.uk || ai && ai.uk || "";
  const us = local && local.us || ai && ai.us || "";
  const singlePhonetic = !uk && !us ? local && local.phonetic || ai && ai.phonetic || "" : "";
  const hasSplitPhonetic = Boolean(uk || us);
  const posText = formatPos(local && local.pos || ai && ai.pos || "");
  const hasLocalMeaning = Boolean(local && local.found && local.meaning);
  const hasAiMeaning = Boolean(ai && ai.meaning);
  const isAiOnly = !hasLocalMeaning;
  const displayMeaning = hasLocalMeaning ? formatMeaning(local.meaning) : hasAiMeaning ? formatMeaning(ai.meaning) : lookup.highlightItem && lookup.highlightItem.zh ? formatMeaning(lookup.highlightItem.zh) : "";
  const canExplainContext = hasLocalMeaning && Boolean(lookup.context) && !lookup.showContextDetail && !hasAiMeaning;
  const playAccent = (accent, e) => {
    if (e) e.stopPropagation();
    playTts({
      key: `lookup-${accent || "def"}-${speechKeyBase}`,
      text: speechText,
      content: "word",
      accent,
      force: true
    });
  };
  const renderPhoneticBtn = (accent, label, ipa) => {
    const key = `lookup-${accent}-${speechKeyBase}`;
    const active = ttsState.activeKey === key;
    const status = active ? ttsState.status : "idle";
    const isPlaying = status === "playing";
    const isLoading = status === "loading";
    const isError = status === "error";
    return /* @__PURE__ */ import_react58.default.createElement(
      "button",
      {
        key: accent,
        type: "button",
        className: "eg-phonetic-btn" + (isPlaying ? " is-playing" : "") + (isError ? " is-error" : ""),
        title: isPlaying ? "停止发音" : `朗读${label}发音`,
        "aria-label": isPlaying ? "停止发音" : `朗读${label}发音`,
        "aria-pressed": isPlaying ? "true" : "false",
        onClick: (e) => playAccent(accent, e)
      },
      /* @__PURE__ */ import_react58.default.createElement("span", { className: "eg-phonetic-tag" }, label),
      /* @__PURE__ */ import_react58.default.createElement("span", { className: "eg-phonetic-ipa" }, "/", ipa, "/"),
      isLoading ? /* @__PURE__ */ import_react58.default.createElement("span", { className: "eg-spin eg-spk-spin", "aria-hidden": "true" }) : /* @__PURE__ */ import_react58.default.createElement(SpeakIcon, { status, muted: !ttsEnabled, size: 11.5 })
    );
  };
  return /* @__PURE__ */ import_react58.default.createElement(
    "div",
    {
      ref: popRef,
      className: "eg-lpop" + (pos ? " is-placed is-" + pos.placement : ""),
      style: pos ? { left: pos.left + "px", top: pos.top + "px", width: pos.width + "px" } : void 0,
      role: "dialog",
      "aria-label": "查词释义",
      "data-nodrag": "true",
      onMouseDown: (e) => e.stopPropagation(),
      onMouseUp: (e) => e.stopPropagation()
    },
    /* @__PURE__ */ import_react58.default.createElement("span", { className: "eg-lpop-arrow", style: pos ? { left: pos.arrowX + "px" } : void 0, "aria-hidden": "true" }),
    /* @__PURE__ */ import_react58.default.createElement("div", { className: "eg-lpop-head" }, /* @__PURE__ */ import_react58.default.createElement("div", { className: "eg-lpop-word-wrap" }, /* @__PURE__ */ import_react58.default.createElement("span", { className: "eg-lpop-word" }, lookup.text), lemmaFrom && lemmaFrom.toLowerCase() !== lookup.text.toLowerCase() ? /* @__PURE__ */ import_react58.default.createElement("span", { className: "eg-lpop-lemma", title: `词形还原：${lemmaFrom}` }, "→ ", lemmaFrom) : null), /* @__PURE__ */ import_react58.default.createElement("div", { className: "eg-lpop-actions" }, ttsEnabled && !hasSplitPhonetic ? /* @__PURE__ */ import_react58.default.createElement(
      SpeakButton,
      {
        speakKey: `lookup-def-${speechKeyBase}`,
        text: speechText,
        content: "word",
        variant: "mini",
        title: "朗读",
        ariaLabel: "朗读"
      }
    ) : null, /* @__PURE__ */ import_react58.default.createElement(
      "button",
      {
        type: "button",
        className: "eg-lpop-close",
        title: "关闭 (Esc)",
        "aria-label": "关闭查词卡",
        onClick: (e) => {
          e.stopPropagation();
          onClose({ stopAudio: true });
        }
      },
      "×"
    ))),
    hasSplitPhonetic || singlePhonetic ? /* @__PURE__ */ import_react58.default.createElement("div", { className: "eg-lpop-phonetics" }, uk ? renderPhoneticBtn("uk", "英", uk) : null, us ? renderPhoneticBtn("us", "美", us) : null, !hasSplitPhonetic && singlePhonetic ? renderPhoneticBtn("", "", singlePhonetic) : null) : null,
    posText || isAiOnly && hasAiMeaning ? /* @__PURE__ */ import_react58.default.createElement("div", { className: "eg-lpop-meta" }, posText ? /* @__PURE__ */ import_react58.default.createElement("span", { className: "eg-lpop-pos" }, posText) : null, isAiOnly && hasAiMeaning ? /* @__PURE__ */ import_react58.default.createElement("span", { className: "eg-lpop-src" }, "语境") : null) : null,
    /* @__PURE__ */ import_react58.default.createElement("div", { className: "eg-lpop-body" }, displayMeaning ? /* @__PURE__ */ import_react58.default.createElement("div", { className: "eg-lpop-meaning" }, displayMeaning) : null, lookup.loadingLocal && !displayMeaning ? /* @__PURE__ */ import_react58.default.createElement("div", { className: "eg-lpop-status" }, /* @__PURE__ */ import_react58.default.createElement("span", { className: "eg-spin" }), "查询中…") : null, !hasLocalMeaning && lookup.aiLoading ? /* @__PURE__ */ import_react58.default.createElement("div", { className: "eg-lpop-status" }, /* @__PURE__ */ import_react58.default.createElement("span", { className: "eg-spin" }), displayMeaning ? "语境解析中…" : "结合语境解析中…") : null, !hasLocalMeaning && !lookup.aiLoading && lookup.aiError ? /* @__PURE__ */ import_react58.default.createElement("div", { className: "eg-lpop-err" }, /* @__PURE__ */ import_react58.default.createElement("span", null, lookup.aiError), /* @__PURE__ */ import_react58.default.createElement("button", { type: "button", className: "eg-lpop-link", onClick: onRetry }, "重试")) : null, !hasLocalMeaning && lookup.localError ? /* @__PURE__ */ import_react58.default.createElement("div", { className: "eg-lpop-err" }, /* @__PURE__ */ import_react58.default.createElement("span", null, lookup.localError), /* @__PURE__ */ import_react58.default.createElement("button", { type: "button", className: "eg-lpop-link", onClick: onRetry }, "重试")) : null, !hasLocalMeaning && !lookup.loadingLocal && !lookup.aiLoading && !lookup.aiError && !lookup.localError && !displayMeaning ? /* @__PURE__ */ import_react58.default.createElement("div", { className: "eg-lpop-empty" }, "未找到释义") : null, !hasLocalMeaning && hasAiMeaning && ai.contextNote ? /* @__PURE__ */ import_react58.default.createElement("div", { className: "eg-lpop-note" }, ai.contextNote) : null),
    canExplainContext ? /* @__PURE__ */ import_react58.default.createElement("div", { className: "eg-lpop-foot" }, /* @__PURE__ */ import_react58.default.createElement("button", { type: "button", className: "eg-lpop-ctx-btn", onClick: () => onExplainContext() }, "结合语境解析")) : null,
    hasLocalMeaning && lookup.showContextDetail ? /* @__PURE__ */ import_react58.default.createElement("div", { className: "eg-lpop-ctx" }, lookup.aiLoading ? /* @__PURE__ */ import_react58.default.createElement("div", { className: "eg-lpop-status" }, /* @__PURE__ */ import_react58.default.createElement("span", { className: "eg-spin" }), "语境解析中…") : lookup.aiError ? /* @__PURE__ */ import_react58.default.createElement("div", { className: "eg-lpop-err" }, /* @__PURE__ */ import_react58.default.createElement("span", null, lookup.aiError), /* @__PURE__ */ import_react58.default.createElement("button", { type: "button", className: "eg-lpop-link", onClick: () => onExplainContext({ force: true }) }, "重试")) : ai ? /* @__PURE__ */ import_react58.default.createElement(import_react58.default.Fragment, null, ai.meaning ? /* @__PURE__ */ import_react58.default.createElement("div", { className: "eg-lpop-ctx-meaning" }, "语境：", formatMeaning(ai.meaning)) : null, ai.contextNote ? /* @__PURE__ */ import_react58.default.createElement("div", { className: "eg-lpop-note" }, ai.contextNote) : null) : null) : null
  );
}

// src/client/shell/EnglishGymBoard.jsx
var PHRASE_MODE_KEY = "eg-phrase-mode";
function readInitialPhraseMode() {
  try {
    const saved = typeof localStorage !== "undefined" ? localStorage.getItem(PHRASE_MODE_KEY) : "";
    return saved === "context" ? "context" : "chunk";
  } catch {
    return "chunk";
  }
}
var TABS = [
  { id: "word", label: "单词训练" },
  { id: "drill", label: "短语训练" },
  { id: "coach", label: "口语伴随" },
  { id: "report", label: "今日文章" },
  { id: "dashboard", label: "看板" },
  { id: "settings", label: "设置" }
];
function EnglishGymBoard() {
  useStyle();
  const {
    open,
    burst,
    wordModeRequest,
    openCoachRequest,
    openWeeklyRequest,
    sessionId,
    wordBankRev,
    reviewCount,
    liveCoachOn,
    coachUnread,
    coachAnalyzing,
    weeklyUnread,
    weeklyGenerating,
    ttsEnabled,
    wordBankId
  } = useSharedSelector(
    (s) => ({
      open: s.open,
      burst: s.burst || 0,
      wordModeRequest: s.wordModeRequest,
      openCoachRequest: s.openCoachRequest,
      openWeeklyRequest: s.openWeeklyRequest,
      sessionId: s.sessionId,
      wordBankRev: s.wordBankRev,
      reviewCount: Number(s.stats && s.stats.reviewCount) || 0,
      liveCoachOn: Boolean(s.settings && s.settings.liveCoach),
      coachUnread: Number(s.coach && s.coach.unread) || 0,
      coachAnalyzing: Boolean(s.coach && s.coach.analyzing),
      weeklyUnread: Number(s.weekly && s.weekly.unread) || 0,
      weeklyGenerating: Boolean(s.weekly && s.weekly.generating),
      ttsEnabled: !(s.settings && s.settings.ttsEnabled === false),
      wordBankId: s.settings && s.settings.wordBankId || ""
    }),
    shallowEqual
  );
  const ttsState = useTtsState();
  const [tab, setTab] = (0, import_react59.useState)("word");
  const [phraseMode, setPhraseModeState] = (0, import_react59.useState)(readInitialPhraseMode);
  const [mounted, setMounted] = (0, import_react59.useState)(open);
  const [closing, setClosing] = (0, import_react59.useState)(false);
  const tabsRef = (0, import_react59.useRef)(null);
  const tabRefs = (0, import_react59.useRef)({});
  const panelRef = (0, import_react59.useRef)(null);
  const bodyRef = (0, import_react59.useRef)(null);
  const prevTabRef = (0, import_react59.useRef)(tab);
  const tabDirRef = (0, import_react59.useRef)("none");
  const [slider, setSlider] = (0, import_react59.useState)({ left: 0, width: 0, ready: false });
  const [confettiKey, setConfettiKey] = (0, import_react59.useState)(0);
  const lastBurstRef = (0, import_react59.useRef)(burst);
  const lastWordReqTickRef = (0, import_react59.useRef)(0);
  const lastCoachReqTickRef = (0, import_react59.useRef)(0);
  const lastWeeklyReqTickRef = (0, import_react59.useRef)(0);
  const settingsLoadedRef = (0, import_react59.useRef)(false);
  const selectTab = (0, import_react59.useCallback)((nextId) => {
    stopTts();
    const prevIdx = TABS.findIndex((item) => item.id === prevTabRef.current);
    const nextIdx = TABS.findIndex((item) => item.id === nextId);
    tabDirRef.current = prevIdx >= 0 && nextIdx >= 0 && prevIdx !== nextIdx ? nextIdx > prevIdx ? "next" : "prev" : "none";
    prevTabRef.current = nextId;
    setTab(nextId);
  }, []);
  const toggleMute = (0, import_react59.useCallback)(
    (e) => {
      if (e && e.detail > 0 && e.currentTarget) e.currentTarget.blur();
      const next = !ttsEnabled;
      if (!next) stopTts();
      store.setSettings({ ttsEnabled: next });
      api("/settings", {
        method: "POST",
        body: JSON.stringify({ ttsEnabled: next })
      }).catch(() => {
      });
    },
    [ttsEnabled]
  );
  const {
    geom,
    dragging,
    resizing,
    onPanelDown,
    onPanelMove,
    onPanelUp,
    onResizeDown,
    onResizeMove,
    onResizeUp
  } = useBoardGeom(open);
  const tabsFade = useScrollFade(
    tabsRef,
    [mounted, geom.w, reviewCount, liveCoachOn, coachUnread, coachAnalyzing, weeklyUnread, weeklyGenerating],
    "x"
  );
  const drill = usePhraseDrill({ open, active: tab === "drill" && phraseMode === "context" });
  const chunkDrill = usePhraseChunk({ open, active: tab === "drill" && phraseMode === "chunk" });
  const dailyReport = useReport({ open, active: tab === "report" });
  const { lookup, openLookup, closeLookup, explainInContext, retryLookup } = useLookup({
    open,
    mounted,
    tab,
    bankRev: wordBankRev,
    panelRef,
    bodyRef,
    bankId: wordBankId
  });
  const switchPhraseMode = (0, import_react59.useCallback)((nextMode) => {
    const normalized = nextMode === "context" ? "context" : "chunk";
    if (normalized === phraseMode) return;
    stopTts();
    setPhraseModeState(normalized);
    try {
      if (typeof localStorage !== "undefined") localStorage.setItem(PHRASE_MODE_KEY, normalized);
    } catch {
    }
  }, [phraseMode]);
  (0, import_react59.useEffect)(() => {
    if (open) {
      setMounted(true);
      setClosing(false);
      return void 0;
    }
    stopTts();
    if (!mounted) return void 0;
    if (prefersReducedMotion()) {
      setMounted(false);
      setClosing(false);
      return void 0;
    }
    setClosing(true);
    const timer = setTimeout(() => {
      setMounted(false);
      setClosing(false);
    }, 145);
    return () => clearTimeout(timer);
  }, [open, mounted]);
  useIsoLayoutEffect(() => {
    if (!mounted) return void 0;
    const measure = () => {
      const el = tabRefs.current && tabRefs.current[tab];
      if (!el) return;
      const pad = Math.min(5, Math.floor(el.offsetWidth * 0.16));
      const left = el.offsetLeft + pad;
      const width = Math.max(14, el.offsetWidth - pad * 2);
      setSlider((prev) => prev.ready && prev.left === left && prev.width === width ? prev : { left, width, ready: true });
    };
    measure();
    const raf = typeof requestAnimationFrame === "function" ? requestAnimationFrame(measure) : 0;
    let ro = null;
    if (typeof ResizeObserver === "function" && tabsRef.current) {
      ro = new ResizeObserver(measure);
      ro.observe(tabsRef.current);
    }
    return () => {
      if (raf && typeof cancelAnimationFrame === "function") cancelAnimationFrame(raf);
      if (ro) ro.disconnect();
    };
  }, [tab, mounted, geom.w, reviewCount, liveCoachOn, coachUnread, coachAnalyzing, weeklyUnread, weeklyGenerating]);
  useIsoLayoutEffect(() => {
    if (bodyRef.current) bodyRef.current.scrollTop = 0;
  }, [tab]);
  (0, import_react59.useEffect)(() => {
    if (!open || settingsLoadedRef.current) return;
    settingsLoadedRef.current = true;
    api("/settings").then((result) => store.setSettings(result.settings)).catch(() => {
      settingsLoadedRef.current = false;
    });
  }, [open]);
  (0, import_react59.useEffect)(() => {
    if (!burst || burst === lastBurstRef.current) return;
    lastBurstRef.current = burst;
    setConfettiKey(burst);
    const timer = setTimeout(() => setConfettiKey(0), 1400);
    return () => clearTimeout(timer);
  }, [burst]);
  (0, import_react59.useEffect)(() => {
    const req = wordModeRequest;
    if (!req || !req.tick || req.tick === lastWordReqTickRef.current) return;
    lastWordReqTickRef.current = req.tick;
    selectTab("word");
  }, [wordModeRequest, selectTab]);
  (0, import_react59.useEffect)(() => {
    const req = openCoachRequest;
    if (!req || !req.tick || req.tick === lastCoachReqTickRef.current) return;
    lastCoachReqTickRef.current = req.tick;
    selectTab("coach");
  }, [openCoachRequest, selectTab]);
  (0, import_react59.useEffect)(() => {
    const req = openWeeklyRequest;
    if (!req || !req.tick || req.tick === lastWeeklyReqTickRef.current) return;
    lastWeeklyReqTickRef.current = req.tick;
    selectTab("dashboard");
  }, [openWeeklyRequest, selectTab]);
  (0, import_react59.useEffect)(() => {
    if (open || !store.stats) refreshStats();
  }, [open]);
  (0, import_react59.useEffect)(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.isComposing || e.keyCode === 229) return;
      if (e.key === "Escape" && !e.defaultPrevented) store.setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);
  if (!mounted) return null;
  return /* @__PURE__ */ import_react59.default.createElement(
    "div",
    {
      ref: panelRef,
      className: "eg-panel" + (closing ? " is-closing" : "") + (dragging ? " is-dragging" : "") + (resizing ? " is-resizing" : ""),
      role: "dialog",
      "aria-label": "English Gym",
      style: { left: geom.x, top: geom.y, width: geom.w, height: geom.h },
      onPointerDown: onPanelDown,
      onPointerMove: onPanelMove,
      onPointerUp: onPanelUp,
      onPointerCancel: onPanelUp
    },
    /* @__PURE__ */ import_react59.default.createElement("div", { className: "eg-head" }, /* @__PURE__ */ import_react59.default.createElement("span", { className: "eg-grip", "aria-hidden": "true" }, "⠿"), /* @__PURE__ */ import_react59.default.createElement(
      "div",
      {
        ref: tabsRef,
        className: "eg-tabs" + (slider.ready ? " has-slider" : "") + (tabsFade.left ? " has-fade-left" : "") + (tabsFade.right ? " has-fade-right" : "")
      },
      TABS.map((t) => /* @__PURE__ */ import_react59.default.createElement(
        "button",
        {
          key: t.id,
          ref: (el) => {
            tabRefs.current[t.id] = el;
          },
          className: "eg-tab" + (tab === t.id ? " active" : ""),
          onClick: () => selectTab(t.id)
        },
        /* @__PURE__ */ import_react59.default.createElement("span", null, t.label),
        t.id === "word" && reviewCount > 0 ? /* @__PURE__ */ import_react59.default.createElement("span", { className: "eg-tab-badge", "aria-label": "待复习 " + reviewCount + " 词" }, reviewCount > 99 ? "99+" : reviewCount) : null,
        t.id === "coach" && liveCoachOn && (coachAnalyzing || coachUnread > 0) ? /* @__PURE__ */ import_react59.default.createElement("i", { className: "eg-tab-dot" + (coachAnalyzing ? " is-pulse" : ""), "aria-hidden": "true" }) : null,
        t.id === "dashboard" && (weeklyGenerating || weeklyUnread > 0) ? /* @__PURE__ */ import_react59.default.createElement("i", { className: "eg-tab-dot" + (weeklyGenerating ? " is-pulse" : ""), "aria-hidden": "true" }) : null
      )),
      slider.ready ? /* @__PURE__ */ import_react59.default.createElement(
        "span",
        {
          className: "eg-tab-indicator",
          "aria-hidden": "true",
          style: { transform: "translateX(" + slider.left + "px)", width: slider.width + "px" }
        }
      ) : null
    ), /* @__PURE__ */ import_react59.default.createElement("div", { className: "eg-head-right" }, /* @__PURE__ */ import_react59.default.createElement(
      "button",
      {
        type: "button",
        className: "eg-head-mute" + (ttsEnabled ? "" : " is-muted"),
        onClick: toggleMute,
        "aria-pressed": !ttsEnabled ? "true" : "false",
        "aria-label": ttsEnabled ? "静音（关闭语音朗读）" : "开启语音朗读",
        title: ttsEnabled ? "点击静音（关闭语音朗读）" : "已静音，点击恢复语音朗读"
      },
      /* @__PURE__ */ import_react59.default.createElement(
        SpeakIcon,
        {
          muted: !ttsEnabled,
          status: ttsEnabled && ttsState.status === "playing" ? "playing" : "idle",
          size: 14
        }
      )
    ), /* @__PURE__ */ import_react59.default.createElement("button", { className: "eg-close", onClick: () => store.setOpen(false), title: "收起" }, "✕"))),
    /* @__PURE__ */ import_react59.default.createElement("div", { className: "eg-body", ref: bodyRef }, /* @__PURE__ */ import_react59.default.createElement("div", { className: "eg-view", key: tab, "data-dir": tabDirRef.current }, tab === "drill" ? /* @__PURE__ */ import_react59.default.createElement("div", { className: "eg-drill" }, /* @__PURE__ */ import_react59.default.createElement(
      PhraseModeBar,
      {
        mode: phraseMode,
        onSwitchMode: switchPhraseMode
      }
    ), phraseMode === "chunk" ? /* @__PURE__ */ import_react59.default.createElement(
      PhraseChunkView,
      {
        chunkDrill,
        open,
        active: tab === "drill" && phraseMode === "chunk"
      }
    ) : /* @__PURE__ */ import_react59.default.createElement(
      PhraseView,
      {
        key: drill.card ? drill.card.turnKey || drill.card.id : drill.feedback ? "fb" : "loading",
        open,
        card: drill.card,
        answer: drill.answer,
        setAnswer: drill.setAnswer,
        submittedAnswer: drill.submittedAnswer,
        feedback: drill.feedback,
        attempt: drill.attempt,
        prevScore: drill.prevScore,
        retryFocusTick: drill.retryFocusTick,
        busy: drill.busy,
        streaming: drill.streaming,
        error: drill.error,
        onSubmit: drill.submit,
        onRetry: drill.retry,
        onNext: drill.next
      }
    )) : tab === "word" ? /* @__PURE__ */ import_react59.default.createElement(WordView, { key: "word", open, bankRev: wordBankRev }) : tab === "coach" ? /* @__PURE__ */ import_react59.default.createElement(CoachView, { open, active: tab === "coach", sessionId }) : tab === "report" ? /* @__PURE__ */ import_react59.default.createElement(
      ReportView,
      {
        report: dailyReport.report,
        loading: dailyReport.loading,
        enriching: dailyReport.enriching,
        enrichError: dailyReport.enrichError,
        error: dailyReport.error,
        activeTermId: lookup && lookup.highlightItem ? lookup.highlightItem.word : null,
        onWordLookup: openLookup,
        onRefresh: () => dailyReport.refresh(true),
        onRetryEnrich: dailyReport.retryEnrich
      }
    ) : tab === "dashboard" ? /* @__PURE__ */ import_react59.default.createElement(DashboardView, { key: "dashboard", open, active: tab === "dashboard" }) : /* @__PURE__ */ import_react59.default.createElement(
      SettingsView,
      {
        onPhraseConfigChange: drill.reset,
        onReportConfigChange: dailyReport.invalidate,
        onOpenWeekly: () => store.openWeekly(),
        onWordBankChange: () => {
          store.notifyWordBankChanged();
          drill.reset();
          dailyReport.invalidate();
        },
        onDataCleared: ({ range, clearMemory } = {}) => {
          store.notifyDataCleared();
          invalidateDashboardCache();
          store.bumpCoachRev();
          store.bumpWeeklyRev();
          if (clearMemory || range === "all") {
            store.notifyWordBankChanged();
            chunkDrill.reset();
          }
          if (range === "all") {
            drill.reset();
            dailyReport.invalidate();
          }
          refreshStats();
        },
        onTopicChange: () => {
          drill.reset();
          dailyReport.invalidate();
        }
      }
    ))),
    /* @__PURE__ */ import_react59.default.createElement(
      LookupPopover,
      {
        lookup,
        panelRef,
        bodyRef,
        onClose: closeLookup,
        onExplainContext: explainInContext,
        onRetry: retryLookup
      }
    ),
    confettiKey ? /* @__PURE__ */ import_react59.default.createElement(Confetti, { key: confettiKey }) : null,
    /* @__PURE__ */ import_react59.default.createElement(
      "div",
      {
        className: "eg-resize",
        onPointerDown: onResizeDown,
        onPointerMove: onResizeMove,
        onPointerUp: onResizeUp,
        onPointerCancel: onResizeUp,
        title: "拖动缩放"
      }
    )
  );
}

// src/client/index.js
var inject = ["slots"];
function apply(ctx) {
  ctx.slots.inject(
    "conversation.composer.dock",
    () => ctx.slots.register(
      { name: "conversation.composer.dock", id: "dsh-english-gym.pill", order: 20 },
      EnglishGymPill
    )
  );
  ctx.slots.inject(
    "shell.overlay",
    () => ctx.slots.register(
      { name: "shell.overlay", id: "dsh-english-gym.board", order: 20 },
      EnglishGymBoard
    )
  );
}
    return module.exports;
  },
});
