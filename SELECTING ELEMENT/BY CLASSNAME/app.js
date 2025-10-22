console.log(document.getElementsByClassName("oldImg"));
let a=document.getElementsByClassName("oldImg");
for(let i=0;i<a.length;i++){
    console.dir(a[i]);
}
for(let i=0;i<a.length;i++){
    console.dir(a[i].src);
}
for(let i=0;i<a.length;i++){
    a[i].src="assets/spiderman_img.png";
    console.log(`value of img no ${i} is changed`);
}
