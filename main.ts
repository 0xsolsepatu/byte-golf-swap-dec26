import{readdirSync as a,readFileSync as b,writeFileSync as c}from"fs";
const[f]=a("/input");
c("/output/"+f.slice(0,-3)+".out",b("/input/"+f,"utf8").replace(/([^\n])([^\n])/gu,"$2$1"));
