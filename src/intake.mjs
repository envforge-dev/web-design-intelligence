// Intake checks declarations and local file presence, never authenticity or rights.
const present=v=>typeof v==="string"&&v.trim().length>0;
const strings=v=>Array.isArray(v)&&v.length>0&&v.every(present);
const placeholder=v=>/\b(?:todo|tbd|placeholder|confirm with supplier|lorem ipsum|not supplied)\b/i.test(v);
const realText=v=>present(v)&&!placeholder(v);
const validContact=v=>realText(v)&&!/(?:example\.(?:com|org|net)|\.example\b|\.test\b|localhost|@invalid\b|1555\d+)/i.test(v)&&(/^(?:mailto:)?[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)||/^https:\/\/[a-z0-9.-]+\.[a-z]{2,}(?::\d+)?(?:\/[^\s]*)?$/i.test(v)||/^(?:tel:)?\+?[0-9][0-9 ()-]{6,19}$/.test(v));
const photoPath=v=>typeof v==="string"&&/^(?:[a-z0-9_-]+\/)*[a-z0-9_.-]+\.(?:png|jpe?g|webp|avif|gif)$/i.test(v);
const logoPath=v=>typeof v==="string"&&/^(?:[a-z0-9_-]+\/)*[a-z0-9_.-]+\.(?:svg|png|jpe?g|webp|avif)$/i.test(v);
export function intake(brief,assetExists){
 if(!brief||typeof brief!=="object"||Array.isArray(brief))throw Error("Intake brief must be a JSON object");
 const missing=[],shotList=[];
 const issue=(field,detail,critical=true)=>missing.push({field,detail,critical});
 const require=(field,value,detail)=>{if(!value)issue(field,detail);};
 const checkAsset=(field,item,pathCheck,requireAlt=true)=>{
  if(!item||typeof item!=="object"||!pathCheck(item.src)||!realText(item.credit)||item.approved!==true||(requireAlt&&!realText(item.alt))){
   issue(field,"Supply a safe relative asset path, credit, approved:true and meaningful alt text");return false;
  }
  if(typeof assetExists!=="function"||!assetExists(item.src)){issue(field,"Local asset missing or not checked: "+item.src);return false;}
  return true;
 };
 const kind=brief.siteKind;
 require("siteKind",["physical-product","software","service","other"].includes(kind),"Declare physical-product, software, service or other");
 for(const k of ["name","offer","audience","visitorQuestion","goal","serviceArea"])require(k,realText(brief[k]),"Supply client-confirmed "+k);
 require("contact",validContact(brief.contact),"Supply actual email, HTTPS contact URL or telephone");
 require("contactVerified",brief.contactVerified===true,"Confirm contact and service area with client");
 checkAsset("logo",brief.logo,logoPath);
 require("brandColours",Array.isArray(brief.brandColours)&&brief.brandColours.length>0&&brief.brandColours.every(c=>typeof c==="string"&&/^#[0-9a-f]{6}$/i.test(c)),"Supply approved six-digit hex brand colours");
 require("clientText",strings(brief.clientText)&&brief.clientText.every(realText),"Provide the client's own words before drafting");
 require("faqs",Array.isArray(brief.faqs)&&brief.faqs.length>0&&brief.faqs.every(f=>f&&realText(f.question)&&realText(f.answer)),"Supply actual customer FAQs and answers");
 require("customerQuestions",strings(brief.customerQuestions)&&brief.customerQuestions.every(realText),"Collect actual questions from calls or customers");
 const subject=realText(brief.offer)?brief.offer:"the client's actual offer";
 const shots=(role)=>({role,subject:role==="product"?subject:role==="software"?"Actual "+subject+" interface with approved demo data":role==="work"?subject+" in real use or completed work":subject+" installed or in real use",angle:role==="software"?"Straight-on screen capture":"Eye-level three-quarter view and one detail",scaleReference:role==="software"?"Native viewport and device dimensions":"Known-size object or actual environment; no misleading scale",lighting:role==="software"?"Native UI; no added effects":"Diffuse natural or neutral light",background:role==="product"?"Uncluttered neutral surface":role==="software"?"Actual interface; redact private data":"Actual location, clear of private details",numberOfImages:2,desktopOrientation:"Landscape 3:2 or 16:9",mobileOrientation:"Portrait 4:5 or a separately framed crop"});
 const photos=brief.productPhotos??(brief.primaryImage?[brief.primaryImage]:undefined);
 function checkPhotos(field,items,role,applicable=true){
  if(!applicable){if(items!==undefined){if(!Array.isArray(items)||!items.length)issue(field,"Optional assets must be a non-empty list",false);else items.forEach((x,i)=>checkAsset(field+"["+i+"]",x,photoPath));}return;}
  if(!Array.isArray(items)||!items.length){issue(field,"Request approved real images with alt and credit");shotList.push(shots(role));return;}
  const ok=items.map((x,i)=>checkAsset(field+"["+i+"]",x,photoPath)).every(Boolean);
  if(!ok)shotList.push(shots(role));
 }
 checkPhotos("productPhotos",photos,"product",kind==="physical-product");
 checkPhotos("realUsePhotos",brief.realUsePhotos,kind==="software"?"software":kind==="physical-product"?"installation":"work");
 if(kind==="physical-product"){
  require("specifications",Array.isArray(brief.specifications)&&brief.specifications.length>0&&brief.specifications.every(s=>s&&realText(s.label)&&realText(s.value)&&realText(s.source)&&s.verified===true),"Supply model-specific label/value/source and verified:true from documentation");
  require("model",realText(brief.model),"Supply actual model name or number");
 }else if(!realText(brief.specificationsNotApplicable)&&!(Array.isArray(brief.specifications)&&brief.specifications.length>0&&brief.specifications.every(s=>s&&realText(s.label)&&realText(s.value)&&realText(s.source)&&s.verified===true)))issue("specifications","Request documented specifications or explain why not applicable",false);
 const criticalMissing=missing.filter(x=>x.critical).length;
 return {status:criticalMissing?"INCOMPLETE":"DECLARATIONS_COMPLETE",criticalMissing,missing,shotList,scope:"Checks supplied declarations and local file presence only; cannot verify actual client approval, rights, image contents, contact delivery or factual truth. Not a finished-build or launch certification."};
}
