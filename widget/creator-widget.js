/* FloxaAI creator calculator embed. No credentials, tracking scripts or generation requests. */
(function(){
 const allowed=new Set(["narration-word-budget","video-frame-calculator","video-file-size-calculator","aspect-ratio-calculator","creator-budget-calculator"]);
 function install(){
  document.querySelectorAll("[data-floxa-tool]").forEach(container=>{
   if(container.dataset.floxaInstalled==="1"||!allowed.has(container.dataset.floxaTool))return;
   const url=new URL("https://floxaai.com/free-tools/"+container.dataset.floxaTool+"/");
   url.searchParams.set("embed","1");url.searchParams.set("source","integration");
   const ref=container.dataset.floxaRef||"";
   if(/^[A-Za-z0-9_-]{4,64}$/.test(ref))url.searchParams.set("ref",ref);
   const frame=document.createElement("iframe");frame.src=url.href;frame.title="FloxaAI "+container.dataset.floxaTool.replaceAll("-"," ");frame.loading="lazy";frame.style.width="100%";frame.style.height="560px";frame.style.border="0";
   const link=document.createElement("a");const full=new URL(url);full.searchParams.delete("embed");link.href=full.href;link.target="_blank";link.rel="noopener noreferrer";link.textContent="Open calculator on FloxaAI";
   const footer=document.createElement("p");footer.append(link);if(url.searchParams.has("ref"))footer.append(" · The publisher may earn commission on qualifying payments.");
   container.replaceChildren(frame,footer);container.dataset.floxaInstalled="1";
  });
 }
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",install,{once:true});else install();
})();