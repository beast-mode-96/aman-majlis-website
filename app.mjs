import {amanCheck} from "./api/aman.mjs";
const $=id=>document.getElementById(id);
const descriptions={empty:"Enter a message first.",too_long:"Message exceeds 2,000 characters.",invalid_text:"Invalid message.",offer_banned:"Blocked by recruitment or payment-offer rules. Do not share.",aman_pause_review:"Pause and verify the contact, link or payment request.",personal:"No configured warning matched. This does not verify the message or sender."};
function clear(){ $("message").value="";$("result").textContent="No message checked."; }
$("check").addEventListener("click",()=>{const r=amanCheck($("message").value);$("result").textContent=descriptions[r.reason]??"Check unavailable."});
$("clear").addEventListener("click",clear);$("message").addEventListener("input",()=>{$("result").textContent="Check edited message again."});window.addEventListener("pagehide",clear);
