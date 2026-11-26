import { AnimatePresence, LazyMotion, domAnimation, m, animate, useMotionTemplate, useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react'
import { ArrowRightIcon, ArrowUpRightIcon, MoonIcon, SunIcon } from 'lucide-react'
import { Fragment, useCallback, useEffect, useId, useMemo, useRef, useState, type CSSProperties, type SVGProps } from 'react'

const BLOCK_CSS = String.raw`[data-slot='elias'],.ea-hero{--ea-ease:cubic-bezier(0.16,1,0.3,1);--color-ea-page:#f6f4f0;--color-ea-accent:#ff4829;--color-ea-ink:#171412;--color-ea-muted:#77716e;--color-ea-paper:#efe9df;--color-ea-sheet:#fbf9f5;--color-ea-border:rgb(23 20 18/.16);--color-ea-cta-border:rgb(23 20 18/.4);--color-ea-env-body:#e6dccb;--color-ea-env-side:#ece3d4;--color-ea-env-bottom:#f4eee4;--color-ea-env-flap-a:#ddd0bb;--color-ea-env-flap-b:#e3d7c4;--font-ea-display:'Inter',ui-sans-serif,system-ui,sans-serif;--font-ea-sans:'Figtree',ui-sans-serif,system-ui,sans-serif;--font-ea-mono:'IBM Plex Mono',ui-monospace,'Courier New',monospace;transition:background-color .55s var(--ea-ease),color .55s var(--ea-ease)}

[data-slot='elias'][data-theme='dark'],[data-slot='elias'][data-theme='dark'] .ea-hero{--color-ea-page:#141210;--color-ea-accent:#ff5436;--color-ea-ink:#f6f4f0;--color-ea-muted:#a39d97;--color-ea-paper:#201d1a;--color-ea-sheet:#1c1916;--color-ea-border:rgb(246 244 240/.14);--color-ea-cta-border:rgb(246 244 240/.36);--color-ea-env-body:#2c2722;--color-ea-env-side:#332d27;--color-ea-env-bottom:#3a332c;--color-ea-env-flap-a:#24201c;--color-ea-env-flap-b:#2d2823}

@layer utilities{.bg-ea-page{background-color:var(--color-ea-page)}.bg-ea-ink{background-color:var(--color-ea-ink)}.bg-ea-accent{background-color:var(--color-ea-accent)}.text-ea-page{color:var(--color-ea-page)}.text-ea-page\/70{color:color-mix(in oklab,var(--color-ea-page) 70%,transparent)}.text-ea-ink{color:var(--color-ea-ink)}.text-ea-accent{color:var(--color-ea-accent)}.text-ea-muted{color:var(--color-ea-muted)}.border-ea-accent{border-color:var(--color-ea-accent)}.ring-ea-page{--tw-ring-color:var(--color-ea-page)}.font-ea-display{font-family:var(--font-ea-display)}.font-ea-sans{font-family:var(--font-ea-sans)}.font-ea-mono{font-family:var(--font-ea-mono)}}

.ea-hero{--ea-gutter:16px;--ea-nav-h:84px;--ea-w:min(100cqw - 2 * var(--ea-gutter),1440px);container-type:inline-size;min-height:100svh;overflow:clip}

@media (min-width:640px){.ea-hero{--ea-gutter:24px}}

@media (min-width:1024px){.ea-hero{--ea-gutter:40px}}

.ea-wrap{width:var(--ea-w);margin-inline:auto}

.ea-nav{container-type:inline-size;display:grid;grid-template-columns:repeat(4,auto);justify-content:space-between;align-items:center;row-gap:6px;padding-block:14px 6px}

.ea-nav-logo{grid-row:1;grid-column:1/-1;justify-self:center;font-size:26px}

.ea-nav-cta{grid-row:1;grid-column:1/-1;justify-self:end}

.ea-theme-btn{display:grid;place-items:center;width:40px;height:40px;border-radius:999px;border:1px solid var(--color-ea-cta-border);color:var(--color-ea-ink);background:transparent;transition:background-color .35s var(--ea-ease),color .35s var(--ea-ease),border-color .35s var(--ea-ease),transform .3s var(--ea-ease)}

.ea-theme-btn:hover{background:var(--color-ea-ink);color:var(--color-ea-page);border-color:var(--color-ea-ink);transform:scale(1.05)}

.ea-theme-btn:focus-visible{outline:2px solid var(--color-ea-accent);outline-offset:3px}

.ea-nav-left,.ea-nav-right{display:contents;white-space:nowrap}

.ea-nav-left>li,.ea-nav-right>li{grid-row:2}

@media (max-width:1023px){.ea-nav-cta .ea-cta{gap:0;padding:4px;height:40px}.ea-nav-cta .ea-cta-mark{--ea-cta-mark:30px}.ea-nav-cta .ea-cta-label{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}}

.ea-nav-status{display:none}

.ea-roll{position:relative;display:inline-block;overflow:hidden;line-height:1.25}

.ea-roll>span{display:block;transition:transform .5s var(--ea-ease)}

.ea-roll>span+span{position:absolute;inset:0;transform:translateY(100%)}

@media (hover:hover){.ea-nav-link:hover .ea-roll>span:first-child{transform:translateY(-100%)}.ea-nav-link:hover .ea-roll>span+span{transform:translateY(0)}}

.ea-nav-link{font-size:clamp(12px,3.2vw,13px);letter-spacing:.06em}

.ea-nav-link[aria-current='page']::before{content:'';width:6px;height:6px;border-radius:50%;background:currentColor}

@media (min-width:640px){.ea-nav{--ea-nav-u:calc(100cqw / 1280);--ea-nav-gap:clamp(16px,2.6vw,28px);grid-template-columns:1fr auto 1fr;grid-template-areas:'left logo right';justify-content:normal;height:var(--ea-nav-h);padding-block:0}.ea-nav-logo{grid-area:logo;font-size:clamp(26px,29 * var(--ea-nav-u),32px)}.ea-nav-left,.ea-nav-right{display:flex}.ea-nav-left{grid-area:left;justify-self:end;gap:var(--ea-nav-gap);margin-right:var(--ea-nav-gap)}.ea-nav-right{grid-area:right;justify-self:start;gap:var(--ea-nav-gap);margin-left:var(--ea-nav-gap)}.ea-nav-cta{grid-area:right}.ea-nav-link{font-size:clamp(13px,14 * var(--ea-nav-u),15px)}}

@media (min-width:1024px){.ea-nav{--ea-nav-gap:clamp(32px,56 * var(--ea-nav-u),76px)}}

@media (min-width:1280px){.ea-nav-status{grid-area:left;justify-self:start;display:inline-flex;align-items:center;gap:8px;color:var(--color-ea-muted);font-size:11px;font-weight:600;letter-spacing:.18em;text-transform:uppercase;white-space:nowrap}.ea-nav-status-dot{position:relative;width:7px;height:7px;margin-right:2px;border-radius:50%;background:var(--color-ea-accent)}.ea-nav-status-dot::after{content:'';position:absolute;inset:0;border-radius:50%;background:var(--color-ea-accent);animation:ea-breathe 2.4s var(--ea-ease) infinite}}

.ea-cta{--ea-cta-mark:34px;position:relative;isolation:isolate;display:inline-flex;align-items:center;gap:14px;height:44px;padding-inline:20px 5px;overflow:hidden;border:1px solid var(--color-ea-cta-border);border-radius:999px;color:var(--color-ea-ink);font-size:12.5px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;white-space:nowrap;transition:color .4s var(--ea-ease),border-color .4s var(--ea-ease)}

.ea-cta::before{content:'';position:absolute;z-index:-1;top:50%;right:calc(5px + var(--ea-cta-mark) / 2);width:var(--ea-cta-mark);height:var(--ea-cta-mark);margin:calc(var(--ea-cta-mark) / -2) calc(var(--ea-cta-mark) / -2) 0 0;border-radius:50%;background:var(--color-ea-ink);transform:scale(0);transition:transform .65s var(--ea-ease)}

.ea-cta-mark{position:relative;display:grid;place-items:center;width:var(--ea-cta-mark);height:var(--ea-cta-mark);overflow:hidden;border-radius:50%;background:var(--color-ea-accent);color:#f6f4f0;transition:transform .4s var(--ea-ease)}

.ea-cta-arrow{position:absolute;width:44%;height:44%;transition:transform .5s var(--ea-ease)}

.ea-cta-arrow-in{transform:translateX(-160%)}

.ea-cta-diagonal .ea-cta-arrow-in{transform:translate(-160%,160%)}

.ea-cta:disabled{opacity:.4}

@media (hover:hover){.ea-cta:not(:disabled):hover{border-color:var(--color-ea-ink);color:var(--color-ea-page)}.ea-cta:not(:disabled):hover::before{transform:scale(14)}.ea-cta:not(:disabled):hover .ea-cta-mark{transform:scale(1.06)}.ea-cta:not(:disabled):hover .ea-cta-arrow-out{transform:translateX(160%)}.ea-cta-diagonal:not(:disabled):hover .ea-cta-arrow-out{transform:translate(160%,-160%)}.ea-cta:not(:disabled):hover .ea-cta-arrow-in{transform:translate(0,0)}}

.ea-cta:focus-visible{border-color:var(--color-ea-ink);color:var(--color-ea-page);outline:2px solid var(--color-ea-accent);outline-offset:3px}

.ea-cta:focus-visible::before{transform:scale(14)}

.ea-stage{padding-block:12px 44px}

.ea-canvas{display:grid;grid-template-columns:minmax(0,1fr);grid-template-areas:'figure' 'intro' 'book' 'pad' 'socials';row-gap:36px}

.ea-figure{grid-area:figure;position:relative;container-type:inline-size}

.ea-layer{display:contents}

.ea-ink-first,.ea-ink-last{color:var(--color-ea-accent);filter:url(#ea-ink-outline)}

.ea-ink-last{color:var(--color-ea-ink)}

.ea-ink-portrait{filter:url(#ea-ink-duotone)}

.ea-name{position:relative;display:flex;flex-direction:column;line-height:.8;--ea-mask-top:.015em;--ea-mask-bottom:.015em}

.ea-name-first,.ea-name-last{letter-spacing:.02em}

.ea-letter-mask{clip-path:inset(var(--ea-mask-top) -.25em var(--ea-mask-bottom) -.25em)}

.ea-name-first{font-size:27.4cqw;margin-left:-.039em}

.ea-name-last{align-self:flex-end;font-size:22.3cqw;margin-right:-.05em}

.ea-figure::after{content:'';display:block;width:64cqw;height:60cqw;margin:3cqw 0 0 auto;border-radius:10px 10px 0 0;background:var(--color-ea-paper);transition:background-color .55s var(--ea-ease)}

.ea-portrait{position:absolute;z-index:1;top:9cqw;left:-3cqw;height:calc(100% - 9cqw);width:auto;max-width:none;pointer-events:none}

.ea-intro{grid-area:intro}

.ea-intro-roles{display:flex;flex-wrap:wrap;gap:.75em;font-size:11px;letter-spacing:.2em;margin-bottom:14px}

.ea-intro-headline{font-size:clamp(22px,6vw,26px);line-height:1.14;letter-spacing:-.01em;margin-bottom:22px}

.ea-intro-rule{width:52px;height:2px;margin-bottom:22px}

.ea-intro-description{max-width:320px;font-size:15px;line-height:1.55}

.ea-book{grid-area:book}

.ea-book-frame{position:relative;aspect-ratio:324/207;border-radius:10px;background:var(--color-ea-paper);container-type:size;transition:background-color .55s var(--ea-ease)}

.ea-book-caption{margin-top:12px}

.ea-socials{grid-area:socials}

@media (min-width:640px){.ea-canvas{grid-template-columns:minmax(0,1fr) minmax(0,1fr);grid-template-areas:'figure figure' 'intro book' 'pad pad' 'socials socials';column-gap:32px}.ea-figure::after{height:48cqw}}

.ea-pad{grid-area:pad;position:relative}

.ea-pad-inner{display:flex;flex-direction:column;height:100%;min-height:320px}

.ea-letter-sheet,.ea-letter-envelope-view{position:relative;display:flex;flex:1;flex-direction:column}

.ea-letter-sheet{padding:24px 22px 18px;border-radius:4px;background:var(--color-ea-sheet);border:1px solid var(--color-ea-border);box-shadow:0 18px 40px -18px rgb(0 0 0/.35);transition:background-color .55s var(--ea-ease),border-color .55s var(--ea-ease)}

.ea-letter-eyebrow{padding-right:64px;color:var(--color-ea-muted);font-size:11px;font-weight:600;letter-spacing:.24em;text-transform:uppercase}

.ea-letter-stamp{position:absolute;top:14px;right:14px;display:grid;place-items:center;width:72px;height:72px;padding:0 0 0 .16em;border:2px solid var(--color-ea-accent);border-radius:50%;color:var(--color-ea-accent);font-size:10px;font-weight:700;line-height:1.3;text-align:center;letter-spacing:.16em;text-transform:uppercase;transform:rotate(12deg);opacity:.35;transition:transform .45s var(--ea-ease),background-color .3s,color .3s,opacity .4s}

.ea-letter-stamp.is-ready{opacity:1}

.ea-letter-stamp.is-pressed{background:var(--color-ea-accent);color:#f6f4f0;transform:rotate(0deg) scale(.86)}

.ea-letter-greeting{display:block;margin-top:20px;color:var(--color-ea-ink);font-family:var(--font-ea-mono);font-size:clamp(15px,4vw,17px)}

.ea-letter-field{flex:1;width:100%;min-height:84px;margin-top:4px;padding:0;border:0;background:transparent;color:var(--color-ea-ink);caret-color:var(--color-ea-accent);font-family:var(--font-ea-mono);font-size:clamp(15px,4vw,17px);line-height:1.65;resize:none;outline:none}

.ea-letter-read{white-space:pre-wrap}

.ea-letter-caret{display:inline-block;width:.55em;height:1.1em;margin-left:2px;background:var(--color-ea-accent);vertical-align:-.2em;animation:ea-caret 1s steps(2,jump-none) infinite}

@keyframes ea-caret{50%{opacity:0}}

.ea-letter-meta{margin-top:auto;color:var(--color-ea-muted);font-size:11px;font-weight:500;letter-spacing:.18em;text-transform:uppercase}

.ea-letter-envelope-view{align-items:center;justify-content:center;gap:18px;text-align:center}

.ea-letter-envelope-view .ea-letter-eyebrow{padding-right:0}

.ea-envelope{position:relative;display:block;width:min(100%,320px);aspect-ratio:1.62;border-radius:6px;background:var(--color-ea-env-body);box-shadow:0 22px 40px -22px rgb(0 0 0/.5),0 2px 6px -2px rgb(0 0 0/.18);container-type:inline-size;perspective:900px}

.ea-envelope>span{position:absolute}

.ea-envelope-letter{inset:6% 7% auto;height:86%;border-radius:3px;background:repeating-linear-gradient(to bottom,transparent 0 9cqw,rgb(120 115 110/.25) 9cqw 9.6cqw) 12% 22%/62% 40% no-repeat,var(--color-ea-sheet);box-shadow:0 2px 6px rgb(0 0 0/.15)}

.ea-envelope-side{inset:0;border-radius:6px;background:var(--color-ea-env-side)}

.ea-envelope-left{clip-path:polygon(0 0,52% 56%,0 100%)}

.ea-envelope-right{clip-path:polygon(100% 0,48% 56%,100% 100%)}

.ea-envelope-bottom{inset:0;border-radius:6px;background:var(--color-ea-env-bottom);clip-path:polygon(0 100%,50% 47%,100% 100%)}

.ea-envelope-flap{inset:0 0 auto;height:60%;filter:drop-shadow(0 3px 3px rgb(0 0 0/.18));transform-origin:top center}

.ea-envelope-flap-shape{position:absolute;inset:0;border-radius:6px 6px 0 0;background:linear-gradient(to bottom,var(--color-ea-env-flap-a),var(--color-ea-env-flap-b));clip-path:polygon(0 0,100% 0,50% 100%)}

.ea-wax-seal{top:60%;left:50%;display:grid;place-items:center;width:17cqw;aspect-ratio:1;margin:-8.5cqw 0 0 -8.5cqw;border-radius:50%;background:radial-gradient(circle at 35% 30%,#ff7457,var(--color-ea-accent) 55%,#c9361c);box-shadow:0 3px 6px rgb(0 0 0/.3),inset 0 0 0 .9cqw rgb(255 255 255/.16);color:rgb(246 244 240/.92);font-size:7.5cqw;font-weight:900;line-height:1}

.ea-postmark{right:7%;bottom:9%;display:grid;place-items:center;align-content:center;width:23cqw;aspect-ratio:1;border:.5cqw solid var(--color-ea-accent);border-radius:50%;color:var(--color-ea-accent);font-size:2.6cqw;font-weight:700;line-height:1.35;letter-spacing:.16em;text-transform:uppercase;opacity:.88}

.ea-postmark::before{content:'';position:absolute;inset:7%;border:.25cqw solid currentColor;border-radius:50%}

.ea-postmark::after{content:'';position:absolute;top:30%;right:100%;width:26cqw;height:40%;background:repeating-linear-gradient(to bottom,currentColor 0 .4cqw,transparent .4cqw 2.2cqw);opacity:.7}

.ea-postmark-date{font-family:var(--font-ea-mono);font-weight:400;letter-spacing:.04em}

@media (min-width:1024px) and (min-aspect-ratio:5/4){

.ea-hero{display:grid;grid-template-rows:auto 1fr}

.ea-stage{position:relative;min-height:calc(var(--ea-w) * 621 / 1600 + 40px);padding:0}

.ea-canvas{--ea-u:max(min(100cqw / 1280,(100cqh - 40px) / 621),100cqw / 1600);--ea-slack:max(0px,100cqh - 685 * var(--ea-u));--ea-head:calc(55 * var(--ea-u));--ea-portrait-max:max(738 * var(--ea-u),640px);--ea-portrait-left:max(100cqw - 1070 * var(--ea-u),221px);--ea-top:max(10 * var(--ea-u) + var(--ea-slack) * .15,100cqh - var(--ea-portrait-max) - var(--ea-head));--ea-portrait-h:min(100cqh - var(--ea-top) - var(--ea-head),var(--ea-portrait-max));--ea-last-top:calc(var(--ea-top) + 242 * var(--ea-u));--ea-last-base:calc(var(--ea-top) + 406 * var(--ea-u));position:absolute;inset:0;display:block;container-type:size}

.ea-figure{display:contents}

.ea-layer{position:absolute;inset:0;display:block;pointer-events:none}

.ea-layer-name{z-index:0}

.ea-layer-portrait{z-index:2}

.ea-layer-base{--ea-spot:radial-gradient(circle var(--ea-spot-r,0px) at var(--ea-spot-x,0px) var(--ea-spot-y,0px),transparent calc(var(--ea-spot-r,0px) - 1px),#000 calc(var(--ea-spot-r,0px) + 1px));mask-image:var(--ea-spot);-webkit-mask-image:var(--ea-spot)}

.ea-layer-ink{--ea-spot:radial-gradient(circle var(--ea-spot-r,0px) at var(--ea-spot-x,0px) var(--ea-spot-y,0px),#000 calc(var(--ea-spot-r,0px) + 1px),transparent calc(var(--ea-spot-r,0px) + 2px));mask-image:var(--ea-spot);-webkit-mask-image:var(--ea-spot)}

.ea-name{--ea-mask-top:.115em;--ea-mask-bottom:.115em;position:static;display:block;line-height:1}

.ea-name-first,.ea-name-last{position:absolute;white-space:nowrap}

.ea-name-first{top:calc(var(--ea-top) - .136em);left:-.039em;margin:0;font-size:calc(302 * var(--ea-u))}

.ea-name-last{top:calc(var(--ea-last-top) - .136em);right:-.05em;margin:0;font-size:calc(225 * var(--ea-u))}

.ea-figure::after{display:none}

.ea-pad{position:absolute;z-index:1;top:calc(var(--ea-last-base) + 16 * var(--ea-u));left:calc(620 * var(--ea-u));width:calc(100% - 620 * var(--ea-u));height:calc(100% - var(--ea-last-base) - 16 * var(--ea-u))}

.ea-pad-inner{min-height:0;padding:calc(14 * var(--ea-u)) calc(18 * var(--ea-u)) 0 max(120 * var(--ea-u),var(--ea-portrait-left) + var(--ea-portrait-h) * 1072 / 1336 - 620 * var(--ea-u) + 14px + 24 * var(--ea-u))}

.ea-letter-sheet{padding:calc(24 * var(--ea-u)) calc(26 * var(--ea-u)) calc(18 * var(--ea-u));border-radius:4px 4px 0 0}

.ea-letter-eyebrow,.ea-letter-meta{font-size:max(10px,11 * var(--ea-u))}

.ea-letter-stamp{top:calc(16 * var(--ea-u));right:calc(18 * var(--ea-u));width:max(64px,78 * var(--ea-u));height:max(64px,78 * var(--ea-u));font-size:max(9px,10.5 * var(--ea-u))}

.ea-letter-greeting{margin-top:calc(22 * var(--ea-u));font-size:max(14px,18 * var(--ea-u))}

.ea-letter-field{min-height:0;font-size:max(14px,18 * var(--ea-u))}

.ea-envelope{width:min(100%,330 * var(--ea-u))}

.ea-portrait{z-index:2;top:calc(100% - var(--ea-portrait-h));left:var(--ea-portrait-left);height:var(--ea-portrait-h)}

.ea-intro{position:absolute;z-index:3;top:calc(var(--ea-last-top) + 44 * var(--ea-u));left:0;width:calc(250 * var(--ea-u))}

.ea-intro-roles{gap:.4em .55em;font-size:max(10px,11 * var(--ea-u));letter-spacing:.15em;margin-bottom:calc(18 * var(--ea-u))}

.ea-intro-headline{font-size:max(19px,26 * var(--ea-u));line-height:1.12;margin-bottom:calc(26 * var(--ea-u))}

.ea-intro-rule{width:calc(52 * var(--ea-u));margin-bottom:calc(26 * var(--ea-u))}

.ea-intro-description{max-width:calc(240 * var(--ea-u));font-size:max(14px,15.5 * var(--ea-u));line-height:1.6;text-wrap:pretty}

.ea-book{position:absolute;z-index:1;top:var(--ea-top);right:0;width:calc(344 * var(--ea-u))}

.ea-book-frame{border-radius:calc(12 * var(--ea-u));height:calc(200 * var(--ea-u));aspect-ratio:auto}

.ea-book-caption{gap:calc(10 * var(--ea-u));margin-top:calc(8 * var(--ea-u))}

.ea-book-label{font-size:max(12px,14 * var(--ea-u))}

.ea-book-topics{font-size:max(11px,12.5 * var(--ea-u))}

.ea-socials{position:absolute;z-index:3;font-size:max(13px,13 * var(--ea-u));top:max(var(--ea-last-top) + 44 * var(--ea-u) + max(305 * var(--ea-u),280px),100% - 78 * var(--ea-u) - 40px);left:0}

}

.ea-link{position:relative}

.ea-book-arrow .ea-cta-mark{--ea-cta-mark:clamp(22px,28 * var(--ea-u,1px),28px)}

@media (hover:hover){.ea-link::after{content:'';position:absolute;inset-inline:0;bottom:calc(50% - .95em);height:1px;background:currentColor;transform:scaleX(0);transform-origin:right;transition:transform .45s var(--ea-ease)}.ea-link:hover::after{transform:scaleX(1);transform-origin:left}.ea-book:hover .ea-book-arrow .ea-cta-arrow-out{transform:translate(160%,-160%)}.ea-book:hover .ea-book-arrow .ea-cta-arrow-in{transform:translate(0,0)}}

.ea-splash-name{width:min(88vw,130svh);max-height:70%;height:auto;overflow:visible}

@media (prefers-reduced-motion:reduce){.ea-splash{display:none}}

.ea-has-cursor,.ea-has-cursor *{cursor:none}

.ea-book-slot{position:absolute;inset:0;display:grid;place-items:center;transform-style:preserve-3d}

.ea-book-stage{position:absolute;inset:0;text-align:left;display:grid;place-items:center;perspective:900px}

.ea-book-shadow{position:absolute;bottom:9cqh;width:46cqh;height:7cqh;border-radius:50%;background:radial-gradient(closest-side,rgb(23 20 18/.35),transparent);filter:blur(4px)}

.ea-book-3d{--ea-book-depth:9cqh;position:relative;display:block;height:74cqh;aspect-ratio:.72;transform-style:preserve-3d}

.ea-book-3d>span{position:absolute}

.ea-book-back{display:block;inset:0;border-radius:2px 5px 5px 2px;background:color-mix(in srgb,var(--ea-cover,#171412) 78%,black);transform:translateZ(calc(var(--ea-book-depth)/-2))}

.ea-book-edge{display:block;top:2%;right:0;width:var(--ea-book-depth);height:96%;background:repeating-linear-gradient(to right,#f3eee6 0 1.5px,#ddd5c8 1.5px 2.5px);transform:translateX(50%) rotateY(90deg)}

.ea-book-spine{top:0;left:0;width:var(--ea-book-depth);height:100%;display:grid;place-items:center;overflow:hidden;background:var(--ea-spine,var(--color-ea-accent));transform:translateX(-50%) rotateY(-90deg)}

.ea-book-spine>span{color:var(--ea-cover-type,#171412);font-size:3.4cqh;font-weight:600;letter-spacing:.08em;text-transform:uppercase;white-space:nowrap;transform:rotate(90deg)}

.ea-book-page{inset:2% 3% 2% 0;display:flex;flex-direction:column;justify-content:center;gap:2.5cqh;padding:0 10% 0 14%;background:linear-gradient(to right,rgb(23 20 18/.12),transparent 14%),#fbf9f5;transform:translateZ(calc(var(--ea-book-depth)/2 - 2px))}

.ea-book-page-chapter{color:var(--color-ea-accent);font-size:3cqh;font-weight:600;letter-spacing:.16em;text-transform:uppercase}

.ea-book-page-text{color:#2a2522;font-size:3.8cqh;line-height:1.5}

.ea-book-folio{position:absolute;bottom:6%;left:0;right:0;color:#77716e;font-size:3cqh;text-align:center}

.ea-book-hinge{inset:0;transform:translateZ(calc(var(--ea-book-depth)/2));transform-style:preserve-3d}

.ea-book-cover{position:absolute;inset:0;transform-origin:left center;transform-style:preserve-3d}

.ea-book-cover-front,.ea-book-cover-inside{position:absolute;inset:0;display:flex;flex-direction:column;backface-visibility:hidden}

.ea-book-cover-front{justify-content:space-between;padding:11% 10% 9%;border-radius:2px 5px 5px 2px;overflow:hidden;background:var(--ea-cover,#171412);color:var(--ea-cover-type,#f6f4f0);box-shadow:inset 3px 0 0 rgb(255 255 255/.25)}

.ea-book-cover-inside{justify-content:center;gap:2.5cqh;padding:0 12%;border-radius:5px 2px 2px 5px;background:linear-gradient(to left,rgb(23 20 18/.12),transparent 14%),#fbf9f5;transform:rotateY(180deg)}

.ea-book-inside-title{color:#171412;font-size:8cqh;font-weight:900;line-height:.95;letter-spacing:-.02em;text-transform:uppercase}

.ea-book-title{font-size:9.6cqh;font-weight:900;line-height:.92;letter-spacing:-.02em;text-transform:uppercase}

.ea-book-byline{display:flex;align-items:flex-end;justify-content:space-between;font-size:2.8cqh;font-weight:600;letter-spacing:.22em;text-transform:uppercase}

.ea-book-art{position:absolute;inset:0;width:100%;height:100%;border-radius:inherit}

.ea-book-title,.ea-book-byline{position:relative}

@keyframes ea-breathe{0%{opacity:.55;transform:scale(1)}70%,100%{opacity:0;transform:scale(3)}}

@media (prefers-reduced-motion:reduce){.ea-nav-status-dot::after,.ea-letter-caret{animation:none}}`

export type EliasTheme = 'light' | 'dark'
export interface EliasNavItem { label: string; href: string; active?: boolean }
export interface EliasBook { label: string; title: string; coverLines: string[]; topics: string[]; art: 'sunrise' | 'lamp' | 'path' | 'days'; colors: { cover: string; type: string; spine: string }; chapter: string; chapterTitle: string; text: string }
export interface EliasLetter { eyebrow: string; greeting: string; stamp: string; postmark: string; seal: string; sealing: string; messages: string[]; counter: string }
export interface EliasSocialLink { label: string; href: string }
export interface EliasMotion { delays: { nav: number; first: number; last: number; portrait: number; book: number; pad: number; intro: number; socials: number }; letterStagger: number; depth: { portrait: number; first: number; last: number }; letter: { perCharacter: number; pauseAfterPunctuation: number; beforeSeal: number; press: number; sealHold: number }; bookTilt: number; bookOpen: number; bookCycle: number; spotlight: { radius: number; readyAfter: number }; cursor: { dot: number; ring: number; disc: number; readLabel: string } }
export interface EliasSplash { drawAt: number; drawDuration: number; floodAt: number; floodDuration: number; openAt: number; openDuration: number; fontTimeout: number }
type Overrides<T> = { [K in keyof T]?: T[K] extends object ? Partial<T[K]> : T[K] }
export interface EliasProps {
  brand?: { name: string; href: string }
  navLinks?: { left: EliasNavItem[]; right: EliasNavItem[] }
  navCta?: { label: string; href: string }
  navStatus?: { label: string; detail: string }
  name?: { first: string; last: string }
  intro?: { roles: string[]; headline: string[]; description: string }
  portrait?: { src: string; alt: string; width: number; height: number }
  books?: EliasBook[]
  bookCard?: { href: string; open: string; close: string; folio: string }
  letter?: EliasLetter
  socialLinks?: EliasSocialLink[]
  motion?: Overrides<EliasMotion>
  splash?: Partial<EliasSplash>
  reducedMotion?: boolean
  theme?: EliasTheme
  onThemeChange?: (next: EliasTheme) => void
  className?: string
}

const EASE = [0.16, 1, 0.3, 1] as const
const SWEEP_EASE = [0.76, 0, 0.24, 1] as const
const DEPTH_SPRING = { stiffness: 50, damping: 18, mass: 0.9 }
const SPOT_SPRING = { stiffness: 380, damping: 36, mass: 0.6 }
const DEFAULT_MOTION: EliasMotion = {
  delays: { nav: 0, first: 0.1, last: 0.25, portrait: 0.4, book: 0.6, pad: 0.7, intro: 0.8, socials: 1.15 },
  letterStagger: 0.055,
  depth: { portrait: 14, first: 6, last: 9 },
  letter: { perCharacter: 0.075, pauseAfterPunctuation: 0.36, beforeSeal: 1.4, press: 0.8, sealHold: 4.8 },
  bookTilt: 14,
  bookOpen: 34,
  bookCycle: 3,
  spotlight: { radius: 145, readyAfter: 2.1 },
  cursor: { dot: 10, ring: 44, disc: 72, readLabel: 'Click' },
}
const DEFAULT_SPLASH: EliasSplash = { drawAt: 0.1, drawDuration: 0.75, floodAt: 0.7, floodDuration: 0.65, openAt: 1.4, openDuration: 0.85, fontTimeout: 1.2 }

function useReducedPreference() {
  const motionPreference = useReducedMotion()
  const [reduced, setReduced] = useState(() => typeof window !== 'undefined' ? window.matchMedia('(prefers-reduced-motion: reduce)').matches : Boolean(motionPreference))
  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReduced(query.matches)
    update()
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])
  return reduced
}

const DEFAULT_PORTRAIT = `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="1072" height="1336" viewBox="0 0 1072 1336" fill="none"><defs><linearGradient id="j" x1="180" y1="740" x2="880" y2="1320" gradientUnits="userSpaceOnUse"><stop stop-color="#171412"/><stop offset="1" stop-color="#56433a"/></linearGradient><linearGradient id="s" x1="355" y1="360" x2="640" y2="660" gradientUnits="userSpaceOnUse"><stop stop-color="#eac3a9"/><stop offset="1" stop-color="#ba8d73"/></linearGradient></defs><path d="M186 1336c20-232 45-383 141-471 54-50 122-76 230-76s180 27 238 78c105 92 130 248 148 469H186Z" fill="url(#j)"/><path d="M405 716h260l60 227c-72 86-313 87-385 0l65-227Z" fill="url(#s)"/><path d="M354 395c0-164 88-286 208-286 133 0 220 116 220 294v143c0 163-97 287-221 287S354 711 354 546V395Z" fill="url(#s)"/><path d="M346 429c-16-169 38-305 158-354 83-35 202-14 261 67 42 58 62 144 43 264-28-42-55-102-69-156-52 54-182 96-377 98l-16 81Z" fill="#171412"/><path d="M354 440c20-10 50-13 78-3m212 1c24-15 54-19 83-11" stroke="#37251e" stroke-width="16" stroke-linecap="round"/><path d="M425 478c29-18 58-18 84-3m140 6c25-17 53-18 77-4" stroke="#241b18" stroke-width="12" stroke-linecap="round"/><path d="M545 481c-13 50-22 100-26 146 18 14 40 18 64 10" stroke="#9c715b" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/><path d="M490 590c28 26 64 38 106 31 17-3 32-9 46-18" stroke="#653d35" stroke-width="12" stroke-linecap="round"/><path d="M397 717c32 58 93 94 163 94s133-34 169-92l64 49 70 568H226l61-551 110-68Z" fill="url(#j)"/><path d="m431 730 118 159 111-160 72 47-122 220H476L360 780l71-50Z" fill="#efe9df"/><path d="m492 798 57 91 54-91-25 197h-60l-26-197Z" fill="#ff4829"/><path d="M251 1026c114 53 246 77 395 73 67-2 130-12 190-29l17 266H226l25-310Z" fill="#201c19"/><path d="M302 1245h490" stroke="#85756c" stroke-opacity=".35" stroke-width="3"/><path d="M350 304c46-95 124-155 224-155 90 0 161 43 208 123-81-31-178-43-291-16-50 12-96 28-141 48Z" fill="#211a17"/></svg>`)}`

const AuthorInkFilters = (props: SVGProps<SVGSVGElement>) => (
  <svg width="0" height="0" aria-hidden focusable="false" className="absolute" {...props}>
    <filter id="ea-ink-duotone" colorInterpolationFilters="sRGB">
      <feColorMatrix type="matrix" values="0.2126 0.7152 0.0722 0 0  0.2126 0.7152 0.0722 0 0 0.2126 0.7152 0.0722 0 0 0 0 0 1 0" />
      <feComponentTransfer><feFuncR type="table" tableValues="0.090 0.25 1 0.965" /><feFuncG type="table" tableValues="0.078 0.215 0.282 0.957" /><feFuncB type="table" tableValues="0.071 0.195 0.161 0.941" /></feComponentTransfer>
    </filter>
    <filter id="ea-ink-outline"><feMorphology in="SourceAlpha" operator="erode" radius="2" result="inside" /><feComposite in="SourceGraphic" in2="inside" operator="out" /></filter>
  </svg>
)

const AuthorCoverDays = (props: SVGProps<SVGSVGElement>) => {
  const days = Array.from({ length: 20 }, (_, i) => ({ x: 20 + (i % 5) * 15, y: 84 + Math.floor(i / 5) * 11, marked: i === 12 }))
  return <svg viewBox="0 0 100 139" preserveAspectRatio="xMidYMid slice" aria-hidden {...props}><rect width="100" height="139" fill="#d3e6f1" />{days.map(d => <circle key={`${d.x}-${d.y}`} cx={d.x} cy={d.y} r={d.marked ? 5 : 3.4} fill={d.marked ? '#ff9f80' : '#a3c8de'} />)}</svg>
}
const AuthorCoverLamp = (props: SVGProps<SVGSVGElement>) => <svg viewBox="0 0 100 139" preserveAspectRatio="xMidYMid slice" aria-hidden {...props}><rect width="100" height="139" fill="#d3e3d2" /><circle cx="70" cy="86" r="30" fill="#e6efdf" /><circle cx="70" cy="86" r="14" fill="#f6efd9" /><rect x="12" y="112" width="56" height="10" rx="1.5" fill="#8fb59a" /><rect x="18" y="102" width="46" height="10" rx="1.5" fill="#a9c8b1" /><rect x="14" y="92" width="40" height="10" rx="1.5" fill="#f2e9d6" /><rect y="122" width="100" height="17" fill="#bcd4bd" /></svg>
const AuthorCoverPath = (props: SVGProps<SVGSVGElement>) => <svg viewBox="0 0 100 139" preserveAspectRatio="xMidYMid slice" aria-hidden {...props}><rect width="100" height="139" fill="#e2daf0" /><circle cx="84" cy="30" r="7" fill="#f6f1fb" /><path d="M92 139c-10-14-34-14-30-28s24-12 14-26-46-6-50-18" fill="none" stroke="#b4a6d8" strokeWidth="8" strokeLinecap="round" /><g fill="#f6f1fb"><circle cx="79" cy="128" r="1.6" /><circle cx="65" cy="116" r="1.6" /><circle cx="73" cy="100" r="1.6" /><circle cx="60" cy="88" r="1.6" /><circle cx="42" cy="82" r="1.6" /></g></svg>
const AuthorCoverSunrise = (props: SVGProps<SVGSVGElement>) => <svg viewBox="0 0 100 139" preserveAspectRatio="xMidYMid slice" aria-hidden {...props}><rect width="100" height="139" fill="#f8dccb" /><circle cx="50" cy="96" r="38" fill="#fbe7da" /><path d="M20 96a30 30 0 0 1 60 0Z" fill="#ff9f80" /><rect y="96" width="100" height="43" fill="#f3c7ae" /><rect x="14" y="104" width="72" height="2.4" rx="1.2" fill="#eab295" /><rect x="24" y="112" width="52" height="2.4" rx="1.2" fill="#eab295" /><rect x="34" y="120" width="32" height="2.4" rx="1.2" fill="#eab295" /></svg>
const COVER_ART = { sunrise: AuthorCoverSunrise, lamp: AuthorCoverLamp, path: AuthorCoverPath, days: AuthorCoverDays }

function cn(...values: Array<string | false | null | undefined>) { return values.filter(Boolean).join(' ') }

export function InkButton({ label, href, icon = 'right', className, onClick, type = 'button' }: { label: string; href?: string; icon?: 'right' | 'up-right'; className?: string; onClick?: () => void; type?: 'button' | 'submit' }) {
  const Icon = icon === 'up-right' ? ArrowUpRightIcon : ArrowRightIcon
  const inner = <><span className="ea-cta-label">{label}</span><span className="ea-cta-mark"><Icon className="ea-cta-arrow ea-cta-arrow-out" strokeWidth={2} /><Icon className="ea-cta-arrow ea-cta-arrow-in" strokeWidth={2} /></span></>
  if (href) return <a className={cn('ea-cta', icon === 'up-right' && 'ea-cta-diagonal', className)} href={href}>{inner}</a>
  return <button className={cn('ea-cta', icon === 'up-right' && 'ea-cta-diagonal', className)} type={type} onClick={onClick}>{inner}</button>
}

function ThemeButton({ theme, onClick, label = 'Toggle color theme' }: { theme: EliasTheme; onClick: () => void; label?: string }) {
  return <button className="ea-theme-btn" type="button" onClick={onClick} aria-label={label} title={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}>{theme === 'light' ? <MoonIcon size={17} strokeWidth={1.7} /> : <SunIcon size={17} strokeWidth={1.7} />}</button>
}

function HeroNavbar({ brand, navLinks, navCta, navStatus, theme, onToggleTheme }: { brand: { name: string; href: string }; navLinks: { left: EliasNavItem[]; right: EliasNavItem[] }; navCta: { label: string; href: string }; navStatus: { label: string; detail: string }; theme: EliasTheme; onToggleTheme: () => void }) {
  const links = (items: EliasNavItem[]) => items.map(item => <li key={item.label}><a href={item.href} aria-current={item.active ? 'page' : undefined} className="ea-nav-link"><span className="ea-roll"><span>{item.label}</span><span>{item.label}</span></span></a></li>)
  return <header className="ea-wrap"><nav aria-label="Main" className="ea-nav">
    <div className="ea-nav-status"><span className="ea-nav-status-dot" />{navStatus.label}<span className="ea-status-divider">/</span>{navStatus.detail}</div>
    <ul className="ea-nav-left">{links(navLinks.left)}</ul>
    <a href={brand.href} className="ea-nav-logo">{brand.name}<span className="ea-logo-period">.</span></a>
    <ul className="ea-nav-right">{links(navLinks.right)}</ul>
    <div className="ea-nav-cta"><ThemeButton theme={theme} onClick={onToggleTheme} /><InkButton href={navCta.href} label={navCta.label} icon="up-right" /></div>
  </nav></header>
}

function InkSplash({ mode, targetTheme, name, roles, splash = DEFAULT_SPLASH, onOpen, onComplete }: { mode: 'initial' | 'theme'; targetTheme: EliasTheme; name: { first: string; last: string }; roles: string[]; splash?: EliasSplash; onOpen: () => void; onComplete: () => void }) {
  const reduceMotion = useReducedPreference()
  const [tracing, setTracing] = useState(false)
  const opened = useRef(false)
  const hole = useMotionValue(0)
  const holeEdge = useTransform(hole, value => value + 2)
  const maskImage = useMotionTemplate`radial-gradient(circle ${hole}px at 50% 50%, transparent ${hole}px, #000 ${holeEdge}px)`
  const id = useId().replace(/:/g, '')
  const drawAt = mode === 'theme' ? 0.03 : splash.drawAt
  const floodAt = mode === 'theme' ? 0.42 : splash.floodAt
  const open = useCallback(() => {
    if (opened.current) return
    opened.current = true
    onOpen()
    if (reduceMotion) { hole.set(5000); onComplete(); return }
    animate(hole, Math.hypot(window.innerWidth, window.innerHeight) / 2 + 36, { duration: mode === 'theme' ? 0.82 : 0.95, ease: SWEEP_EASE }).then(onComplete)
  }, [hole, mode, onComplete, onOpen, reduceMotion])

  useEffect(() => {
    const timer = window.setTimeout(() => setTracing(true), mode === 'theme' ? 35 : 120)
    const opener = window.setTimeout(open, mode === 'theme' ? 1150 : splash.openAt * 1000)
    const key = () => open()
    window.addEventListener('keydown', key)
    return () => { window.clearTimeout(timer); window.clearTimeout(opener); window.removeEventListener('keydown', key) }
  }, [mode, open, splash.openAt])

  useEffect(() => {
    const previous = document.documentElement.style.overflow
    document.documentElement.style.overflow = 'hidden'
    return () => { document.documentElement.style.overflow = previous }
  }, [])

  const revealingDark = targetTheme === 'dark'
  return <m.div aria-hidden className={cn('ea-splash', revealingDark && 'is-cream')} style={{ maskImage, WebkitMaskImage: maskImage }} onPointerDown={open}>
    <div className="ea-wrap ea-splash-head"><p>{roles.map((role, i) => <Fragment key={role}>{i > 0 && <span className="text-ea-accent">/</span>}<span>{role}</span></Fragment>)}</p><span className="ea-splash-edition">E / M&nbsp;&nbsp; NO. 01</span></div>
    <div className="ea-splash-center"><svg viewBox="0 0 1000 414" className="ea-splash-name" aria-hidden="true"><defs><clipPath id={`${id}-wipe`}><m.rect x="0" y="0" width="1000" height="440" style={{ originX: 0 }} initial={{ scaleX: 0 }} animate={tracing ? { scaleX: 1 } : undefined} transition={{ delay: drawAt, duration: mode === 'theme' ? 0.48 : splash.drawDuration, ease: EASE }} /></clipPath><clipPath id={`${id}-flood`}><m.circle cx="0" cy="230" r="70" initial={{ x: -260, scale: 1 }} animate={tracing ? { x: 500, scale: 10.8 } : undefined} transition={{ delay: floodAt, duration: mode === 'theme' ? 0.48 : splash.floodDuration, ease: SWEEP_EASE }} /></clipPath></defs><g clipPath={`url(#${id}-wipe)`} className="ea-splash-outline" textAnchor="middle"><text x="500" y="255" fontSize="300">{name.first.toUpperCase()}</text><text x="500" y="424" fontSize="196">{name.last.toUpperCase()}</text></g><g clipPath={`url(#${id}-flood)`} className="ea-splash-solid" textAnchor="middle"><text x="500" y="255" fontSize="300">{name.first.toUpperCase()}</text><text x="500" y="424" fontSize="196">{name.last.toUpperCase()}</text></g></svg></div>
    <div className="ea-splash-foot"><span>STORIES AND IDEAS</span><span>FOR A MORE THOUGHTFUL TOMORROW</span><span>SCROLL TO ENTER ↓</span></div>
  </m.div>
}

function FeaturedBook({ books, bookCard, delay = 0.6, cycle = 3 }: { books: EliasBook[]; bookCard: { href: string; open: string; close: string; folio: string }; delay?: number; cycle?: number }) {
  const [active, setActive] = useState(0)
  const [isOpen, setIsOpen] = useState(false)
  const [visible, setVisible] = useState(false)
  const [pageVisible, setPageVisible] = useState(true)
  const frameRef = useRef<HTMLDivElement>(null)
  const current = books[active % books.length]
  const CoverArt = COVER_ART[current.art]
  useEffect(() => {
    if (!frameRef.current) return
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.2 })
    observer.observe(frameRef.current)
    return () => observer.disconnect()
  }, [])
  useEffect(() => {
    const update = () => setPageVisible(document.visibilityState === 'visible')
    document.addEventListener('visibilitychange', update)
    update()
    return () => document.removeEventListener('visibilitychange', update)
  }, [])
  useEffect(() => {
    if (!visible || isOpen || !pageVisible) return
    const timer = window.setInterval(() => setActive(i => (i + 1) % books.length), cycle * 1000)
    return () => window.clearInterval(timer)
  }, [books.length, cycle, isOpen, pageVisible, visible])
  useEffect(() => {
    const close = (event: KeyboardEvent) => { if (event.key === 'Escape') setIsOpen(false) }
    window.addEventListener('keydown', close)
    return () => window.removeEventListener('keydown', close)
  }, [])
  const toggle = () => {
    if (isOpen) { setIsOpen(false); window.setTimeout(() => setActive(i => (i + 1) % books.length), 650) }
    else setIsOpen(true)
  }
  const style = { '--ea-cover': current.colors.cover, '--ea-cover-type': current.colors.type, '--ea-spine': current.colors.spine } as CSSProperties
  return <div className="ea-book" style={{ animationDelay: `${delay}s` }}>
    <div className={cn('ea-book-frame', isOpen && 'is-open')} ref={frameRef} onClick={toggle} role="button" tabIndex={0} aria-label={`${isOpen ? bookCard.close : bookCard.open}: ${current.title}`} onKeyDown={event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); toggle() } }}>
      <div className="ea-book-slot"><div className="ea-book-shadow" /><div className="ea-book-stage"><m.div className="ea-book-3d" style={style} animate={{ rotateY: isOpen ? -28 : -24, rotateX: isOpen ? 2 : 6, scale: isOpen ? 1.08 : 1 }} transition={{ type: 'spring', stiffness: 90, damping: 17, mass: 0.9 }}>
        <span className="ea-book-back" /><span className="ea-book-edge" /><span className="ea-book-spine"><span>{current.title}</span></span><div className="ea-book-page"><span className="ea-book-page-chapter">{current.chapter}</span><strong className="ea-book-inside-title">{current.chapterTitle}</strong><p className="ea-book-page-text">{current.text}</p><span className="ea-book-folio">01</span></div><div className="ea-book-hinge"><m.div className="ea-book-cover" animate={{ rotateY: isOpen ? -170 : 0 }} transition={{ type: 'spring', stiffness: 90, damping: 17, mass: 0.9 }}><div className="ea-book-cover-front"><CoverArt className="ea-book-art" /><span className="ea-book-title">{current.coverLines.map((line, i) => <Fragment key={line}>{line}{i !== current.coverLines.length - 1 && <br />}</Fragment>)}</span><span className="ea-book-byline"><span>ELIAS MONROE</span><span>01</span></span></div><div className="ea-book-cover-inside"><span className="ea-book-page-chapter">{current.chapter}</span><strong className="ea-book-inside-title">{current.chapterTitle}</strong><span className="ea-book-folio">ELIAS MONROE · {String(active + 1).padStart(2, '0')}</span></div></m.div></div>
      </m.div></div></div>
    </div>
    <div className="ea-book-caption"><div><span className="ea-book-label">{current.title}</span><span className="ea-book-topics">{current.topics.join(' · ')}</span></div><button className="ea-book-arrow" type="button" onClick={event => { event.stopPropagation(); toggle() }} aria-label={isOpen ? 'Close featured book' : 'Open featured book'}><span className="ea-cta-mark"><ArrowUpRightIcon className="ea-cta-arrow ea-cta-arrow-out" /><ArrowUpRightIcon className="ea-cta-arrow ea-cta-arrow-in" /></span></button></div>
  </div>
}

function TomorrowLetter({ letter }: { letter: EliasLetter }) {
  const [index, setIndex] = useState(0)
  const [typed, setTyped] = useState(0)
  const [phase, setPhase] = useState<'typing' | 'pressing' | 'sealing'>('typing')
  const [onScreen, setOnScreen] = useState(false)
  const [visible, setVisible] = useState(true)
  const ref = useRef<HTMLDivElement>(null)
  const reduceMotion = useReducedPreference()
  const message = letter.messages[index]
  useEffect(() => {
    if (!ref.current) return
    const observer = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting), { threshold: 0.2 })
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])
  useEffect(() => { const update = () => setVisible(document.visibilityState === 'visible'); document.addEventListener('visibilitychange', update); update(); return () => document.removeEventListener('visibilitychange', update) }, [])
  useEffect(() => {
    if (!onScreen || !visible) return
    let timer = 0
    if (phase === 'typing') {
      if (typed < message.length) timer = window.setTimeout(() => setTyped(v => Math.min(v + 1, message.length)), reduceMotion ? 0 : 30)
      else timer = window.setTimeout(() => setPhase('pressing'), 650)
    } else if (phase === 'pressing') timer = window.setTimeout(() => setPhase('sealing'), 720)
    else timer = window.setTimeout(() => { setIndex(v => (v + 1) % letter.messages.length); setTyped(0); setPhase('typing') }, 5600)
    return () => window.clearTimeout(timer)
  }, [index, letter.messages.length, message.length, onScreen, phase, reduceMotion, typed, visible])
  const tomorrow = useMemo(() => { const date = new Date(); date.setDate(date.getDate() + 1); return new Intl.DateTimeFormat('en', { month: 'short', day: '2-digit' }).format(date).toUpperCase() }, [])
  return <div className="ea-pad" ref={ref}><div className="ea-pad-inner"><AnimatePresence mode="wait" initial={false}>
    {phase !== 'sealing' ? <m.div key="sheet" className="ea-letter-sheet" initial={{ opacity: 0, y: 16, rotate: -1.4 }} animate={{ opacity: 1, y: 0, rotate: -1.4 }} exit={{ opacity: 0, x: '70%', rotate: 8 }} transition={{ duration: 0.6, ease: EASE }}>
      <span className="ea-letter-eyebrow">{letter.eyebrow}</span><span className={cn('ea-letter-stamp', typed === message.length && 'is-ready', phase === 'pressing' && 'is-pressed')}>{letter.stamp}</span><strong className="ea-letter-greeting">{letter.greeting}</strong><p className="ea-letter-field ea-letter-read">{message.slice(0, typed)}{phase === 'typing' && <span className="ea-letter-caret" />}</p><span className="ea-letter-meta">{letter.counter} {String(index + 1).padStart(2, '0')} / {String(letter.messages.length).padStart(2, '0')}</span>
    </m.div> : <m.div key="envelope" className="ea-letter-envelope-view" initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, x: '70%', rotate: 8 }} transition={{ duration: 0.55, ease: EASE }}>
      <span className="ea-letter-eyebrow">{letter.sealing}</span><div className="ea-envelope is-sealing"><span className="ea-envelope-letter" /><span className="ea-envelope-side ea-envelope-left" /><span className="ea-envelope-side ea-envelope-right" /><span className="ea-envelope-bottom" /><span className="ea-envelope-flap"><i className="ea-envelope-flap-shape" /></span><span className="ea-wax-seal">{letter.seal}</span><span className="ea-postmark">{letter.postmark}<span className="ea-postmark-date">{tomorrow}</span></span></div>
    </m.div>}
  </AnimatePresence></div></div>
}

function InkCursor({ rootRef }: { rootRef: React.RefObject<HTMLElement | null> }) {
  const reduceMotion = useReducedPreference()
  const [enabled, setEnabled] = useState(false)
  const [mode, setMode] = useState<'dot' | 'link' | 'read'>('dot')
  const x = useSpring(useMotionValue(-100), { stiffness: 420, damping: 34, mass: 0.5 })
  const y = useSpring(useMotionValue(-100), { stiffness: 420, damping: 34, mass: 0.5 })
  useEffect(() => {
    const media = window.matchMedia('(hover: hover) and (pointer: fine)')
    const update = () => setEnabled(media.matches && !reduceMotion)
    update(); media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [reduceMotion])
  useEffect(() => {
    const root = rootRef.current
    if (!enabled || !root) return
    const move = (event: PointerEvent) => {
      x.set(event.clientX); y.set(event.clientY)
      const target = event.target instanceof Element ? event.target : null
      setMode(target?.closest('.ea-book-frame') ? 'read' : target?.closest('a,button') ? 'link' : 'dot')
    }
    const leave = () => setMode('dot')
    root.addEventListener('pointermove', move); root.addEventListener('pointerleave', leave)
    return () => { root.removeEventListener('pointermove', move); root.removeEventListener('pointerleave', leave) }
  }, [enabled, rootRef, x, y])
  if (!enabled) return null
  return <m.div className={cn('ea-cursor', mode !== 'dot' && 'is-active', `is-${mode}`)} style={{ x, y }} aria-hidden="true"><span className="ea-cursor-core" /><span className="ea-cursor-label">{mode === 'read' ? 'Click' : ''}</span></m.div>
}

export function Elias({ brand = { name: 'Elias', href: '#top' }, navLinks = { left: [{ label: 'Home', href: '#top', active: true }, { label: 'About me', href: '#about' }], right: [{ label: 'Books', href: '#books' }, { label: 'Journal', href: '#journal' }] }, navCta = { label: 'Contact', href: '#contact' }, navStatus = { label: 'Now writing', detail: 'Book two' }, name = { first: 'Elias', last: 'Monroe' }, intro = { roles: ['Author', 'Thinker', 'Researcher'], headline: ['Stories and ideas', 'for a more thoughtful', 'tomorrow.'], description: 'I write about human behavior, modern work, and the ideas that shape a better, more intentional life.' }, portrait = { src: DEFAULT_PORTRAIT, alt: 'An editorial illustration portrait of Elias Monroe', width: 1072, height: 1336 }, books = [], bookCard = { href: '#books', open: 'Open book', close: 'Close book', folio: '01' }, letter, socialLinks = [], motion: motionOverrides, splash: splashOverrides, reducedMotion: forcedReducedMotion, theme = 'light', onThemeChange, className }: EliasProps) {
  const rootRef = useRef<HTMLElement>(null)
  const prefersReduced = useReducedPreference()
  const reduceMotion = forcedReducedMotion ?? Boolean(prefersReduced)
  const MOTION = { ...DEFAULT_MOTION, ...motionOverrides, delays: { ...DEFAULT_MOTION.delays, ...motionOverrides?.delays }, depth: { ...DEFAULT_MOTION.depth, ...motionOverrides?.depth }, letter: { ...DEFAULT_MOTION.letter, ...motionOverrides?.letter }, spotlight: { ...DEFAULT_MOTION.spotlight, ...motionOverrides?.spotlight }, cursor: { ...DEFAULT_MOTION.cursor, ...motionOverrides?.cursor } }
  const SPLASH = { ...DEFAULT_SPLASH, ...splashOverrides }
  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)
  const firstX = useSpring(useTransform(pointerX, [-1, 1], [-MOTION.depth.first, MOTION.depth.first]), DEPTH_SPRING)
  const lastX = useSpring(useTransform(pointerX, [-1, 1], [-MOTION.depth.last, MOTION.depth.last]), DEPTH_SPRING)
  const firstY = useSpring(useTransform(pointerY, [-1, 1], [-MOTION.depth.first / 2, MOTION.depth.first / 2]), DEPTH_SPRING)
  const lastY = useSpring(useTransform(pointerY, [-1, 1], [-MOTION.depth.last / 2, MOTION.depth.last / 2]), DEPTH_SPRING)
  const portraitX = useSpring(useTransform(pointerX, [-1, 1], [-MOTION.depth.portrait, MOTION.depth.portrait]), DEPTH_SPRING)
  const spotX = useSpring(useMotionValue(0), SPOT_SPRING)
  const spotY = useSpring(useMotionValue(0), SPOT_SPRING)
  const spotRadius = useSpring(useMotionValue(0), SPOT_SPRING)
  const spotXCss = useTransform(spotX, value => `${value}px`)
  const spotYCss = useTransform(spotY, value => `${value}px`)
  const spotRadiusCss = useTransform(spotRadius, value => `${value}px`)
  useEffect(() => {
    const root = rootRef.current
    const canvas = root?.querySelector<HTMLElement>('.ea-canvas')
    if (!root || !canvas || reduceMotion || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    const move = (event: PointerEvent) => {
      const rootRect = root.getBoundingClientRect()
      const canvasRect = canvas.getBoundingClientRect()
      pointerX.set(Math.max(-1, Math.min(1, ((event.clientX - rootRect.left) / rootRect.width) * 2 - 1)))
      pointerY.set(Math.max(-1, Math.min(1, ((event.clientY - rootRect.top) / rootRect.height) * 2 - 1)))
      spotX.set(event.clientX - canvasRect.left)
      spotY.set(event.clientY - canvasRect.top)
      spotRadius.set(MOTION.spotlight.radius)
    }
    const leave = () => { pointerX.set(0); pointerY.set(0); spotRadius.set(0) }
    root.addEventListener('pointermove', move)
    root.addEventListener('pointerleave', leave)
    return () => { root.removeEventListener('pointermove', move); root.removeEventListener('pointerleave', leave) }
  }, [MOTION.depth.first, MOTION.depth.last, MOTION.depth.portrait, MOTION.spotlight.radius, pointerX, pointerY, reduceMotion, rootRef, spotRadius, spotX, spotY])
  const [splashMode, setSplashMode] = useState<'initial' | 'theme' | 'idle'>(reduceMotion ? 'idle' : 'initial')
  const [pendingTheme, setPendingTheme] = useState<EliasTheme>(theme)
  const [splashKey, setSplashKey] = useState(0)
  useEffect(() => { if (reduceMotion) setSplashMode('idle') }, [reduceMotion])
  useEffect(() => { setPendingTheme(theme) }, [theme])
  const setTheme = useCallback((value: EliasTheme) => onThemeChange?.(value), [onThemeChange])
  const toggleTheme = useCallback(() => {
    if (splashMode !== 'idle' || reduceMotion) { const next = theme === 'light' ? 'dark' : 'light'; setTheme(next); setPendingTheme(next); return }
    const next = theme === 'light' ? 'dark' : 'light'
    setPendingTheme(next); setSplashMode('theme'); setSplashKey(value => value + 1)
  }, [reduceMotion, setTheme, splashMode, theme])
  useEffect(() => {
    const handleFooterToggle = () => toggleTheme()
    window.addEventListener('elias:toggle-theme', handleFooterToggle)
    return () => window.removeEventListener('elias:toggle-theme', handleFooterToggle)
  }, [toggleTheme])
  const splashOpen = useCallback(() => { setTheme(pendingTheme); setSplashMode('theme') }, [pendingTheme, setTheme])
  const splashComplete = useCallback(() => setSplashMode('idle'), [])
  const finishInitial = useCallback(() => { setTheme(pendingTheme) }, [pendingTheme, setTheme])

  return <section ref={rootRef} className={cn('ea-hero', className)} data-theme={theme} aria-label="Elias Monroe portfolio introduction">
    <style>{BLOCK_CSS}</style>
    <style>{`@media (max-width:639px){.ea-figure::after{height:85cqw}.ea-portrait{top:36cqw;left:-2cqw;height:calc(100% - 36cqw)}}@media (max-width:360px){.ea-name-last{margin-right:0;font-size:21cqw}}@media (min-width:640px) and (max-width:1023px){.ea-figure::after{height:48cqw}.ea-portrait{top:9cqw;height:calc(100% - 9cqw);max-height:52vw}}`}</style>
    <AuthorInkFilters />
    <LazyMotion features={domAnimation}>
      <HeroNavbar brand={brand} navLinks={navLinks} navCta={navCta} navStatus={navStatus} theme={theme} onToggleTheme={toggleTheme} />
      <div className="ea-stage">
        <div className="ea-wrap ea-canvas">
          <m.div className="ea-light-wash" aria-hidden="true" style={{ '--ea-spot-x': spotXCss, '--ea-spot-y': spotYCss, '--ea-spot-r': spotRadiusCss } as unknown as CSSProperties} />
          <div className="ea-figure">
            <div className="ea-layer ea-layer-name"><div className="ea-name"><m.span className="ea-name-first" style={{ x: firstX, y: firstY }}><m.span className="ea-name-word" initial={reduceMotion ? false : { y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: MOTION.delays.first, duration: 1.15, ease: EASE }}><span className="ea-name-fill">{name.first.toUpperCase()}</span><span className="ea-name-outline ea-ink-first" aria-hidden="true">{name.first.toUpperCase()}</span></m.span></m.span><m.span className="ea-name-last" style={{ x: lastX, y: lastY }}><m.span className="ea-name-word" initial={reduceMotion ? false : { y: -25, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: MOTION.delays.last, duration: 1.2, ease: EASE }}><span className="ea-name-fill">{name.last.toUpperCase()}</span><span className="ea-name-outline ea-ink-last" aria-hidden="true">{name.last.toUpperCase()}</span></m.span></m.span></div></div>
            <div className="ea-layer ea-layer-portrait"><m.img className="ea-portrait ea-ink-portrait" src={portrait.src || DEFAULT_PORTRAIT} alt={portrait.alt} width={portrait.width} height={portrait.height} style={{ x: portraitX }} initial={reduceMotion ? false : { opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: MOTION.delays.portrait, duration: 1.2, ease: EASE }} /></div>
          </div>
          <div className="ea-intro" id="intro"><div className="ea-intro-roles">{intro.roles.map((role, index) => <Fragment key={role}>{index > 0 && <span className="text-ea-accent">/</span>}<span>{role}</span></Fragment>)}</div><h1 className="ea-intro-headline">{intro.headline.map((line, index) => <m.span key={line} className="ea-written-line" initial={reduceMotion ? false : { opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 + index * 0.13, duration: 0.65, ease: EASE }}>{line}{index < intro.headline.length - 1 && <br />}</m.span>)}</h1><m.div className="ea-intro-rule bg-ea-accent" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 1.1, duration: 0.7, ease: EASE }} /><p className="ea-intro-description">{intro.description}</p></div>
          <FeaturedBook books={books} bookCard={bookCard} delay={MOTION.delays.book} cycle={MOTION.bookCycle} />
          {letter && <TomorrowLetter letter={letter} />}
          <ul className="ea-socials">{socialLinks.map((link, index) => <Fragment key={link.label}>{index > 0 && <li aria-hidden="true" className="text-ea-accent">/</li>}<li><a className="ea-link" href={link.href} target="_blank" rel="noreferrer">{link.label}</a></li></Fragment>)}</ul>
        </div>
      </div>
      {splashMode !== 'idle' && <InkSplash key={`${splashKey}-${splashMode}`} mode={splashMode === 'initial' ? 'initial' : 'theme'} targetTheme={pendingTheme} name={name} roles={intro.roles} splash={SPLASH} onOpen={splashMode === 'initial' ? finishInitial : splashOpen} onComplete={splashComplete} />}
      <InkCursor rootRef={rootRef} />
    </LazyMotion>
  </section>
}
