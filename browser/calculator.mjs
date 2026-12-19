export const calculators={
 "narration-word-budget":{label:"Narration word budget",fields:[["minutes","Minutes",3,.1,600],["wpm","Words per minute",130,1,500]]},
 "video-frame-calculator":{label:"Video frame count",fields:[["seconds","Seconds",60,1,86400],["fps","Frames per second",24,.01,240]]},
 "video-file-size-calculator":{label:"Video file size",fields:[["seconds","Seconds",60,1,86400],["mbps","Total bitrate (Mbps)",5,.001,1000]]},
 "aspect-ratio-calculator":{label:"Aspect ratio dimensions",fields:[["width","Original width",1920,1,100000],["height","Original height",1080,1,100000],["target","Target width",1280,1,100000]]},
 "creator-budget-calculator":{label:"Credit budget",fields:[["credits","Quoted credits per output",12,0,1000000],["count","Output count",10,1,100000],["available","Available credits",150,0,10000000]]}
};
const integerFields=new Set(["credits","count","available","width","height","target"]);
export function calculate(slug,inputs){
 if(!Object.hasOwn(calculators,slug))return null;
 const v={};for(const [key,, ,min,max] of calculators[slug].fields){const raw=inputs[key];if(typeof raw!=="number"&&!(typeof raw==="string"&&/^\d+(?:\.\d+)?$/.test(raw)))return null;const n=Number(raw);if(!Number.isFinite(n)||n<min||n>max||(integerFields.has(key)&&!Number.isInteger(n)))return null;v[key]=n;}
 switch(slug){case "narration-word-budget":return Math.round(v.minutes*v.wpm)+" estimated words";case "video-frame-calculator":return Math.round(v.seconds*v.fps)+" frames";case "video-file-size-calculator":return (v.seconds*v.mbps/8).toFixed(2)+" estimated MB";case "aspect-ratio-calculator":return v.target+" × "+Math.round(v.target*v.height/v.width)+" px";case "creator-budget-calculator":return "Required credits: "+v.credits*v.count+"\nCredit difference: "+(v.available-v.credits*v.count);}
}
export function toolUrl(slug,ref=""){
 if(!Object.hasOwn(calculators,slug))return "";
 const url=new URL("https://floxaai.com/free-tools/"+slug+"/");url.searchParams.set("source","integration");if(/^[A-Za-z0-9_-]{4,64}$/.test(ref))url.searchParams.set("ref",ref);return url.href;
}
