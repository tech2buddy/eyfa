/**
 * Scroll reveal for `.rv` elements, as a tiny inline script in <head>.
 *
 * Why not a React effect: an effect only runs after all the page's JavaScript has loaded and hydrated
 * (slow on phones, so the first screen sat blank), and it only ran once, so pages opened with an in-site
 * link never revealed (blank until refresh). This script:
 *  - starts as soon as the HTML is parsed, without waiting for React;
 *  - watches the page for new `.rv` elements, so in-site navigation works;
 *  - marks <html> with `rv-on` only when it can run: the CSS hides content only under `.rv-on`, so with no
 *    JavaScript, or an old browser, everything is simply visible;
 *  - reveals a section just before it scrolls into view (15% early), so fast scrolling on a phone never shows blank
 *    space waiting for content to fade in;
 *  - shows anything still on screen and hidden after 1.5s, as a last safety net.
 */
const code = `(function(){
if(!("IntersectionObserver" in window))return;
var d=document.documentElement;d.classList.add("rv-on");
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target);}});},{rootMargin:"0px 0px 15% 0px"});
function scan(n){if(n.classList&&n.classList.contains("rv")&&!n.classList.contains("in"))io.observe(n);if(n.querySelectorAll)n.querySelectorAll(".rv:not(.in)").forEach(function(el){io.observe(el);});}
function sweep(){document.querySelectorAll(".rv:not(.in)").forEach(function(el){var r=el.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)el.classList.add("in");});}
function start(){scan(document);new MutationObserver(function(ms){ms.forEach(function(m){m.addedNodes.forEach(function(n){if(n.nodeType===1)scan(n);});});}).observe(document.body,{childList:true,subtree:true});setTimeout(sweep,1500);}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",start);else start();
})();`;

export function RevealScript() {
  return <script dangerouslySetInnerHTML={{ __html: code }} />;
}
